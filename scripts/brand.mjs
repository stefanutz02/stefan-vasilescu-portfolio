// Generates every brand asset from one source: the "SV" monogram (Geist SemiBold,
// converted to paths) over the site's planet-limb light.
//   node scripts/brand.mjs
// Outputs to public/: icon.svg, favicon.ico, favicon-16x16.png, favicon-32x32.png,
// apple-touch-icon.png, icon-192x192.png, icon-512x512.png, icon-maskable-512x512.png,
// og-image.jpg, og-image-ro.jpg, manifest.json
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import opentype from 'opentype.js';
import puppeteer from 'puppeteer-core';

const root = process.cwd();
const pub = (f) => path.join(root, 'public', f);
const tmp = path.join(root, '.taste-skill', 'brand');
fs.mkdirSync(tmp, { recursive: true });

/* ---------------- monogram as vector paths ---------------- */
const ttf = fs.readFileSync('node_modules/geist/dist/fonts/geist-sans/Geist-SemiBold.ttf');
const font = opentype.parse(ttf.buffer.slice(ttf.byteOffset, ttf.byteOffset + ttf.byteLength));

// Glyphs are placed by hand (advance + kerning + tracking): opentype.js's letterSpacing
// option emits a NaN coordinate for this pair.
function monogramPath(size, ox, oy) {
  const [S, V] = font.stringToGlyphs('SV');
  const scale = size / font.unitsPerEm;
  const kern = font.getKerningValue(S, V);
  const vx = ox + (S.advanceWidth + kern) * scale - 0.045 * size;
  const p = new opentype.Path();
  p.extend(S.getPath(ox, oy, size));
  p.extend(V.getPath(vx, oy, size));
  return p;
}

function monogram(size, cx, cy) {
  const probe = monogramPath(size, 0, 0).getBoundingBox();
  const w = probe.x2 - probe.x1;
  const h = probe.y2 - probe.y1;
  const d = monogramPath(size, cx - w / 2 - probe.x1, cy + h / 2 - probe.y2).toPathData(2);
  if (d.includes('NaN')) throw new Error('monogram path contains NaN');
  return d;
}

/* ---------------- the icon ---------------- */
// variant: 'rounded' (favicon / PWA any), 'square' (apple touch, iOS rounds it), 'maskable' (80% safe zone)
function iconSvg(variant = 'rounded') {
  const scale = variant === 'maskable' ? 0.78 : 1;
  const glyph = monogram(272 * scale, 256, 226 + (1 - scale) * 40);
  const rx = variant === 'rounded' ? 116 : 0;
  const cy = 1222 - (1 - scale) * 60;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#0a0f18"/><stop offset=".6" stop-color="#020306"/><stop offset="1" stop-color="#000"/>
    </linearGradient>
    <radialGradient id="atmo" cx="0.62" cy="0.82" r="0.62">
      <stop offset="0" stop-color="#3b7bff" stop-opacity=".55"/>
      <stop offset=".55" stop-color="#3b7bff" stop-opacity=".12"/>
      <stop offset="1" stop-color="#3b7bff" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="rim" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#3b7bff" stop-opacity=".15"/>
      <stop offset=".45" stop-color="#5d95ff"/>
      <stop offset=".75" stop-color="#a9ecff"/>
      <stop offset="1" stop-color="#a9ecff" stop-opacity=".5"/>
    </linearGradient>
    <linearGradient id="ink" x1="0" y1="0" x2="0" y2="1">
      <stop offset=".35" stop-color="#ffffff"/><stop offset="1" stop-color="#bcd6f0"/>
    </linearGradient>
    <filter id="glow" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="12"/></filter>
    <clipPath id="clip"><rect width="512" height="512" rx="${rx}"/></clipPath>
  </defs>
  <g clip-path="url(#clip)">
    <rect width="512" height="512" fill="url(#bg)"/>
    <rect width="512" height="512" fill="url(#atmo)"/>
    <circle cx="300" cy="${cy}" r="820" fill="none" stroke="url(#rim)" stroke-width="30" filter="url(#glow)"/>
    <circle cx="300" cy="${cy}" r="820" fill="#000"/>
    <circle cx="300" cy="${cy}" r="820" fill="none" stroke="url(#rim)" stroke-width="7"/>
    <path d="${glyph}" fill="url(#ink)"/>
  </g>
  ${rx ? `<rect x=".75" y=".75" width="510.5" height="510.5" rx="${rx - 0.75}" fill="none" stroke="#ffffff" stroke-opacity=".1" stroke-width="1.5"/>` : ''}
</svg>`;
}

fs.writeFileSync(pub('icon.svg'), iconSvg('rounded'));
fs.writeFileSync(path.join(tmp, 'icon-square.svg'), iconSvg('square'));
fs.writeFileSync(path.join(tmp, 'icon-maskable.svg'), iconSvg('maskable'));

/* ---------------- shader (same as components/LightField.tsx) ---------------- */
const FRAG = `
precision mediump float;
uniform vec2 r; uniform float t; uniform float s; uniform vec2 m;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){
  vec2 uv=gl_FragCoord.xy/r; float a=r.x/r.y; vec2 p=vec2((uv.x-.5)*a,uv.y);
  float wide=max(a,1.); float R=1.55*wide; float lift=.3;
  vec2 c=vec2(.22*a,-R+lift+s*.1); vec2 q=p-c; float d=length(q)-R; vec2 nrm=normalize(q);
  float ang=.55+.18*sin(t*.06)+m.x*.18; vec2 L=normalize(vec2(ang,1.));
  float lit=pow(max(dot(nrm,L),0.),4.);
  float shimmer=.82+.36*n(vec2(atan(q.y,q.x)*18.+t*.08,t*.05));
  vec3 ice=vec3(.66,.93,1.); vec3 ele=vec3(.2,.45,1.); vec3 col=vec3(0.);
  float above=step(0.,d);
  float atmo=exp(-max(d,0.)*7.5)*above; float halo=exp(-max(d,0.)*2.2)*above;
  float rim=exp(-abs(d)*170.); float night=exp(d*9.)*(1.-above);
  col+=ele*halo*.10*(.4+.6*lit); col+=mix(ele,ice,.35)*atmo*(.18+.9*lit)*shimmer;
  col+=mix(ele,ice,lit)*rim*(.25+1.6*lit); col+=ele*night*.07*lit;
  float sky=smoothstep(1.3,0.,length(uv-vec2(.08+m.x*.04,1.15))); col+=ele*.035*sky*above;
  col=1.-exp(-col*1.25);
  gl_FragColor=vec4(col,1.);
}`;

/* ---------------- OG images ---------------- */
const og = {
  en: {
    file: 'og-image.jpg',
    role: 'Full-stack developer',
    site: 'stefanvasilescu.com',
    line: 'Web, mobile and the systems behind them.',
    roles: 'CEO, Vesko Software · Co-founder, Era Innovations',
    status: 'Taking on new projects',
  },
  ro: {
    file: 'og-image-ro.jpg',
    role: 'Dezvoltator full-stack',
    site: 'stefanvasilescu.com',
    line: 'Web, mobil și sistemele din spatele lor.',
    roles: 'CEO Vesko Software · Co-fondator Era Innovations',
    status: 'Accept proiecte noi',
  },
};

const fontUrl = (f) => 'file:///' + path.join(root, 'cv', 'assets', f).replace(/\\/g, '/');

const ogHtml = (d) => `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:Geist;src:url('${fontUrl('Geist-Variable.woff2')}') format('woff2');font-weight:100 900}
@font-face{font-family:'Geist Mono';src:url('${fontUrl('GeistMono-Variable.woff2')}') format('woff2');font-weight:100 900}
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1200px;height:630px;background:#000;overflow:hidden}
body{position:relative;font-family:Geist,sans-serif;color:#f5f5f7;-webkit-font-smoothing:antialiased}
canvas{position:absolute;inset:0;width:1200px;height:630px}
.fade{position:absolute;inset:auto 0 0 0;height:120px;background:linear-gradient(transparent,rgba(0,0,0,.6))}
.top{position:absolute;left:64px;right:64px;top:52px;display:flex;justify-content:space-between;font-family:'Geist Mono';font-size:15px;letter-spacing:.1em;text-transform:uppercase;color:rgba(245,245,247,.62)}
.top .dot{display:inline-block;width:8px;height:8px;border-radius:50%;background:#a9ecff;box-shadow:0 0 12px #a9ecff;margin-right:12px;vertical-align:2px}
.name{position:absolute;left:58px;top:132px;font-size:178px;font-weight:500;line-height:.84;letter-spacing:-.065em}
.name .l2{display:block;padding-left:.5em;padding-bottom:.08em;background:linear-gradient(180deg,#fff 30%,#c8dcef 75%,#8fb8e8 110%);-webkit-background-clip:text;background-clip:text;color:transparent}
.line{position:absolute;left:64px;bottom:96px;font-size:27px;font-weight:500;letter-spacing:-.02em}
.roles{position:absolute;left:64px;bottom:58px;font-size:19px;color:rgba(245,245,247,.62);letter-spacing:-.005em}
.pill{position:absolute;right:64px;bottom:58px;display:flex;align-items:center;gap:12px;height:52px;padding:0 22px;border-radius:999px;font-size:18px;font-weight:500;
  background:linear-gradient(180deg,rgba(255,255,255,.1),rgba(255,255,255,.03)),rgba(14,16,20,.5);backdrop-filter:blur(18px) saturate(180%);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.22),inset 0 0 0 .5px rgba(255,255,255,.14),0 18px 40px -12px rgba(0,0,0,.8)}
.pill i{width:9px;height:9px;border-radius:50%;background:#3ddc97;box-shadow:0 0 10px rgba(61,220,151,.9)}
.mark{position:absolute;right:64px;top:118px;width:96px;height:96px;filter:drop-shadow(0 20px 40px rgba(0,0,0,.6))}
</style></head><body>
<canvas id="c" width="1200" height="630"></canvas><div class="fade"></div>
<div class="top"><span><span class="dot"></span>${d.role}</span><span>${d.site}</span></div>
<img class="mark" src="file:///${pub('icon.svg').replace(/\\/g, '/')}">
<h1 class="name">Stefan<span class="l2">Vasilescu</span></h1>
<p class="line">${d.line}</p>
<p class="roles">${d.roles}</p>
<div class="pill"><i></i>${d.status}</div>
<script>
const c=document.getElementById('c');const gl=c.getContext('webgl',{preserveDrawingBuffer:true});
const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);return x};
const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'));
gl.attachShader(p,sh(gl.FRAGMENT_SHADER,${JSON.stringify(FRAG)}));gl.linkProgram(p);gl.useProgram(p);
const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
const l=gl.getAttribLocation(p,'a');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
gl.uniform2f(gl.getUniformLocation(p,'r'),1200,630);gl.uniform1f(gl.getUniformLocation(p,'t'),42);
gl.uniform1f(gl.getUniformLocation(p,'s'),0);gl.uniform2f(gl.getUniformLocation(p,'m'),.35,0);
gl.drawArrays(gl.TRIANGLES,0,3);window.__done=true;
</script></body></html>`;

/* ---------------- render ---------------- */
const browser = await puppeteer.launch({
  executablePath: process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: true,
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--allow-file-access-from-files'],
});

async function svgToPng(svgFile, size, out, transparent = true) {
  const page = await browser.newPage();
  await page.setViewport({ width: size, height: size, deviceScaleFactor: 1 });
  const svg = fs.readFileSync(svgFile, 'utf8');
  await page.setContent(
    `<html><body style="margin:0;background:transparent"><img style="display:block;width:${size}px;height:${size}px" src="data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}"></body></html>`
  );
  await page.evaluate(() => document.querySelector('img').decode());
  await page.screenshot({ path: out, omitBackground: transparent, clip: { x: 0, y: 0, width: size, height: size } });
  await page.close();
}

await svgToPng(pub('icon.svg'), 16, pub('favicon-16x16.png'));
await svgToPng(pub('icon.svg'), 32, pub('favicon-32x32.png'));
await svgToPng(pub('icon.svg'), 48, path.join(tmp, 'favicon-48.png'));
await svgToPng(pub('icon.svg'), 192, pub('icon-192x192.png'));
await svgToPng(pub('icon.svg'), 512, pub('icon-512x512.png'));
await svgToPng(path.join(tmp, 'icon-square.svg'), 180, pub('apple-touch-icon.png'), false);
await svgToPng(path.join(tmp, 'icon-maskable.svg'), 512, pub('icon-maskable-512x512.png'), false);

for (const d of Object.values(og)) {
  const file = path.join(tmp, `og-${d.file}.html`);
  fs.writeFileSync(file, ogHtml(d));
  const page = await browser.newPage();
  await page.setViewport({ width: 1200, height: 630, deviceScaleFactor: 1 });
  await page.goto('file:///' + file.replace(/\\/g, '/'), { waitUntil: 'networkidle0' });
  await page.waitForFunction('window.__done === true');
  await page.evaluate(() => document.fonts.ready);
  await new Promise((r) => setTimeout(r, 300));
  await page.screenshot({ path: pub(d.file), type: 'jpeg', quality: 90 });
  await page.close();
}
await browser.close();

/* ---------------- favicon.ico (16/32/48) via Pillow ---------------- */
execFileSync('python', [
  '-c',
  `from PIL import Image;im=Image.open(r'${path.join(tmp, 'favicon-48.png')}');im.save(r'${pub('favicon.ico')}',sizes=[(16,16),(32,32),(48,48)])`,
]);

/* ---------------- web manifest ---------------- */
fs.writeFileSync(
  pub('manifest.json'),
  JSON.stringify(
    {
      name: 'Stefan Vasilescu — Full-Stack Developer',
      short_name: 'Stefan Vasilescu',
      description: 'Full-stack developer from Piatra Neamț, Romania. CEO of Vesko Software and co-founder of Era Innovations.',
      id: '/',
      start_url: '/',
      scope: '/',
      display: 'standalone',
      background_color: '#000000',
      theme_color: '#000000',
      lang: 'en',
      icons: [
        { src: '/icon-192x192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
        { src: '/icon-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
        { src: '/icon-maskable-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        { src: '/icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' },
      ],
    },
    null,
    2
  ) + '\n'
);

console.log('brand assets written to public/');

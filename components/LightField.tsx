'use client';

import { useEffect, useRef } from 'react';

/*
  The hero's light: the dark limb of a planet-sized surface, its edge catching
  an icy rim light that drifts very slowly and leans toward the pointer.
  One fragment shader, rendered below native resolution, paused off-screen and
  in background tabs. Reduced motion renders a single still frame.
*/

const VERT = `attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`;

const FRAG = `
precision mediump float;
uniform vec2 r;
uniform float t;
uniform float s;
uniform vec2 m;

float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}

void main(){
  vec2 uv=gl_FragCoord.xy/r;
  float a=r.x/r.y;
  vec2 p=vec2((uv.x-.5)*a,uv.y);
  float wide=max(a,1.);
  float R=1.55*wide;
  float lift=a<1.?.2:.26;
  vec2 c=vec2(.22*a,-R+lift+s*.1);
  vec2 q=p-c;
  float d=length(q)-R;
  vec2 nrm=normalize(q);

  float ang=.55+.18*sin(t*.06)+m.x*.18;
  vec2 L=normalize(vec2(ang,1.));
  float lit=pow(max(dot(nrm,L),0.),4.);
  float shimmer=.82+.36*n(vec2(atan(q.y,q.x)*18.+t*.08,t*.05));

  vec3 ice=vec3(.66,.93,1.);
  vec3 ele=vec3(.2,.45,1.);
  vec3 col=vec3(0.);

  float above=step(0.,d);
  float atmo=exp(-max(d,0.)*7.5)*above;
  float halo=exp(-max(d,0.)*2.2)*above;
  float rim=exp(-abs(d)*(a<1.?120.:170.));
  float night=exp(d*9.)*(1.-above);

  col+=ele*halo*.10*(.4+.6*lit);
  col+=mix(ele,ice,.35)*atmo*(.18+.9*lit)*shimmer;
  col+=mix(ele,ice,lit)*rim*(.25+1.6*lit);
  col+=ele*night*.07*lit;

  float sky=smoothstep(1.3,0.,length(uv-vec2(.08+m.x*.04,1.15)));
  col+=ele*.035*sky*above;

  col=1.-exp(-col*1.25);
  col+=(h(gl_FragCoord.xy+fract(t))-.5)/255.*3.;
  gl_FragColor=vec4(col,1.);
}`;

export function LightField({ progress }: { progress: React.MutableRefObject<number> }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const gl = canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power', premultipliedAlpha: false });
    if (!gl) return;

    const compile = (type: number, src: string) => {
      const sh = gl.createShader(type)!;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      return sh;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'a');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uR = gl.getUniformLocation(prog, 'r');
    const uT = gl.getUniformLocation(prog, 't');
    const uS = gl.getUniformLocation(prog, 's');
    const uM = gl.getUniformLocation(prog, 'm');

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const mouse = { x: 0, tx: 0 };
    let visible = true;
    let raf = 0;
    const start = performance.now() - 40000; // start mid-drift, not at phase zero

    const resize = () => {
      const scale = Math.min(window.devicePixelRatio || 1, 1.5) * 0.7;
      const w = Math.max(1, Math.round(canvas.clientWidth * scale));
      const h = Math.max(1, Math.round(canvas.clientHeight * scale));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
    };

    const draw = (now: number) => {
      mouse.x += (mouse.tx - mouse.x) * 0.035;
      gl.uniform2f(uR, canvas.width, canvas.height);
      gl.uniform1f(uT, (now - start) / 1000);
      gl.uniform1f(uS, progress.current);
      gl.uniform2f(uM, mouse.x, 0);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const loop = (now: number) => {
      draw(now);
      raf = visible && !document.hidden ? requestAnimationFrame(loop) : 0;
    };

    const kick = () => {
      if (!raf && visible && !document.hidden && !reduced) raf = requestAnimationFrame(loop);
    };

    resize();
    draw(performance.now());
    canvas.dataset.ready = 'true';
    kick();

    const ro = new ResizeObserver(() => {
      resize();
      if (reduced) draw(performance.now());
    });
    ro.observe(canvas);

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      kick();
    });
    io.observe(canvas);

    const onMove = (e: PointerEvent) => {
      mouse.tx = (e.clientX / window.innerWidth) * 2 - 1;
    };
    const onVis = () => kick();
    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('visibilitychange', onVis);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('visibilitychange', onVis);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    };
  }, [progress]);

  return <canvas ref={ref} aria-hidden="true" />;
}

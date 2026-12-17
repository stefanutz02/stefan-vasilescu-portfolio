// Visual QA: node scripts/inspect.mjs <url> <w>x<h> <name> [targets...] [--reduced]
// targets: "intro" (shot at load after entrance), a CSS selector (scrolls it to the top), or a number (scrollY).
import puppeteer from 'puppeteer-core';
import fs from 'node:fs';

const [url, size, name, ...rest] = process.argv.slice(2);
const reduced = rest.includes('--reduced');
const targets = rest.filter((r) => !r.startsWith('--'));
const [w, h] = size.split('x').map(Number);
fs.mkdirSync('shots', { recursive: true });

const browser = await puppeteer.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: true,
  args: ['--hide-scrollbars', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
});
const page = await browser.newPage();
const logs = [];
page.on('console', (m) => (m.type() === 'error' || m.type() === 'warning') && logs.push(`${m.type()}: ${m.text()}`));
page.on('pageerror', (e) => logs.push('pageerror: ' + e.message));
await page.setViewport({ width: w, height: h, deviceScaleFactor: 1, isMobile: w < 700, hasTouch: w < 700 });
if (reduced) await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
await page.goto(url, { waitUntil: 'networkidle0', timeout: 60000 });
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
let i = 0;
for (const t of targets.length ? targets : ['intro']) {
  if (t === 'intro') await wait(3200);
  else if (t === 'early') await wait(700);
  else if (/^\d+$/.test(t)) {
    await page.evaluate((y) => window.__lenis ? window.__lenis.scrollTo(Number(y), { immediate: true }) : window.scrollTo(0, Number(y)), t);
    await wait(2200);
  } else {
    await page.evaluate((sel) => {
      const el = document.querySelector(sel);
      const y = el.getBoundingClientRect().top + window.scrollY;
      window.__lenis ? window.__lenis.scrollTo(y, { immediate: true }) : window.scrollTo(0, y);
    }, t);
    await wait(2200);
  }
  const file = `shots/${name}-${String(i++).padStart(2, '0')}.png`;
  await page.screenshot({ path: file });
  console.log(file);
}
const metrics = await page.evaluate(() => ({ docH: document.documentElement.scrollHeight, overflowX: document.documentElement.scrollWidth > window.innerWidth }));
console.log(JSON.stringify(metrics));
if (logs.length) console.log(logs.join('\n'));
await browser.close();

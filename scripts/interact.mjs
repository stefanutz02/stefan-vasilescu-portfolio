import puppeteer from 'puppeteer-core';
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--hide-scrollbars'] });
const logs = [];
async function open(url, w, h, opts = {}) {
  const page = await browser.newPage();
  page.on('console', (m) => (m.type() === 'error') && logs.push(`${url} ${m.text()}`));
  page.on('pageerror', (e) => logs.push('pageerror: ' + e.message));
  await page.setViewport({ width: w, height: h, isMobile: w < 700, hasTouch: w < 700 });
  if (opts.reduced) await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
  await page.goto(url, { waitUntil: 'networkidle0' });
  return page;
}
// 1. entrance mid-state
let p = await open('http://localhost:3100/', 1440, 900);
await wait(450); await p.screenshot({ path: 'shots/i-intro-a.png' });
await wait(500); await p.screenshot({ path: 'shots/i-intro-b.png' });
// 2. hover project media + cursor tag
await wait(2500);
await p.evaluate(() => { const y = document.querySelector('.project').getBoundingClientRect().top + scrollY - 120; window.__lenis.scrollTo(y, { immediate: true }); });
await wait(1800);
const box = await (await p.$('.project__media')).boundingBox();
await p.mouse.move(box.x + box.width * 0.6, box.y + box.height * 0.5, { steps: 8 });
await wait(900); await p.screenshot({ path: 'shots/i-hover.png' });
// 3. form validation
await p.evaluate(() => { const y = document.querySelector('#contact').getBoundingClientRect().top + scrollY + 300; window.__lenis.scrollTo(y, { immediate: true }); });
await wait(1500);
await p.click('.form button[type=submit]'); await wait(400);
await p.type('#f-email', 'abc@'); await p.click('.form button[type=submit]'); await wait(500);
await p.screenshot({ path: 'shots/i-form.png' });
console.log('focused:', await p.evaluate(() => document.activeElement?.id));
// keyboard: first tab = skip link
await p.evaluate(() => window.scrollTo(0, 0)); 
await p.close();
p = await open('http://localhost:3100/', 1440, 900);
await p.keyboard.press('Tab'); await wait(400);
await p.screenshot({ path: 'shots/i-skip.png' });
console.log('first tab:', await p.evaluate(() => document.activeElement?.className));
await p.close();
// 4. mobile menu
p = await open('http://localhost:3100/', 390, 844);
await wait(3000);
await p.tap('.nav__menu'); await wait(1100);
await p.screenshot({ path: 'shots/i-menu.png' });
await p.tap('.sheet__links li:nth-child(2) a'); await wait(2200);
console.log('after menu nav scrollY:', await p.evaluate(() => [scrollY, document.querySelector('#lab').getBoundingClientRect().top]));
await p.close();
// 5. reduced motion + RO
p = await open('http://localhost:3100/ro/', 1440, 900, { reduced: true });
await wait(600); await p.screenshot({ path: 'shots/i-ro-reduced.png' });
await p.evaluate(() => window.scrollTo(0, document.querySelector('.statement').offsetTop)); await wait(600);
await p.screenshot({ path: 'shots/i-ro-reduced-2.png' });
console.log('lenis under reduced:', await p.evaluate(() => !!window.__lenis), 'lang:', await p.evaluate(() => document.documentElement.lang));
await p.close();
console.log(logs.join('\n') || 'no console errors');
await browser.close();

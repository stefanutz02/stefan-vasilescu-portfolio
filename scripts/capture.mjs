// Captures fresh, high-resolution screenshots of the live projects.
// Usage: node scripts/capture.mjs
import puppeteer from 'puppeteer-core';

const CHROME = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const targets = [
  { id: 'orario', url: 'https://orario.stefanvasilescu.com' },
  { id: 'erainnovations', url: 'https://erainnovations.ro' },
  { id: 'anya-events', url: 'https://anya-events.ro' },
];

const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ['--hide-scrollbars'] });
for (const t of targets) {
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1.5 });
  try {
    await page.goto(t.url, { waitUntil: 'networkidle2', timeout: 45000 });
    await new Promise((r) => setTimeout(r, 2500));
    await page.screenshot({ path: `public/work/${t.id}-fold.jpg`, type: 'jpeg', quality: 82 });
    // tall capture for the hover preview pan
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 120)); }
      window.scrollTo(0, 0);
    });
    await new Promise((r) => setTimeout(r, 1200));
    await page.setViewport({ width: 1440, height: 2700, deviceScaleFactor: 1 });
    await new Promise((r) => setTimeout(r, 800));
    await page.screenshot({ path: `public/work/${t.id}-tall.jpg`, type: 'jpeg', quality: 78 });
    console.log('ok', t.id);
  } catch (e) {
    console.log('fail', t.id, e.message);
  }
  await page.close();
}
await browser.close();

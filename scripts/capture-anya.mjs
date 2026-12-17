import puppeteer from 'puppeteer-core';
const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--hide-scrollbars'] });
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1.5 });
await page.goto('https://anya-events.ro', { waitUntil: 'networkidle2', timeout: 45000 });
await new Promise((r) => setTimeout(r, 2500));
await page.evaluate(() => {
  for (const el of document.querySelectorAll('body *')) {
    const s = getComputedStyle(el);
    if ((s.position === 'fixed') && el.getBoundingClientRect().top > 300) el.style.display = 'none';
    if (/cookie|review|consent/i.test(el.id + ' ' + el.className)) el.style.display = 'none';
  }
});
await new Promise((r) => setTimeout(r, 500));
await page.screenshot({ path: 'public/work/anya-events-fold.jpg', type: 'jpeg', quality: 82 });
await browser.close();

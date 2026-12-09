/* global window, document */
// Compara el ancho descargado de cada imagen con el ancho en que se muestra (DPR 1).
// Uso: node tools/dev/img-fit.mjs <url> [ancho]
import puppeteer from 'puppeteer';
const [url, width = '1366'] = process.argv.slice(2);
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
const p = await b.newPage();
await p.setViewport({ width: Number(width), height: 800 });
await p.goto(url, { waitUntil: 'networkidle0' });
await p.evaluate(async () => {
  for (let y = 0; y < document.body.scrollHeight; y += 500) {
    window.scrollTo(0, y);
    await new Promise((r) => setTimeout(r, 120));
  }
});
await new Promise((r) => setTimeout(r, 1500));
const rows = await p.evaluate(() =>
  [...document.querySelectorAll('img')]
    .filter((i) => i.currentSrc)
    .map((i) => [
      i.className,
      Math.round(i.getBoundingClientRect().width),
      i.naturalWidth,
      i.currentSrc.split('/').pop(),
    ]),
);
for (const r of rows) console.log(r.join('\t'));
await b.close();

/* global window, document, requestAnimationFrame */
// Detecta saltos hacia atrás y cuadros lentos al bajar la portada con la rueda del mouse.
// Uso: node tools/dev/scroll-jank.mjs <url> [ancho] [alto]
import puppeteer from 'puppeteer';
const [url, width = '1366', height = '768'] = process.argv.slice(2);
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
const p = await b.newPage();
const mobile = Number(width) < 600;
await p.setViewport({ width: Number(width), height: Number(height), isMobile: mobile, hasTouch: mobile });
await p.goto(url, { waitUntil: 'networkidle0' });
await p.evaluate(() => {
  window.__ys = [];
  window.__frames = [];
  let last = performance.now();
  const tick = (t) => {
    window.__frames.push(t - last);
    last = t;
    window.__ys.push(window.scrollY);
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
});
await p.mouse.move(400, 400);
for (let i = 0; i < 90; i++) {
  await p.mouse.wheel({ deltaY: 220 });
  await new Promise((r) => setTimeout(r, 70));
}
await new Promise((r) => setTimeout(r, 1500));
const res = await p.evaluate(() => {
  const ys = window.__ys;
  const backs = [];
  for (let i = 1; i < ys.length; i++)
    if (ys[i] < ys[i - 1] - 2) backs.push([Math.round(ys[i - 1]), Math.round(ys[i])]);
  const f = window.__frames.slice(5);
  const slow = f.filter((x) => x > 50).length;
  return {
    final: Math.round(window.scrollY),
    max: document.documentElement.scrollHeight,
    backs: backs.slice(0, 12),
    nBacks: backs.length,
    frames: f.length,
    slowFrames: slow,
    worst: Math.round(Math.max(...f)),
  };
});
console.log(JSON.stringify(res));
await b.close();

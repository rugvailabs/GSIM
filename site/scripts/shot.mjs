import {chromium} from 'playwright';

const url = process.argv[2] || 'http://localhost:3001';
const out = process.argv[3] || 'shot.png';
const width = Number(process.argv[4] || 1440);
const height = Number(process.argv[5] || 900);
const reducedMotion = process.argv[6] === 'reduce' ? 'reduce' : 'no-preference';
const waitMs = Number(process.argv[7] || 2500);

const browser = await chromium.launch();
const page = await browser.newPage({
  viewport: {width, height},
  reducedMotion,
});

const consoleMsgs = [];
page.on('console', (msg) => consoleMsgs.push(`[${msg.type()}] ${msg.text()}`));
page.on('pageerror', (err) => consoleMsgs.push(`[pageerror] ${err.message}\n${err.stack}`));

await page.goto(url, {waitUntil: 'networkidle'});
await page.waitForTimeout(waitMs);
await page.screenshot({path: out, fullPage: true});

console.log('--- console ---');
console.log(consoleMsgs.join('\n') || '(none)');

await browser.close();

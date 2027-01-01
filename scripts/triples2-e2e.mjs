import { chromium } from 'playwright-core';
import { mkdirSync, copyFileSync } from 'node:fs';
import { resolve } from 'node:path';

const BASE = process.env.TRIPLES2_URL ?? 'http://127.0.0.1:4818';
const ARTIFACTS = ['/opt/cursor/artifacts', '/cursor/stores/self/artifacts'];
for (const dir of ARTIFACTS) mkdirSync(dir, { recursive: true });

function saveShot(src, name) {
  for (const dir of ARTIFACTS) copyFileSync(src, resolve(dir, name));
}

async function ui(page) {
  return page.evaluate(() => window.__critUi());
}

async function waitScreen(page, pred, label, ms = 8000) {
  const start = Date.now();
  while (Date.now() - start < ms) {
    const snap = await ui(page);
    if (pred(snap)) return snap;
    await page.waitForTimeout(40);
  }
  throw new Error(`Timed out waiting for ${label}: ${JSON.stringify(await ui(page))}`);
}

function center(rect) {
  return { x: rect.x + rect.w / 2, y: rect.y + rect.h / 2 };
}

function lawnCell(lawn, col, row) {
  return { x: lawn.x + lawn.w * ((col + 0.5) / 9), y: lawn.y + lawn.h * ((row + 0.5) / 5) };
}

async function flipTo(page, kind) {
  let snap = await ui(page);
  for (let i = 0; i < 5 && !snap.targets[kind]; i++) {
    await page.mouse.click(center(snap.targets.page).x, center(snap.targets.page).y);
    await page.waitForTimeout(50);
    snap = await ui(page);
  }
  if (!snap.targets[kind]) throw new Error(`Toolbar never showed ${kind}`);
  return snap;
}

async function drop(page, kind, col, row) {
  let snap = await flipTo(page, kind);
  if (snap.selected !== kind) {
    await page.mouse.click(center(snap.targets[kind]).x, center(snap.targets[kind]).y);
    snap = await ui(page);
  }
  if (snap.selected !== kind) throw new Error(`${kind} did not select`);
  const before = snap.bricks;
  await page.mouse.click(lawnCell(snap.targets.lawn, col, row).x, lawnCell(snap.targets.lawn, col, row).y);
  snap = await ui(page);
  if (snap.bricks >= before) throw new Error(`${kind} drop at ${col},${row} did not spend bricks`);
  return snap;
}

const errors = [];
const browser = await chromium.launch({
  executablePath: '/usr/bin/google-chrome',
  headless: true,
  args: ['--no-sandbox', '--disable-gpu'],
});

async function open(viewport) {
  const page = await browser.newPage({ viewport, deviceScaleFactor: 1 });
  page.on('pageerror', (err) => errors.push(String(err)));
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });
  return page;
}

try {
  const sheet = await open({ width: 1280, height: 720 });
  await sheet.goto(`${BASE}/?e2e=1&shot=triples2-sheet`, { waitUntil: 'networkidle' });
  await sheet.waitForTimeout(400);
  await sheet.screenshot({ path: '/tmp/triples2-sheet.png', type: 'png' });
  saveShot('/tmp/triples2-sheet.png', 'triples2-sheet.png');
  await sheet.close();

  const phone = await open({ width: 844, height: 390 });
  await phone.goto(`${BASE}/?e2e=1`, { waitUntil: 'networkidle' });
  await waitScreen(phone, (s) => s.screen === 'modes', 'modes');
  let snap = await ui(phone);
  await phone.mouse.click(center(snap.targets.single).x, center(snap.targets.single).y);
  await waitScreen(phone, (s) => s.screen === 'title', 'title');
  snap = await ui(phone);
  if (!snap.targets.level1) throw new Error('First-time player path missing Level 1');
  await phone.evaluate(() => {
    localStorage.setItem(
      'crit-terror.records.v1',
      JSON.stringify({
        levels: { 12: { score: 3600, stars: 2 } },
        unlockedLevel: 13,
        critters: ['blob', 'beetle', 'roller', 'pogo', 'bubbleBug'],
      }),
    );
  });
  await phone.reload({ waitUntil: 'networkidle' });
  await waitScreen(phone, (s) => s.screen === 'modes', 'modes after unlock');
  snap = await ui(phone);
  await phone.mouse.click(center(snap.targets.single).x, center(snap.targets.single).y);
  await waitScreen(phone, (s) => s.screen === 'title', 'title after unlock');
  snap = await ui(phone);
  if (!snap.targets.level13) throw new Error('Level 13 missing after unlock');
  await phone.mouse.click(center(snap.targets.level13).x, center(snap.targets.level13).y);
  await waitScreen(phone, (s) => s.screen === 'play' && !s.duo, 'level 13 play');

  await drop(phone, 'boomerang', 1, 2);
  await drop(phone, 'boomerang', 1, 2);
  snap = await drop(phone, 'boomerang', 1, 2);
  await drop(phone, 'magnet', 2, 2);
  await drop(phone, 'magnet', 2, 2);
  snap = await drop(phone, 'magnet', 2, 2);
  await phone.waitForTimeout(200);

  await phone.mouse.click(center(snap.targets.lego).x, center(snap.targets.lego).y);
  await waitScreen(phone, (s) => s.almanacOpen, 'almanac open');
  snap = await ui(phone);
  if (!snap.targets['almanac-tab-triples']) throw new Error('Almanac TRIPLES tab target missing');
  await phone.mouse.click(center(snap.targets['almanac-tab-triples']).x, center(snap.targets['almanac-tab-triples']).y);
  await waitScreen(phone, (s) => s.almanacTab === 'triples', 'triples tab');
  snap = await ui(phone);
  if (snap.targets['almanac-next']) {
    await phone.mouse.click(center(snap.targets['almanac-next']).x, center(snap.targets['almanac-next']).y);
    await phone.waitForTimeout(80);
    snap = await ui(phone);
  }
  const stormTile = snap.targets['almanac-tile-12'];
  if (!stormTile) throw new Error('New triple tile missing on Almanac page 2');
  await phone.mouse.click(center(stormTile).x, center(stormTile).y);
  await phone.waitForTimeout(120);
  await phone.screenshot({ path: '/tmp/triples2-almanac-phone.png', type: 'png' });
  saveShot('/tmp/triples2-almanac-phone.png', 'triples2-almanac-phone.png');
  snap = await ui(phone);
  await phone.mouse.click(center(snap.targets['almanac-close']).x, center(snap.targets['almanac-close']).y);
  await waitScreen(phone, (s) => !s.almanacOpen, 'almanac closed');

  await phone.reload({ waitUntil: 'networkidle' });
  await waitScreen(phone, (s) => s.screen === 'modes', 'progress reload');
  snap = await ui(phone);
  if (snap.records.unlockedLevel !== 13) throw new Error('progress did not survive reload');
  await phone.close();

  const board = await open({ width: 844, height: 390 });
  await board.goto(`${BASE}/?e2e=1&shot=triples2-board`, { waitUntil: 'networkidle' });
  await board.waitForTimeout(700);
  await board.screenshot({ path: '/tmp/triples2-board-phone.png', type: 'png' });
  saveShot('/tmp/triples2-board-phone.png', 'triples2-board-phone.png');
  await board.close();

  const laptopAlmanac = await open({ width: 1280, height: 800 });
  await laptopAlmanac.goto(`${BASE}/?e2e=1`, { waitUntil: 'networkidle' });
  await waitScreen(laptopAlmanac, (s) => s.screen === 'modes', 'laptop modes');
  snap = await ui(laptopAlmanac);
  await laptopAlmanac.mouse.click(center(snap.targets.single).x, center(snap.targets.single).y);
  await waitScreen(laptopAlmanac, (s) => s.screen === 'title', 'laptop title');
  snap = await ui(laptopAlmanac);
  await laptopAlmanac.mouse.click(center(snap.targets.lego).x, center(snap.targets.lego).y);
  await waitScreen(laptopAlmanac, (s) => s.almanacOpen, 'laptop almanac');
  snap = await ui(laptopAlmanac);
  await laptopAlmanac.mouse.click(center(snap.targets['almanac-tab-triples']).x, center(snap.targets['almanac-tab-triples']).y);
  await waitScreen(laptopAlmanac, (s) => s.almanacTab === 'triples', 'laptop triples');
  snap = await ui(laptopAlmanac);
  if (snap.targets['almanac-next']) {
    await laptopAlmanac.mouse.click(center(snap.targets['almanac-next']).x, center(snap.targets['almanac-next']).y);
    await laptopAlmanac.waitForTimeout(80);
    snap = await ui(laptopAlmanac);
  }
  const laptopTile = snap.targets['almanac-tile-14'] ?? snap.targets['almanac-tile-12'];
  if (laptopTile) await laptopAlmanac.mouse.click(center(laptopTile).x, center(laptopTile).y);
  await laptopAlmanac.waitForTimeout(120);
  await laptopAlmanac.screenshot({ path: '/tmp/triples2-almanac-laptop.png', type: 'png' });
  saveShot('/tmp/triples2-almanac-laptop.png', 'triples2-almanac-laptop.png');
  await laptopAlmanac.close();

  const banner = await open({ width: 1280, height: 800 });
  await banner.goto(`${BASE}/?e2e=1&shot=triples2-banner`, { waitUntil: 'networkidle' });
  await banner.waitForTimeout(400);
  await banner.screenshot({ path: '/tmp/triples2-banner-laptop.png', type: 'png' });
  saveShot('/tmp/triples2-banner-laptop.png', 'triples2-banner-laptop.png');
  await banner.close();

  if (errors.length) throw new Error(`Console errors:\n${errors.join('\n')}`);
  console.log('triples2-e2e PASS');
} finally {
  await browser.close();
}

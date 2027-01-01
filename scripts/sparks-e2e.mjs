import { chromium } from 'playwright-core';
import { mkdirSync, copyFileSync } from 'node:fs';
import { resolve } from 'node:path';

const BASE = process.env.SPARKS_URL ?? 'http://127.0.0.1:4818';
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
  await sheet.goto(`${BASE}/?e2e=1&shot=sparks-sheet`, { waitUntil: 'networkidle' });
  await sheet.waitForTimeout(400);
  await sheet.screenshot({ path: '/tmp/sparks-sheet.png', type: 'png' });
  saveShot('/tmp/sparks-sheet.png', 'sparks-sheet.png');
  await sheet.close();

  const merges = await open({ width: 1280, height: 720 });
  await merges.goto(`${BASE}/?e2e=1&shot=sparks-merges`, { waitUntil: 'networkidle' });
  await merges.waitForTimeout(400);
  await merges.screenshot({ path: '/tmp/sparks-merges-sheet.png', type: 'png' });
  saveShot('/tmp/sparks-merges-sheet.png', 'sparks-merges-sheet.png');
  await merges.close();

  const phone = await open({ width: 844, height: 390 });
  await phone.goto(`${BASE}/?e2e=1`, { waitUntil: 'networkidle' });
  await waitScreen(phone, (s) => s.screen === 'modes', 'modes');
  let snap = await ui(phone);
  await phone.mouse.click(center(snap.targets.single).x, center(snap.targets.single).y);
  await waitScreen(phone, (s) => s.screen === 'title', 'title');
  await phone.evaluate(() => {
    localStorage.setItem(
      'crit-terror.records.v1',
      JSON.stringify({
        levels: { 14: { score: 3600, stars: 2 } },
        unlockedLevel: 15,
        critters: ['blob', 'beetle', 'roller', 'termite', 'smokeBug', 'balloonBug', 'bombBeetle', 'dizzyDragonfly', 'shellSnail', 'glowWorm'],
      }),
    );
  });
  await phone.reload({ waitUntil: 'networkidle' });
  await waitScreen(phone, (s) => s.screen === 'modes', 'modes after reload');
  snap = await ui(phone);
  await phone.mouse.click(center(snap.targets.single).x, center(snap.targets.single).y);
  await waitScreen(phone, (s) => s.screen === 'title', 'title after reload');
  snap = await ui(phone);
  if (!snap.targets.level15) throw new Error('Level 15 button missing on phone title');
  if (snap.records.unlockedLevel !== 15) throw new Error('Level 15 unlock did not survive reload');
  await phone.screenshot({ path: '/tmp/sparks-title-phone.png', type: 'png' });
  saveShot('/tmp/sparks-title-phone.png', 'sparks-title-phone.png');

  await phone.mouse.click(center(snap.targets.lego).x, center(snap.targets.lego).y);
  await waitScreen(phone, (s) => s.almanacOpen, 'almanac open');
  snap = await ui(phone);
  await phone.mouse.click(center(snap.targets['almanac-tab-bugs']).x, center(snap.targets['almanac-tab-bugs']).y);
  await waitScreen(phone, (s) => s.almanacTab === 'bugs', 'bugs tab');
  snap = await ui(phone);
  const termiteIndex = 31;
  const pageGuess = Math.floor(termiteIndex / 8);
  for (let i = 0; i < pageGuess; i++) {
    if (!snap.targets['almanac-next']) break;
    await phone.mouse.click(center(snap.targets['almanac-next']).x, center(snap.targets['almanac-next']).y);
    await phone.waitForTimeout(80);
    snap = await ui(phone);
  }
  const tile = snap.targets[`almanac-tile-${termiteIndex}`] ?? snap.targets['almanac-tile-0'];
  if (tile) await phone.mouse.click(center(tile).x, center(tile).y);
  await phone.waitForTimeout(120);
  await phone.screenshot({ path: '/tmp/sparks-almanac-phone.png', type: 'png' });
  saveShot('/tmp/sparks-almanac-phone.png', 'sparks-almanac-phone.png');
  snap = await ui(phone);
  await phone.mouse.click(center(snap.targets['almanac-close']).x, center(snap.targets['almanac-close']).y);
  await waitScreen(phone, (s) => !s.almanacOpen && s.screen === 'title', 'almanac closed');

  await phone.goto(`${BASE}/?e2e=1&shot=15`, { waitUntil: 'networkidle' });
  await phone.waitForTimeout(400);
  await phone.screenshot({ path: '/tmp/sparks-board-phone.png', type: 'png' });
  saveShot('/tmp/sparks-board-phone.png', 'sparks-board-phone.png');
  await phone.close();

  const play = await open({ width: 844, height: 390 });
  await play.goto(`${BASE}/?e2e=1`, { waitUntil: 'networkidle' });
  await play.evaluate(() => {
    localStorage.setItem(
      'crit-terror.records.v1',
      JSON.stringify({
        levels: { 14: { score: 3600, stars: 2 } },
        unlockedLevel: 15,
        critters: ['blob', 'beetle', 'roller', 'termite'],
      }),
    );
  });
  await play.reload({ waitUntil: 'networkidle' });
  await waitScreen(play, (s) => s.screen === 'modes', 'play modes');
  snap = await ui(play);
  await play.mouse.click(center(snap.targets.single).x, center(snap.targets.single).y);
  await waitScreen(play, (s) => s.screen === 'title', 'play title');
  snap = await ui(play);
  await play.mouse.click(center(snap.targets.level15).x, center(snap.targets.level15).y);
  await waitScreen(play, (s) => s.screen === 'play' && !s.duo, 'level 15 play');
  snap = await ui(play);
  for (let i = 0; i < 4 && (!snap.targets.laser || !snap.targets.repair); i++) {
    await play.mouse.click(center(snap.targets.page).x, center(snap.targets.page).y);
    await play.waitForTimeout(60);
    snap = await ui(play);
  }
  if (!snap.targets.laser || !snap.targets.repair) throw new Error('Toolbar page 4 missing Laser or Repair');
  await play.mouse.click(center(snap.targets.laser).x, center(snap.targets.laser).y);
  snap = await ui(play);
  if (snap.selected !== 'laser') throw new Error('Laser Brick did not select from real controls');
  const beforeLaser = snap.bricks;
  await play.mouse.click(lawnCell(snap.targets.lawn, 1, 2).x, lawnCell(snap.targets.lawn, 1, 2).y);
  snap = await ui(play);
  if (snap.bricks !== beforeLaser - 60) throw new Error(`Laser Brick place failed (${beforeLaser} -> ${snap.bricks})`);
  await play.mouse.click(center(snap.targets.repair).x, center(snap.targets.repair).y);
  snap = await ui(play);
  if (snap.selected !== 'repair') throw new Error('Repair Brick did not select from real controls');
  const beforeRepair = snap.bricks;
  await play.mouse.click(lawnCell(snap.targets.lawn, 2, 2).x, lawnCell(snap.targets.lawn, 2, 2).y);
  snap = await ui(play);
  if (snap.bricks !== beforeRepair - 40) throw new Error(`Repair Brick place failed (${beforeRepair} -> ${snap.bricks})`);

  for (let cycle = 0; cycle < 10; cycle++) {
    await play.keyboard.press('Enter');
    await play.waitForTimeout(120);
    snap = await ui(play);
    if (snap.screen !== 'play') throw new Error(`reset cycle ${cycle} left play`);
  }
  await play.reload({ waitUntil: 'networkidle' });
  await waitScreen(play, (s) => s.screen === 'modes', 'progress reload');
  snap = await ui(play);
  if (snap.records.unlockedLevel !== 15) throw new Error('progress did not survive reload');
  await play.close();

  const laptop = await open({ width: 1280, height: 800 });
  await laptop.goto(`${BASE}/?e2e=1&shot=15`, { waitUntil: 'networkidle' });
  await laptop.waitForTimeout(400);
  await laptop.screenshot({ path: '/tmp/sparks-board-laptop.png', type: 'png' });
  saveShot('/tmp/sparks-board-laptop.png', 'sparks-board-laptop.png');
  await laptop.close();

  const duo = await open({ width: 1280, height: 800 });
  await duo.goto(`${BASE}/?e2e=1`, { waitUntil: 'networkidle' });
  await waitScreen(duo, (s) => s.screen === 'modes', 'duo modes');
  snap = await ui(duo);
  await duo.mouse.click(center(snap.targets.double).x, center(snap.targets.double).y);
  await waitScreen(duo, (s) => s.screen === 'howto', 'howto');
  snap = await ui(duo);
  await duo.mouse.click(center(snap.targets['howto-play']).x, center(snap.targets['howto-play']).y);
  await waitScreen(duo, (s) => s.duo && s.screen === 'play', 'duo play');
  snap = await ui(duo);
  let found = false;
  for (let i = 0; i < 20; i++) {
    if (snap.targets['bug-termite'] || snap.targets['bug-smokeBug'] || snap.targets['bug-balloonBug']) {
      found = true;
      break;
    }
    await duo.mouse.click(center(snap.targets['bug-page']).x, center(snap.targets['bug-page']).y);
    await duo.waitForTimeout(60);
    snap = await ui(duo);
  }
  if (!found) throw new Error('Double Player bug pages never showed a new bug');
  await duo.screenshot({ path: '/tmp/sparks-duo-laptop.png', type: 'png' });
  saveShot('/tmp/sparks-duo-laptop.png', 'sparks-duo-laptop.png');
  await duo.close();

  if (errors.length) throw new Error(`Console errors:\n${errors.join('\n')}`);
  console.log('sparks-e2e PASS');
} finally {
  await browser.close();
}

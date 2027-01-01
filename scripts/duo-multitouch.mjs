import { chromium } from 'playwright-core';
import { mkdirSync, copyFileSync } from 'node:fs';
import { resolve } from 'node:path';

const BASE = process.env.DUO_URL ?? 'http://127.0.0.1:4818';
const ARTIFACTS = ['/opt/cursor/artifacts', '/cursor/stores/self/artifacts'];
for (const dir of ARTIFACTS) mkdirSync(dir, { recursive: true });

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

async function touch(client, type, points) {
  await client.send('Input.dispatchTouchEvent', {
    type,
    touchPoints: points.map((p) => ({ x: Math.round(p.x), y: Math.round(p.y), id: p.id })),
  });
}

async function tap(client, id, point) {
  await touch(client, 'touchStart', [{ id, ...point }]);
  await touch(client, 'touchEnd', [{ id, ...point }]);
}

function saveShot(src, name) {
  for (const dir of ARTIFACTS) copyFileSync(src, resolve(dir, name));
}

const browser = await chromium.launch({
  executablePath: '/usr/bin/google-chrome',
  headless: true,
  args: ['--no-sandbox', '--disable-gpu'],
});

const errors = [];
const page = await browser.newPage({
  viewport: { width: 1180, height: 820 },
  hasTouch: true,
  isMobile: true,
  deviceScaleFactor: 1,
});
page.on('pageerror', (err) => errors.push(String(err)));
page.on('console', (msg) => {
  if (msg.type() === 'error') errors.push(msg.text());
});

const client = await page.context().newCDPSession(page);

try {
  await page.goto(`${BASE}/?e2e=1`, { waitUntil: 'networkidle' });
  await waitScreen(page, (s) => s.screen === 'modes', 'modes');
  let snap = await ui(page);
  await tap(client, 1, center(snap.targets.double));
  await waitScreen(page, (s) => s.targets['team-up'] && s.targets['bug-battle'], 'chooser');

  snap = await ui(page);
  await tap(client, 1, center(snap.targets['team-up']));
  snap = await waitScreen(page, (s) => s.targets['team-medium'], 'team picker');
  await tap(client, 1, center(snap.targets['team-medium']));
  await waitScreen(page, (s) => s.team && s.targets['p1-shooter'] && s.targets['p2-wall'], 'team up');

  snap = await ui(page);
  const p1Shooter = center(snap.targets['p1-shooter']);
  const p2Wall = center(snap.targets['p2-wall']);

  // Both players pick a Lego at the same moment.
  await touch(client, 'touchStart', [
    { id: 1, ...p1Shooter },
    { id: 2, ...p2Wall },
  ]);
  await touch(client, 'touchEnd', [
    { id: 1, ...p1Shooter },
    { id: 2, ...p2Wall },
  ]);
  snap = await ui(page);
  if (snap.selected !== 'shooter') throw new Error(`Player 1 pick failed: ${snap.selected}`);

  const before = await ui(page);
  const top = lawnCell(before.targets.lawn, 1, 0);
  const bottom = lawnCell(before.targets.lawn, 1, 4);

  // One finger stays down on the top rows while the other places on the bottom rows.
  await touch(client, 'touchStart', [{ id: 1, ...top }]);
  await touch(client, 'touchStart', [
    { id: 1, ...top },
    { id: 2, ...bottom },
  ]);
  await touch(client, 'touchEnd', [{ id: 2, ...bottom }]);
  await touch(client, 'touchEnd', [{ id: 1, ...top }]);
  const after = await ui(page);
  if (after.towers < before.towers + 2) {
    throw new Error(`Overlapping Team Up places failed: ${JSON.stringify({ before: before.towers, after: after.towers, bricks: after.bricks, p2: after.p2Bricks })}`);
  }
  if (after.bricks !== before.bricks - 50 || after.p2Bricks !== before.p2Bricks - 40) {
    throw new Error(`Team Up piles did not both spend: ${JSON.stringify({ bricks: after.bricks, p2: after.p2Bricks })}`);
  }

  // Hold Player 1's column while Player 2 flips and picks.
  snap = await ui(page);
  const p1Wall = center(snap.targets['p1-wall']);
  const p2Flip = center(snap.targets['page-p2']);
  await touch(client, 'touchStart', [{ id: 1, ...p1Wall }]);
  await touch(client, 'touchStart', [
    { id: 1, ...p1Wall },
    { id: 2, ...p2Flip },
  ]);
  await touch(client, 'touchEnd', [{ id: 2, ...p2Flip }]);
  snap = await ui(page);
  if (snap.selected !== 'wall') throw new Error(`Held Player 1 finger blocked Player 2: ${snap.selected}`);
  if (!snap.targets['p2-spikebrick']) throw new Error('Player 2 page flip did not land while Player 1 held a finger');
  await touch(client, 'touchEnd', [{ id: 1, ...p1Wall }]);

  const shotPath = '/tmp/duo-multitouch-ipad.png';
  await page.screenshot({ path: shotPath, type: 'png' });
  saveShot(shotPath, 'duo-multitouch-ipad.png');

  // Two-finger gesture should not zoom the page.
  const scaleBefore = await page.evaluate(() => window.visualViewport?.scale ?? 1);
  await touch(client, 'touchStart', [
    { id: 1, x: 420, y: 360 },
    { id: 2, x: 760, y: 420 },
  ]);
  await touch(client, 'touchMove', [
    { id: 1, x: 360, y: 320 },
    { id: 2, x: 840, y: 480 },
  ]);
  await touch(client, 'touchEnd', [
    { id: 1, x: 360, y: 320 },
    { id: 2, x: 840, y: 480 },
  ]);
  const scaleAfter = await page.evaluate(() => window.visualViewport?.scale ?? 1);
  if (scaleBefore !== 1 || scaleAfter !== 1) throw new Error(`Two-finger gesture changed zoom: ${scaleBefore} -> ${scaleAfter}`);

  // Bug Battle curtains ignore the covered half.
  await page.goto(`${BASE}/?e2e=1`, { waitUntil: 'networkidle' });
  snap = await ui(page);
  await tap(client, 1, center(snap.targets.double));
  snap = await waitScreen(page, (s) => s.targets['bug-battle'], 'chooser again');
  await tap(client, 1, center(snap.targets['bug-battle']));
  snap = await waitScreen(page, (s) => s.battle && s.turn === 'lego', 'lego turn');
  await tap(client, 1, center(snap.targets.shooter));
  const lawn = (await ui(page)).targets.lawn;
  const towersBefore = (await ui(page)).towers;
  await tap(client, 1, lawnCell(lawn, 6, 2));
  snap = await ui(page);
  if (snap.towers !== towersBefore) throw new Error('Lego turn accepted a tap on the curtained bug half');
  await tap(client, 1, lawnCell(lawn, 1, 2));
  snap = await ui(page);
  if (snap.towers !== towersBefore + 1) throw new Error('Lego turn did not place on the left half');
  await tap(client, 1, center(snap.targets.done));
  snap = await waitScreen(page, (s) => s.turn === 'bug', 'bug turn');
  await tap(client, 1, center(snap.targets['bug-blob']));
  const planBefore = (await ui(page)).plan;
  await tap(client, 1, lawnCell(lawn, 1, 2));
  snap = await ui(page);
  if (snap.plan !== planBefore) throw new Error('Bug turn accepted a tap on the curtained Lego half');
  await tap(client, 1, lawnCell(lawn, 6, 2));
  snap = await ui(page);
  if (snap.plan !== planBefore + 1) throw new Error('Bug turn did not place on the right half');

  if (errors.length) throw new Error(`Console errors:\n${errors.join('\n')}`);
  console.log('duo-multitouch PASS');
} finally {
  await browser.close();
}

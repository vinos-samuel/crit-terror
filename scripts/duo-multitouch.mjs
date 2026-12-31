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

function lawnCell(lawn, colFrac, rowFrac) {
  return { x: lawn.x + lawn.w * colFrac, y: lawn.y + lawn.h * rowFrac };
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
  await waitScreen(page, (s) => s.screen === 'howto', 'howto');
  snap = await ui(page);
  await tap(client, 1, center(snap.targets['howto-play']));
  await waitScreen(page, (s) => s.duo && s.screen === 'play', 'duo play');

  snap = await ui(page);
  const shooter = center(snap.targets.shooter);
  const blob = center(snap.targets['bug-blob']);

  // Both players tap their buttons at the same moment.
  await touch(client, 'touchStart', [
    { id: 1, ...shooter },
    { id: 2, ...blob },
  ]);
  await touch(client, 'touchEnd', [
    { id: 1, ...shooter },
    { id: 2, ...blob },
  ]);
  snap = await ui(page);
  if (snap.selected !== 'shooter' || snap.selectedBug !== 'blob') {
    throw new Error(`Same-moment picks failed: ${JSON.stringify({ selected: snap.selected, selectedBug: snap.selectedBug })}`);
  }

  const before = await ui(page);
  const place = lawnCell(before.targets.lawn, 0.16, 0.5);
  const send = center(before.targets['row-1']);

  // Overlapping lawn actions: Player 1 places while Player 2 sends.
  await touch(client, 'touchStart', [{ id: 1, ...place }]);
  await touch(client, 'touchStart', [
    { id: 1, ...place },
    { id: 2, ...send },
  ]);
  await touch(client, 'touchEnd', [{ id: 2, ...send }]);
  await touch(client, 'touchEnd', [{ id: 1, ...place }]);
  const after = await ui(page);
  const placed = after.bricks <= before.bricks - 50;
  const sent = after.slime < before.slime - 4;
  if (!placed || !sent) {
    throw new Error(
      `Overlapping place and send failed: ${JSON.stringify({
        bricksBefore: before.bricks,
        bricksAfter: after.bricks,
        slimeBefore: before.slime,
        slimeAfter: after.slime,
        selected: after.selected,
        selectedBug: after.selectedBug,
      })}`,
    );
  }

  await page.waitForTimeout(400);
  const shotPath = '/tmp/duo-multitouch-ipad.png';
  await page.screenshot({ path: shotPath, type: 'png' });
  saveShot(shotPath, 'duo-multitouch-ipad.png');

  // One finger stays down on the left while the other taps the right.
  snap = await ui(page);
  if (snap.selected) await tap(client, 1, center(snap.targets[snap.selected]));
  if (snap.selectedBug) await tap(client, 2, center(snap.targets[`bug-${snap.selectedBug}`]));
  snap = await ui(page);
  const wall = center(snap.targets.wall);
  const beetle = center(snap.targets['bug-beetle'] ?? snap.targets['bug-blob']);
  await touch(client, 'touchStart', [{ id: 1, ...wall }]);
  await touch(client, 'touchStart', [
    { id: 1, ...wall },
    { id: 2, ...beetle },
  ]);
  await touch(client, 'touchEnd', [{ id: 2, ...beetle }]);
  snap = await ui(page);
  if (snap.selected !== 'wall' || !snap.selectedBug) {
    throw new Error(`Held finger blocked the other tap: ${JSON.stringify({ selected: snap.selected, selectedBug: snap.selectedBug })}`);
  }
  await touch(client, 'touchEnd', [{ id: 1, ...wall }]);

  // Quick alternating taps.
  snap = await ui(page);
  if (snap.selected) await tap(client, 1, center(snap.targets[snap.selected]));
  if (snap.selectedBug) await tap(client, 2, center(snap.targets[`bug-${snap.selectedBug}`]));
  for (let i = 0; i < 3; i++) {
    snap = await ui(page);
    await tap(client, 1, center(snap.targets.shooter));
    snap = await ui(page);
    if (snap.selected !== 'shooter') throw new Error(`Alternating Lego tap failed on pass ${i}`);
    await tap(client, 2, center(snap.targets['bug-blob']));
    snap = await ui(page);
    if (snap.selectedBug !== 'blob') throw new Error(`Alternating bug tap failed on pass ${i}`);
    await tap(client, 1, center(snap.targets.shooter));
    await tap(client, 2, center(snap.targets['bug-blob']));
  }
  snap = await ui(page);
  await tap(client, 1, center(snap.targets.shooter));
  await tap(client, 2, center(snap.targets['bug-blob']));
  snap = await ui(page);
  if (snap.selected !== 'shooter' || snap.selectedBug !== 'blob') {
    throw new Error(`Alternating taps failed: ${JSON.stringify({ selected: snap.selected, selectedBug: snap.selectedBug })}`);
  }

  // Two-finger gesture should not zoom the page or freeze later taps.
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
  if (scaleBefore !== 1 || scaleAfter !== 1) {
    throw new Error(`Two-finger gesture changed zoom: ${scaleBefore} -> ${scaleAfter}`);
  }
  snap = await ui(page);
  await tap(client, 1, center(snap.targets.lobber));
  snap = await ui(page);
  if (snap.selected !== 'lobber') {
    throw new Error(`Tap after two-finger gesture failed: ${snap.selected}`);
  }

  if (errors.length) throw new Error(`Console errors:\n${errors.join('\n')}`);
  console.log('duo-multitouch PASS');
} finally {
  await browser.close();
}

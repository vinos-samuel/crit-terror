import { chromium } from 'playwright-core';
import { mkdirSync, copyFileSync } from 'node:fs';
import { resolve } from 'node:path';

const BASE = process.env.DUO_URL ?? 'http://127.0.0.1:4818';
const ARTIFACTS = ['/opt/cursor/artifacts', '/cursor/stores/self/artifacts'];
for (const dir of ARTIFACTS) mkdirSync(dir, { recursive: true });

function saveShot(src, name) {
  for (const dir of ARTIFACTS) copyFileSync(src, resolve(dir, name));
}

async function ui(page) {
  return page.evaluate(() => window.__critUi());
}

async function clickTarget(page, id) {
  const snap = await ui(page);
  const r = snap.targets[id];
  if (!r) throw new Error(`Missing target ${id} on ${snap.screen}`);
  await page.mouse.click(r.x + r.w / 2, r.y + r.h / 2);
}

async function waitScreen(page, pred, label, ms = 8000) {
  const start = Date.now();
  while (Date.now() - start < ms) {
    const snap = await ui(page);
    if (pred(snap)) return snap;
    await page.waitForTimeout(50);
  }
  throw new Error(`Timed out waiting for ${label}: ${JSON.stringify(await ui(page))}`);
}

async function shot(page, name) {
  const path = `/tmp/${name}`;
  await page.screenshot({ path, type: 'png' });
  saveShot(path, name);
}

async function openDuo(page) {
  await waitScreen(page, (s) => s.screen === 'modes', 'modes');
  await clickTarget(page, 'double');
  await waitScreen(page, (s) => s.screen === 'howto', 'howto');
  await clickTarget(page, 'howto-play');
  await waitScreen(page, (s) => s.screen === 'play' && s.duo, 'duo play');
}

async function forceWin(page, winner) {
  await page.evaluate((who) => {
    if (!window.__critE2E) throw new Error('e2e helper missing');
    window.__critE2E.finish(who);
  }, winner);
}

const browser = await chromium.launch({
  executablePath: '/usr/bin/google-chrome',
  headless: true,
  args: ['--no-sandbox', '--disable-gpu'],
});

const errors = [];
function watch(page) {
  page.on('pageerror', (err) => errors.push(String(err)));
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });
}

try {
  // Persistence seed. One context so the reload keeps localStorage.
  const persistCtx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const seed = await persistCtx.newPage();
  watch(seed);
  await seed.goto(BASE, { waitUntil: 'networkidle' });
  await seed.evaluate(() => {
    localStorage.setItem(
      'crit-terror.records.v1',
      JSON.stringify({
        levels: { 1: { score: 2140, stars: 2 } },
        unlockedLevel: 3,
        critters: ['blob', 'beetle', 'roller', 'pogo', 'crab'],
      }),
    );
    localStorage.setItem(
      'crit-terror.wallet.v1',
      JSON.stringify({ cash: 250, levels: { wall: 2, shooter: 1, lobber: 1, smacker: 1, ice: 1, spikebrick: 1, trap: 1, gatherer: 1, blaster: 1, spring: 1, tingling: 1, corroding: 1, bricktrick: 1, boomerang: 1, magnet: 1 } }),
    );
  });
  await seed.reload({ waitUntil: 'networkidle' });
  await openDuo(seed);
  await clickTarget(seed, 'shooter');
  const lawn = (await ui(seed)).targets.lawn;
  await seed.mouse.click(lawn.x + lawn.w * 0.2, lawn.y + lawn.h * 0.5);
  await clickTarget(seed, 'bug-blob');
  await clickTarget(seed, 'row-2');
  await seed.waitForTimeout(400);
  await seed.close();

  const reload = await persistCtx.newPage();
  watch(reload);
  await reload.goto(BASE, { waitUntil: 'networkidle' });
  const persisted = await reload.evaluate(() => ({
    records: JSON.parse(localStorage.getItem('crit-terror.records.v1') || 'null'),
    wallet: JSON.parse(localStorage.getItem('crit-terror.wallet.v1') || 'null'),
  }));
  if (persisted.records?.unlockedLevel !== 3 || persisted.records?.levels?.[1]?.score !== 2140) {
    throw new Error(`Single-player records changed: ${JSON.stringify(persisted.records)}`);
  }
  if (persisted.wallet?.cash !== 250 || persisted.wallet?.levels?.wall !== 2) {
    throw new Error(`Wallet changed: ${JSON.stringify(persisted.wallet)}`);
  }
  await persistCtx.close();

  // Phone playthrough + screenshots
  const phone = await browser.newPage({ viewport: { width: 844, height: 390 }, hasTouch: true });
  watch(phone);
  await phone.goto(`${BASE}/?e2e=1`, { waitUntil: 'networkidle' });
  await waitScreen(phone, (s) => s.screen === 'modes', 'phone modes');
  await shot(phone, 'duo-title-phone.png');
  await clickTarget(phone, 'double');
  await waitScreen(phone, (s) => s.screen === 'howto', 'phone howto');
  await shot(phone, 'duo-howto-phone.png');
  await clickTarget(phone, 'howto-play');
  await waitScreen(phone, (s) => s.duo && s.screen === 'play', 'phone match');
  await clickTarget(phone, 'shooter');
  const phoneLawn = (await ui(phone)).targets.lawn;
  await phone.touchscreen.tap(phoneLawn.x + phoneLawn.w * 0.18, phoneLawn.y + phoneLawn.h * 0.5);
  await clickTarget(phone, 'bug-blob');
  await clickTarget(phone, 'row-2');
  await phone.waitForTimeout(900);
  await phone.mouse.move(8, 8);
  await shot(phone, 'duo-match-phone.png');

  // Simultaneous touches, one per side
  await phone.evaluate(() => {
    // Clear leftover picks so the two-finger check starts clean.
    window.__critUi();
  });
  const before = await ui(phone);
  if (before.selected || before.selectedBug) {
    if (before.selected) await clickTarget(phone, before.selected);
    if (before.selectedBug) await clickTarget(phone, `bug-${before.selectedBug}`);
  }
  const left = (await ui(phone)).targets.wall;
  const right = before.targets['bug-blob'] ?? before.targets['bug-beetle'];
  if (!left || !right) throw new Error('Need both side buttons for multi-touch');
  await phone.evaluate(
    ({ left, right }) => {
      const canvas = document.querySelector('#game');
      const fire = (id, x, y) => {
        canvas.dispatchEvent(
          new PointerEvent('pointerdown', {
            bubbles: true,
            cancelable: true,
            pointerId: id,
            pointerType: 'touch',
            clientX: x,
            clientY: y,
            isPrimary: id === 1,
          }),
        );
      };
      fire(1, left.x + left.w / 2, left.y + left.h / 2);
      fire(2, right.x + right.w / 2, right.y + right.h / 2);
    },
    { left, right },
  );
  const afterTouch = await ui(phone);
  if (afterTouch.selected !== 'wall' || afterTouch.selectedBug !== 'blob') {
    throw new Error(`Simultaneous touches failed: ${JSON.stringify({ selected: afterTouch.selected, selectedBug: afterTouch.selectedBug })}`);
  }

  await forceWin(phone, 1);
  await waitScreen(phone, (s) => s.phase === 'won', 'p1 trophy');
  await shot(phone, 'duo-trophy-p1-phone.png');
  await clickTarget(phone, 'duo-again');
  await waitScreen(phone, (s) => s.duo && s.phase === 'wave', 'play again');
  await forceWin(phone, 2);
  await waitScreen(phone, (s) => s.phase === 'lost', 'p2 trophy');
  await clickTarget(phone, 'duo-home');
  await waitScreen(phone, (s) => s.screen === 'modes', 'home from trophy');
  await phone.close();

  // Laptop screenshots and trophy
  const laptop = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  watch(laptop);
  await laptop.goto(`${BASE}/?e2e=1`, { waitUntil: 'networkidle' });
  await openDuo(laptop);
  await clickTarget(laptop, 'shooter');
  const lapLawn = (await ui(laptop)).targets.lawn;
  await laptop.mouse.click(lapLawn.x + lapLawn.w * 0.2, lapLawn.y + lapLawn.h * 0.3);
  await clickTarget(laptop, 'bug-blob');
  await clickTarget(laptop, 'row-1');
  await laptop.waitForTimeout(900);
  await laptop.mouse.move(8, 8);
  await shot(laptop, 'duo-match-laptop.png');
  await forceWin(laptop, 2);
  await waitScreen(laptop, (s) => s.phase === 'lost', 'laptop p2 trophy');
  await shot(laptop, 'duo-trophy-p2-laptop.png');
  await clickTarget(laptop, 'duo-home');
  await waitScreen(laptop, (s) => s.screen === 'modes', 'laptop home');

  // Single player still opens from the mode screen
  await clickTarget(laptop, 'single');
  await waitScreen(laptop, (s) => s.screen === 'title', 'level select');
  await clickTarget(laptop, 'level1');
  await waitScreen(laptop, (s) => s.screen === 'play' && !s.duo, 'level 1');
  await laptop.close();

  // 10 match/reset cycles
  const cycle = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  watch(cycle);
  await cycle.goto(`${BASE}/?e2e=1`, { waitUntil: 'networkidle' });
  await openDuo(cycle);
  for (let i = 0; i < 10; i++) {
    await forceWin(cycle, i % 2 === 0 ? 1 : 2);
    await waitScreen(cycle, (s) => s.phase === 'won' || s.phase === 'lost', `cycle ${i} end`);
    await clickTarget(cycle, 'duo-again');
    await waitScreen(cycle, (s) => s.duo && s.phase === 'wave', `cycle ${i} reset`);
  }
  await cycle.close();

  if (errors.length) throw new Error(`Console errors:\n${errors.join('\n')}`);
  console.log('duo-e2e PASS');
} finally {
  await browser.close();
}

import { chromium } from 'playwright-core';
import { mkdirSync } from 'node:fs';

const BASE = process.env.DUO_URL ?? 'http://127.0.0.1:4818';
const OUT = '/opt/cursor/artifacts';
mkdirSync(OUT, { recursive: true });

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
  throw new Error(`Timed out waiting for ${label}`);
}

async function click(page, id) {
  const snap = await ui(page);
  const rect = snap.targets[id];
  if (!rect) throw new Error(`Missing ${id}`);
  await page.mouse.click(rect.x + rect.w / 2, rect.y + rect.h / 2);
}

function cell(lawn, col, row) {
  return { x: lawn.x + lawn.w * ((col + 0.5) / 9), y: lawn.y + lawn.h * ((row + 0.5) / 5) };
}

async function shot(page, name) {
  await page.screenshot({ path: `${OUT}/${name}.png`, type: 'png' });
}

async function openBattle(page) {
  await page.goto(`${BASE}/?e2e=1`, { waitUntil: 'networkidle' });
  await waitScreen(page, (s) => s.targets.double, 'modes');
  await click(page, 'double');
  await waitScreen(page, (s) => s.targets['bug-battle'], 'chooser');
}

const browser = await chromium.launch({
  executablePath: '/usr/bin/google-chrome',
  headless: true,
  args: ['--no-sandbox', '--disable-gpu'],
});

const devices = [
  ['phone', 844, 390],
  ['ipad', 1180, 820],
];

for (const [device, w, h] of devices) {
  const page = await browser.newPage({ viewport: { width: w, height: h } });
  await openBattle(page);
  await shot(page, `dp4-chooser-${device}`);

  await click(page, 'bug-battle');
  await waitScreen(page, (s) => s.turn === 'lego', 'lego');
  await click(page, 'shooter');
  let lawn = (await ui(page)).targets.lawn;
  await page.mouse.click(cell(lawn, 1, 1).x, cell(lawn, 1, 1).y);
  await page.mouse.click(cell(lawn, 0, 2).x, cell(lawn, 0, 2).y);
  await shot(page, `dp4-lego-turn-${device}`);

  await click(page, 'done');
  await waitScreen(page, (s) => s.turn === 'bug', 'bug');
  lawn = (await ui(page)).targets.lawn;
  async function pickBug(kind) {
    for (let i = 0; i < 6; i++) {
      const snap = await ui(page);
      if (snap.targets[`bug-${kind}`]) {
        await click(page, `bug-${kind}`);
        return;
      }
      await click(page, 'bug-page');
    }
    throw new Error(`Could not reach ${kind} in 5 flips`);
  }
  await pickBug('smokeBug');
  await page.mouse.click(cell(lawn, 6, 1).x, cell(lawn, 6, 1).y);
  await pickBug('roller');
  if (device === 'phone') {
    const hover = cell(lawn, 6, 1);
    await page.mouse.move(hover.x, hover.y);
    await page.waitForTimeout(80);
    await shot(page, 'dp4-combo-preview-phone');
  }
  await page.mouse.click(cell(lawn, 6, 1).x, cell(lawn, 6, 1).y);
  await pickBug('bugKing');
  await page.mouse.click(cell(lawn, 7, 3).x, cell(lawn, 7, 3).y);
  for (let i = 0; i < 6; i++) {
    const snap = await ui(page);
    if (snap.targets['bug-blob'] && snap.targets['bug-page']) break;
    await click(page, 'bug-page');
  }
  const panel = await ui(page);
  const cards = Object.keys(panel.targets).filter((id) => id.startsWith('bug-') && id !== 'bug-page');
  if (cards.length < 3) throw new Error(`Bug panel showed ${cards.length} cards`);
  const placed = await ui(page);
  if (placed.plan < 2) throw new Error(`Bug turn plan incomplete: ${placed.plan}`);
  await shot(page, `dp4-bug-turn-${device}`);

  await click(page, 'done');
  await waitScreen(page, (s) => s.turn === 'fight', 'fight');
  await page.waitForTimeout(700);
  await shot(page, `dp4-battle-${device}`);

  await page.evaluate(() => window.__critE2E.finish(1));
  await waitScreen(page, (s) => s.targets['party-again'], 'legos win');
  await shot(page, `dp4-legos-win-${device}`);

  await click(page, 'party-again');
  await waitScreen(page, (s) => s.turn === 'lego', 'again');
  await click(page, 'done');
  await click(page, 'done');
  await waitScreen(page, (s) => s.turn === 'fight' || s.phase === 'won', 'empty fight');
  await page.evaluate(() => window.__critE2E.finish(2));
  await waitScreen(page, (s) => s.targets['party-again'], 'bugs win');
  await shot(page, `dp4-bugs-win-${device}`);

  await click(page, 'party-home');
  await waitScreen(page, (s) => s.targets['team-up'], 'chooser back');
  await click(page, 'team-up');
  await waitScreen(page, (s) => s.targets['team-easy'] && s.targets['team-boss'], 'team picker');
  await shot(page, `dp4-team-picker-${device}`);
  await click(page, 'team-medium');
  await waitScreen(page, (s) => s.team, 'team');
  await click(page, 'p1-shooter');
  await click(page, 'p2-shooter');
  lawn = (await ui(page)).targets.lawn;
  await page.mouse.click(cell(lawn, 1, 0).x, cell(lawn, 1, 0).y);
  await page.mouse.click(cell(lawn, 1, 4).x, cell(lawn, 1, 4).y);
  await click(page, 'team-start');
  await page.waitForTimeout(900);
  await shot(page, `dp4-team-up-${device}`);
  await page.evaluate(() => window.__critE2E.finish(1));
  await waitScreen(page, (s) => s.targets['party-again'], 'team win');
  await shot(page, `dp4-team-win-${device}`);
  await page.close();
}

const laptop = await browser.newPage({ viewport: { width: 1280, height: 800 } });
await openBattle(laptop);
await click(laptop, 'bug-battle');
await waitScreen(laptop, (s) => s.turn === 'lego', 'laptop lego');
await click(laptop, 'shooter');
let laptopLawn = (await ui(laptop)).targets.lawn;
await laptop.mouse.click(cell(laptopLawn, 1, 2).x, cell(laptopLawn, 1, 2).y);
await click(laptop, 'done');
await waitScreen(laptop, (s) => s.turn === 'bug', 'laptop bug');
await click(laptop, 'bug-blob');
laptopLawn = (await ui(laptop)).targets.lawn;
await laptop.mouse.click(cell(laptopLawn, 6, 2).x, cell(laptopLawn, 6, 2).y);
await click(laptop, 'done');
await waitScreen(laptop, (s) => s.turn === 'fight', 'laptop fight');
await laptop.waitForTimeout(700);
await shot(laptop, 'dp4-battle-laptop');
await laptop.evaluate(() => window.__critE2E.finish(1));
await click(laptop, 'party-home');
await click(laptop, 'team-up');
await waitScreen(laptop, (s) => s.targets['team-medium'], 'laptop picker');
await click(laptop, 'team-medium');
await waitScreen(laptop, (s) => s.team, 'laptop team');
await click(laptop, 'p1-shooter');
await click(laptop, 'p2-shooter');
laptopLawn = (await ui(laptop)).targets.lawn;
await laptop.mouse.click(cell(laptopLawn, 1, 1).x, cell(laptopLawn, 1, 1).y);
await laptop.mouse.click(cell(laptopLawn, 1, 4).x, cell(laptopLawn, 1, 4).y);
await click(laptop, 'team-start');
await laptop.waitForTimeout(1200);
await shot(laptop, 'dp4-team-up-laptop');
await laptop.close();
await browser.close();
console.log('dp4 shots written');

import { chromium } from 'playwright-core';

const BASE = process.env.DUO_URL ?? 'http://127.0.0.1:4818';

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

async function click(page, id) {
  const snap = await ui(page);
  const rect = snap.targets[id];
  if (!rect) throw new Error(`Missing ${id}: ${Object.keys(snap.targets).join(',')}`);
  await page.mouse.click(rect.x + rect.w / 2, rect.y + rect.h / 2);
}

function sizeOf(rect) {
  return `${Math.round(rect.w)}x${Math.round(rect.h)}`;
}

const browser = await chromium.launch({
  executablePath: '/usr/bin/google-chrome',
  headless: true,
  args: ['--no-sandbox', '--disable-gpu'],
});
const errors = [];
const page = await browser.newPage({ viewport: { width: 1180, height: 820 } });
page.on('pageerror', (err) => errors.push(String(err)));
page.on('console', (msg) => {
  if (msg.type() === 'error') errors.push(msg.text());
});

try {
  await page.goto(`${BASE}/?e2e=1`, { waitUntil: 'networkidle' });
  await waitScreen(page, (s) => s.screen === 'modes', 'modes');

  // Reload mid-menu keeps Single Player progress.
  await page.evaluate(() => {
    localStorage.setItem(
      'crit-terror.records.v1',
      JSON.stringify({ levels: { 1: { score: 1800, stars: 2 } }, unlockedLevel: 3, critters: ['blob', 'beetle', 'roller', 'pogo'], carry: {} }),
    );
  });
  await page.reload({ waitUntil: 'networkidle' });
  let snap = await ui(page);
  if (snap.records.unlockedLevel !== 3 || snap.records.levels[1]?.score !== 1800) {
    throw new Error(`Reload lost Single Player progress: ${JSON.stringify(snap.records)}`);
  }

  await click(page, 'double');
  snap = await waitScreen(page, (s) => s.targets['chooser-back'], 'chooser');
  for (const id of ['team-up', 'bug-battle', 'chooser-back']) {
    if (!snap.targets[id]) throw new Error(`Chooser missing ${id}`);
  }
  await click(page, 'chooser-back');
  await waitScreen(page, (s) => s.screen === 'modes', 'back to modes');

  await click(page, 'double');
  await click(page, 'bug-battle');
  snap = await waitScreen(page, (s) => s.battle && s.turn === 'lego', 'lego turn');
  const doneSize = sizeOf(snap.targets.done);
  const shooterSize = sizeOf(snap.targets.shooter);
  await click(page, 'page');
  await click(page, 'pause');
  snap = await waitScreen(page, (s) => s.targets.resume && s.targets.restart, 'pause overlay');
  await click(page, 'resume');
  snap = await waitScreen(page, (s) => s.battle && s.turn === 'lego' && s.targets.done, 'resume battle');
  await click(page, 'pause');
  await click(page, 'restart');
  await waitScreen(page, (s) => s.battle && s.turn === 'lego' && s.bricks === 300, 'pause restart');

  for (let i = 0; i < 10; i++) {
    snap = await ui(page);
    if (sizeOf(snap.targets.done) !== doneSize || sizeOf(snap.targets.shooter) !== shooterSize) {
      throw new Error(`Bug Battle buttons changed size on cycle ${i}`);
    }
    await click(page, 'done');
    snap = await waitScreen(page, (s) => s.turn === 'bug', `bug turn ${i}`);
    await click(page, 'bug-page');
    await click(page, 'done');
    await waitScreen(page, (s) => s.turn === 'fight', `fight ${i}`);
    await page.evaluate(() => window.__critE2E.finish(1));
    snap = await waitScreen(page, (s) => s.targets['party-again'], `lego trophy ${i}`);
    await click(page, 'party-again');
    await waitScreen(page, (s) => s.battle && s.turn === 'lego' && s.bricks === 300 && s.bugPoints === 300, `play again ${i}`);
  }

  await page.evaluate(() => window.__critE2E.finish(2));
  // finish during lego turn should still open a trophy because phase becomes lost.
  snap = await waitScreen(page, (s) => s.targets['party-home'], 'bugs trophy');
  await click(page, 'party-home');
  await waitScreen(page, (s) => s.targets['team-up'], 'home to chooser');

  await click(page, 'team-up');
  snap = await waitScreen(page, (s) => s.targets['team-easy'] && s.targets['team-medium'] && s.targets['team-boss'] && s.targets['team-pick-back'], 'team picker');
  await click(page, 'team-pick-back');
  await waitScreen(page, (s) => s.targets['team-up'], 'picker back');
  await click(page, 'team-up');
  await click(page, 'team-medium');
  snap = await waitScreen(page, (s) => s.team && s.targets['team-start'], 'team up');
  const startSize = sizeOf(snap.targets['team-start']);
  const giftSize = sizeOf(snap.targets['gift-p1']);
  await click(page, 'page');
  await click(page, 'page-p2');
  await click(page, 'gift-p1');
  await click(page, 'gift-p2');
  await click(page, 'team-start');
  await waitScreen(page, (s) => s.phase === 'wave', 'team wave');

  for (let i = 0; i < 10; i++) {
    await page.evaluate(() => window.__critE2E.finish(1));
    snap = await waitScreen(page, (s) => s.targets['party-again'], `team trophy ${i}`);
    await click(page, 'party-again');
    snap = await waitScreen(page, (s) => s.team && s.targets['team-start'] && s.bricks === 140 && s.p2Bricks === 160, `team again ${i}`);
    if (sizeOf(snap.targets['team-start']) !== startSize || sizeOf(snap.targets['gift-p1']) !== giftSize) {
      throw new Error(`Team Up buttons changed size on cycle ${i}`);
    }
    await click(page, 'team-start');
    await waitScreen(page, (s) => s.phase === 'wave', `team wave ${i}`);
  }

  await page.evaluate(() => window.__critE2E.finish(2));
  snap = await waitScreen(page, (s) => s.targets['party-home'], 'team loss');
  await click(page, 'party-home');
  await waitScreen(page, (s) => s.targets['bug-battle'], 'team home');

  if (errors.length) throw new Error(`Console errors:\n${errors.join('\n')}`);
  console.log('dp4-qa PASS');
  console.log('Bug Battle Play Again cycles: 10');
  console.log('Team Up Play Again cycles: 10');
  console.log('Reload kept Single Player progress');
} finally {
  await browser.close();
}

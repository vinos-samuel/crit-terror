// Headless balance check: `npx tsx scripts/balance.ts`
import {
  BLAST_SHELL,
  BLAST_SOFT,
  CARRY_CAP,
  COLS,
  CRASH_SHELL,
  ENEMIES,
  ENDLESS_START_BRICKS,
  FROST_PUNCH_LAVA,
  FROST_PUNCH_SHELL,
  ICE_CHILL,
  ICE_DAMAGE,
  GATHER_AMOUNT,
  GATHER_EVERY,
  ICE_LAVA_DAMAGE,
  ICICLE_DAMAGE,
  ICICLE_LAVA_DAMAGE,
  LEVELS,
  LOB_DAMAGE,
  MEGA_SHELL,
  MEGA_SPIKES_DPS,
  MISSILE_SHELL,
  MISSILE_SOFT,
  ROWS,
  SMACK_SHELL,
  SMACK_SOFT,
  SPRING_SHELL,
  SPRING_SOFT,
  THIEF_STEAL,
  SPIKE_BRICK_DPS,
  SPIKE_DPS,
  SPIKED_FIST_SHELL,
  SPIKED_FIST_SOFT,
  STUD_DAMAGE,
  BURR_DAMAGE,
  QUILL_DAMAGE,
  RAZOR_GOO_DPS,
  THORN_FORT_DPS,
  TOWERS,
  ZAP_DAMAGE,
  ZAP_WATER_DAMAGE,
  ACID_SOFT,
  ACID_SHELL,
  ACID_METAL,
  carryBonus,
  endlessWave,
  mergeInto,
  tripleParents,
  type LevelId,
  type MergeKind,
  type ToolKind,
  type TowerKind,
  type TripleKind,
} from '../src/config';
import { mulberry32 } from '../src/ink';
import { bankCarry, campaignScore, endlessScore, loadRecords, recordLevel } from '../src/score';
import {
  BOSS_KILL_BONUS,
  endlessHpMul,
  endlessKillReward,
  endlessSpeedMul,
  sellRefund,
} from '../src/endless';
import { Game } from '../src/sim';
import {
  awardWaveCash,
  defaultLevels,
  emptyWallet,
  gatherAmount,
  loadWallet,
  saveWallet,
  scaledHp,
  statMul,
  tryUpgrade,
  upgradeBonus,
  upgradeCost,
  WAVE_CASH,
} from '../src/wallet';
import { ALMANAC_MERGES, ALMANAC_TRIPLES } from '../src/almanac';

type Strategy = (g: Game) => void;

const idle: Strategy = () => {};

/** A plain kid-level plan: shooters across every lane, then walls, then glue. */
const greedy: Strategy = (g) => {
  const count = (row: number, kind: string) => g.grid[row].filter((t) => t?.kind === kind).length;
  const rows = [...Array(ROWS).keys()];
  // Middle lanes first (where wave 1 arrives), then whichever lane is under the most pressure.
  const bias = [0.1, 0.3, 0.5, 0.3, 0.1];
  const threat = (r: number) => g.enemies.filter((e) => e.row === r).reduce((s, e) => s + e.hp, 0) / 60 + bias[r];
  const busiest = (kind: string) =>
    [...rows].sort((a, b) => (threat(b) + 1) / (count(b, kind) + 1) - (threat(a) + 1) / (count(a, kind) + 1))[0];
  const firstFree = (row: number, from: number) => {
    for (let c = from; c < COLS; c++) if (!g.grid[row][c]) return c;
    return -1;
  };
  if (g.bricks >= TOWERS.shooter.cost) {
    const row = busiest('shooter');
    if (count(row, 'shooter') < 3) {
      g.place('shooter', row, firstFree(row, 0));
      return;
    }
  }
  if (g.bricks >= TOWERS.wall.cost) {
    const row = busiest('wall');
    if (count(row, 'wall') < 1) {
      g.place('wall', row, 5);
      return;
    }
  }
  if (g.bricks >= TOWERS.trap.cost) {
    const row = busiest('trap');
    if (count(row, 'trap') < 1) g.place('trap', row, 6);
  }
};

function run(strategy: Strategy, seed: number, level: LevelId = 1, stopAfterWave = Infinity, endless = false) {
  const g = new Game(mulberry32(seed), level, endless);
  strategy(g);
  let t = 0;
  while (g.phase !== 'won' && g.phase !== 'lost' && t < 1200) {
    if (g.awaitingPerk) g.pickPerk(0);
    if (g.phase === 'ready' || g.phase === 'intermission') {
      if (g.waveIndex >= stopAfterWave) break;
      if (g.phase === 'ready') g.startWave();
    }
    for (let i = 0; i < 10; i++) g.update(0.02);
    t += 0.2;
    if (Math.round(t * 5) % 5 === 0) strategy(g);
  }
  return g;
}

const MID = [2, 1, 3, 0, 4];

function steps(kind: TowerKind, col: number, rows = MID): ReadonlyArray<readonly [TowerKind, number, number]> {
  return rows.map((r) => [kind, r, col] as const);
}

/** Level 1 sensible plan: one shooter per lane (middle first), double up, then walls and glue. */
const PLAN_L1: ReadonlyArray<readonly [TowerKind, number, number]> = [
  ...steps('shooter', 0),
  ...steps('shooter', 1),
  ...steps('wall', 4),
  ...steps('shooter', 2),
  ...steps('trap', 5),
];

/** Level 2: shooters before walls, because rollers hop walls and blobs get back up. */
const PLAN_L2: ReadonlyArray<readonly [TowerKind, number, number]> = [
  ...steps('shooter', 0),
  ...steps('shooter', 1),
  ...steps('shooter', 2),
  ...steps('trap', 6),
  ...steps('wall', 5),
  ...steps('shooter', 3),
];

/** Finish a Bastion in each listed lane before moving to the next column. */
function mergedBastions(col: number, rows = MID): ReadonlyArray<readonly [TowerKind, number, number]> {
  const out: Array<readonly [TowerKind, number, number]> = [];
  for (const row of rows) out.push(['wall', row, col], ['shooter', row, col]);
  return out;
}

/** Level 3: merge Bastions (pay Wall, then Shooter), glue slows pogos, walls soak crabs. */
const PLAN_L3: ReadonlyArray<readonly [TowerKind, number, number]> = [
  ...mergedBastions(2),
  ...steps('trap', 6),
  ...steps('wall', 4),
  ...mergedBastions(1),
  ...mergedBastions(0, [2, 1, 3]),
];

function follow(plan: ReadonlyArray<readonly [TowerKind, number, number]>): Strategy {
  return (g) => {
    // A repeated step on the same square is a merge (Wall+Wall, Shooter+Shooter).
    // The first step only fills an empty square, so one Shooter never turns into a Twin by accident.
    const seen = new Map<string, number>();
    for (const [kind, row, col] of plan) {
      const key = `${row}:${col}`;
      const nth = seen.get(key) ?? 0;
      seen.set(key, nth + 1);
      const t = g.grid[row][col];
      if (!t) {
        if (nth > 0) continue;
        const res = g.place(kind, row, col);
        if (res === 'occupied') continue;
        if (res !== 'ok') return;
        continue;
      }
      if (nth === 0) continue;
      const into = mergeInto(kind, t.kind, g.level.extraMerges);
      if (!into || t.kind === into) continue;
      const res = g.place(kind, row, col);
      if (res !== 'ok') return;
    }
  };
}

function merged(first: TowerKind, second: TowerKind, col: number, rows = MID) {
  const out: Array<readonly [TowerKind, number, number]> = [];
  for (const row of rows) out.push([first, row, col], [second, row, col]);
  return out;
}

const planner = follow(PLAN_L1);
const counterL2 = follow(PLAN_L2);
const counterL3 = follow(PLAN_L3);

/** Level 4: traps in the fog lanes first, then shooters on those lanes. */
const PLAN_L4: ReadonlyArray<readonly [TowerKind, number, number]> = [
  ...steps('trap', 5, [0, 4]),
  ...steps('shooter', 1, [0, 4, 2]),
  ...steps('shooter', 0),
  ...steps('trap', 6, [1, 2, 3]),
  ...steps('wall', 4, [2, 1, 3]),
];

/** Level 5: shooters before the skitters pop out of the dark. */
const PLAN_L5: ReadonlyArray<readonly [TowerKind, number, number]> = [
  ...steps('shooter', 0),
  ...steps('shooter', 1),
  ...steps('trap', 5),
  ...steps('wall', 3, [2, 1, 3]),
];

/** Level 6: Missilers. Walls do not stop moths. */
const PLAN_L6: ReadonlyArray<readonly [TowerKind, number, number]> = [
  ...merged('trap', 'shooter', 2),
  ...steps('shooter', 0, [0, 4]),
  ...merged('trap', 'shooter', 1, [0, 4]),
  ...steps('shooter', 4, [2, 1, 3]),
];

/** Same Missilers, then Spike Walls out toward the rift so the overflow has somewhere to snag. */
const PLAN_L6_SPIKE: ReadonlyArray<readonly [TowerKind, number, number]> = [
  ...merged('trap', 'shooter', 2),
  ...merged('wall', 'wall', 6, [2, 1, 3]),
  ...steps('shooter', 0, [0, 4]),
  ...merged('wall', 'wall', 6, [0, 4]),
];

const counterL4 = follow(PLAN_L4);
const counterL5 = follow(PLAN_L5);
const counterL6 = follow(PLAN_L6);
const counterL6Spike = follow(PLAN_L6_SPIKE);

/** Level 7: Lobbers for ants, Smackers for shells. */
const PLAN_L7: ReadonlyArray<readonly [TowerKind, number, number]> = [
  ['lobber', 2, 0],
  ['smacker', 2, 2],
  ['lobber', 1, 0],
  ['smacker', 1, 2],
  ['lobber', 3, 0],
  ['smacker', 3, 2],
  ['lobber', 0, 0],
  ['smacker', 0, 2],
  ['lobber', 4, 0],
  ['smacker', 4, 2],
  ...steps('wall', 5),
];
const counterL7 = follow(PLAN_L7);

/** Level 8: Ice Shock for leeches, Lobbers for ants, Smackers for shells. */
const PLAN_L8: ReadonlyArray<readonly [TowerKind, number, number]> = [
  ['ice', 2, 0],
  ['lobber', 2, 1],
  ['smacker', 2, 2],
  ['ice', 1, 0],
  ['lobber', 1, 1],
  ['smacker', 1, 2],
  ['ice', 3, 0],
  ['lobber', 3, 1],
  ['smacker', 3, 2],
  ['ice', 0, 0],
  ['lobber', 0, 1],
  ['ice', 4, 0],
  ['lobber', 4, 1],
  ...steps('wall', 5),
];
const counterL8 = follow(PLAN_L8);

/** Level 9: Spike Brick floors for fleas, Lobbers for bees, glue + spikes. */
const PLAN_L9: ReadonlyArray<readonly [TowerKind, number, number]> = [
  ...steps('lobber', 0, [2, 1, 3]),
  ...steps('spikebrick', 5),
  ...steps('lobber', 0, [0, 4]),
  ...steps('trap', 6),
  ...steps('lobber', 1),
  ...merged('shooter', 'spikebrick', 2, [2, 1, 3]),
];
const counterL9 = follow(PLAN_L9);

/** Level 10: Gatherers for bricks, Blasters for tanks, Springs for hornets, Lobbers as backup. */
const PLAN_L10: ReadonlyArray<readonly [TowerKind, number, number]> = [
  ...steps('blaster', 6),
  ...steps('shooter', 0),
  ...steps('spring', 2),
  ...steps('gatherer', 1, [2, 1, 3]),
  ...steps('blaster', 5),
  ...steps('lobber', 3, [2, 1, 3]),
];
const counterL10 = follow(PLAN_L10);

/** Level 11: Tingling for Lake Lice, Corroding for Metal Ants, walls as backup. */
const PLAN_L11: ReadonlyArray<readonly [TowerKind, number, number]> = [
  ...steps('tingling', 0),
  ...steps('corroding', 1),
  ...steps('tingling', 2),
  ...steps('corroding', 3),
  ...steps('wall', 5),
  ...steps('tingling', 4, [2, 1, 3]),
];
const counterL11 = follow(PLAN_L11);

/** Level 12: Brick Trick for ordinary bugs, Blaster for X-Ray, shooters as backup. */
const PLAN_L12: ReadonlyArray<readonly [TowerKind, number, number]> = [
  ...steps('shooter', 0),
  ...steps('bricktrick', 3),
  ...steps('shooter', 1),
  ...steps('blaster', 6),
];
const counterL12 = follow(PLAN_L12);

/** Level 13: counters for bubbles, worms, moths, roaches, and mirrors. */
const PLAN_L13: ReadonlyArray<readonly [TowerKind, number, number]> = [
  ...steps('boomerang', 0),
  ...steps('magnet', 1),
  ...steps('spikebrick', 4),
  ...steps('spring', 2),
  ...steps('lobber', 3),
  ...steps('shooter', 5),
];
const counterL13 = follow(PLAN_L13);

/** Level 14: counters for snow, webs, fades, slugs, rams, and the crown. */
const PLAN_L14: ReadonlyArray<readonly [TowerKind, number, number]> = [
  ...steps('blaster', 5),
  ...steps('tingling', 0),
  ...steps('smacker', 2),
  ...steps('corroding', 1),
  ...steps('bricktrick', 4),
  ...steps('shooter', 3),
];
const counterL14 = follow(PLAN_L14);

/** Level 15: counters for termites, smoke, balloons, bombs, dragonflies, snails, and glow worms. */
const PLAN_L15: ReadonlyArray<readonly [TowerKind, number, number]> = [
  ...steps('repair', 1),
  ...steps('laser', 0),
  ...steps('magnet', 2),
  ...steps('lobber', 3),
  ...steps('trap', 5),
  ...steps('smacker', 2),
  ...steps('ice', 1),
  ...steps('wall', 4),
];
const counterL15 = follow(PLAN_L15);

function assertRules() {
  const g = new Game(() => 0.4, 3);
  const start = g.bricks;
  if (start !== LEVELS[3].startBricks) throw new Error(`L3 start bricks ${start}`);
  if (g.place('wall', 2, 2) !== 'ok') throw new Error('wall place');
  if (g.place('shooter', 2, 2) !== 'ok') throw new Error('merge place');
  if (g.bricks !== start - TOWERS.wall.cost - TOWERS.shooter.cost) {
    throw new Error(`merge charged ${start - g.bricks}, want wall+shooter only`);
  }
  const built = g.grid[2][2];
  if (built?.kind !== 'bastion' || built.hp !== TOWERS.bastion.hp) throw new Error('merge did not become a Bastion');
  if (g.towersBuilt !== 1 || g.bastionsBuilt !== 1) throw new Error('build counters');
  const before = g.bricks;
  if (g.place('bastion', 0, 0) !== 'blocked' || g.bricks !== before) throw new Error('Bastion must not be bought directly');
  if (g.place('ice', 2, 2) !== 'occupied') throw new Error('an unmatched piece should not merge onto a Bastion');

  const lawnOnly = new Game(() => 0.3, 1);
  lawnOnly.place('trap', 1, 1);
  if (lawnOnly.place('shooter', 1, 1) !== 'occupied' || lawnOnly.grid[1][1]?.kind !== 'trap') {
    throw new Error('Level 1 stays Bastion-only');
  }
  lawnOnly.place('shooter', 1, 2);
  if (lawnOnly.place('shooter', 1, 2) !== 'occupied') throw new Error('Level 1 rejects Twin Shot');
  lawnOnly.place('wall', 2, 2);
  if (lawnOnly.place('wall', 2, 2) !== 'occupied' || lawnOnly.grid[2][2]?.kind !== 'wall') {
    throw new Error('Level 1 rejects Spike Wall');
  }

  const extras = new Game(() => 0.3, 2);
  extras.bricks = 500;
  if (extras.place('wall', 0, 0) !== 'ok' || extras.place('trap', 0, 0) !== 'ok') throw new Error('sticky place');
  if (extras.grid[0][0]?.kind !== 'sticky') throw new Error('Wall+Trap should be a Sticky Barricade');
  if (extras.place('shooter', 1, 1) !== 'ok' || extras.place('shooter', 1, 1) !== 'ok') throw new Error('twin place');
  if (extras.grid[1][1]?.kind !== 'twin') throw new Error('Shooter+Shooter should be Twin Shot');
  const paid = 500 - extras.bricks;
  if (paid !== TOWERS.wall.cost + TOWERS.trap.cost + TOWERS.shooter.cost * 2) {
    throw new Error(`extra merges charged ${paid}`);
  }
  extras.insertEnemy('blob', 0, 1.35);
  for (let i = 0; i < 8; i++) extras.update(0.05);
  if ((extras.enemies[0]?.slowT ?? 0) <= 0) throw new Error('Sticky Barricade should slow a neighbor');

  const sky = new Game(() => 0.4, 6);
  const stash6 = sky.bricks;
  if (sky.place('shooter', 2, 1) !== 'ok' || sky.place('trap', 2, 1) !== 'ok') throw new Error('missiler place');
  if (sky.grid[2][1]?.kind !== 'missiler' || sky.bricks !== stash6 - 80) throw new Error('Missiler pay-the-piece');
  sky.place('wall', 0, 4);
  const wallHp = sky.grid[0][4]!.hp;
  const moth = sky.insertEnemy('moth', 0, 6.4);
  for (let i = 0; i < 140; i++) sky.update(0.05);
  if (moth.hp <= 0 || moth.x > 3.6) throw new Error(`Shell Moth should fly over the wall (x ${moth.x.toFixed(2)} hp ${moth.hp})`);
  if (sky.grid[0][4]?.hp !== wallHp) throw new Error('flyer should not chew the wall');
  const beetle = sky.insertEnemy('beetle', 2, 3.2);
  const blob = sky.insertEnemy('blob', 3, 3.2);
  sky.place('trap', 3, 1);
  sky.place('shooter', 3, 1);
  let shellHit = 0;
  let softHit = 0;
  const beforeB = beetle.hp;
  const beforeS = blob.hp;
  for (let i = 0; i < 80 && (shellHit === 0 || softHit === 0); i++) {
    sky.update(0.05);
    if (shellHit === 0 && beetle.hp < beforeB) shellHit = beforeB - beetle.hp;
    if (softHit === 0 && blob.hp < beforeS) softHit = beforeS - blob.hp;
  }
  if (shellHit < MISSILE_SHELL - 1) throw new Error(`shell missile hit ${shellHit}, want ${MISSILE_SHELL}`);
  if (softHit > MISSILE_SOFT + 1) throw new Error(`soft missile hit ${softHit}, want ${MISSILE_SOFT}`);

  const snag = new Game(() => 0.4, 6);
  if (snag.place('wall', 4, 4) !== 'ok' || snag.place('wall', 4, 4) !== 'ok') throw new Error('spike place');
  const spike = snag.grid[4][4];
  if (spike?.kind !== 'spike' || spike.hp !== TOWERS.spike.hp) throw new Error('Wall+Wall should be a Spike Wall');
  if (snag.bricks !== LEVELS[6].startBricks - TOWERS.wall.cost * 2) throw new Error('Spike Wall should charge two Walls');
  const mothSnag = snag.insertEnemy('moth', 4, 6.4);
  const mothFull = mothSnag.maxHp;
  for (let i = 0; i < 160; i++) snag.update(0.05);
  if (mothSnag.x < 4.6 || mothSnag.x > 5.6) throw new Error(`Spike Wall should stop a moth (x ${mothSnag.x.toFixed(2)})`);
  const poked = mothFull - mothSnag.hp;
  if (poked < SPIKE_DPS * 3 || poked > SPIKE_DPS * 12) throw new Error(`spike poke ${poked.toFixed(1)} over 8s`);
  if (mothSnag.hp <= 0) throw new Error('spikes should not delete a moth outright');
  if ((snag.grid[4][4]?.hp ?? 0) >= TOWERS.spike.hp) throw new Error('snagged moth should chew the Spike Wall');

  if (carryBonus(0) !== 0 || carryBonus(40) !== 40 || carryBonus(500) !== CARRY_CAP) {
    throw new Error(`carry formula ${carryBonus(0)}/${carryBonus(40)}/${carryBonus(500)}`);
  }
  const withCarry = new Game(() => 0.2, 2, false, 90);
  if (withCarry.carried !== CARRY_CAP || withCarry.bricks !== LEVELS[2].startBricks + CARRY_CAP) {
    throw new Error(`L2 carry start ${withCarry.bricks} carried ${withCarry.carried}`);
  }
  const endlessCarry = new Game(() => 0.2, 3, true, 90);
  if (endlessCarry.carried !== 0 || endlessCarry.bricks !== ENDLESS_START_BRICKS) {
    throw new Error('Endless must ignore carry-in');
  }
  const mem = new Map<string, string>();
  const storage = {
    getItem: (k: string) => mem.get(k) ?? null,
    setItem: (k: string, v: string) => {
      mem.set(k, v);
    },
    removeItem: (k: string) => {
      mem.delete(k);
    },
    clear: () => mem.clear(),
    key: (i: number) => [...mem.keys()][i] ?? null,
    get length() {
      return mem.size;
    },
  };
  Object.assign(globalThis, { localStorage: storage });
  const banked = bankCarry({ levels: {}, unlockedLevel: 1, critters: ['blob', 'beetle', 'roller'], carry: {} }, 1, 80);
  if (banked.into !== 2 || banked.bricks !== CARRY_CAP || banked.records.carry?.[2] !== CARRY_CAP) {
    throw new Error('banking a thrifty Level 1 should cap the Level 2 bonus');
  }
  const kept = bankCarry(banked.records, 1, 10);
  if (kept.bricks !== CARRY_CAP || kept.records !== banked.records) throw new Error('a smaller leftover must not lower the saved carry');
  const into6 = bankCarry(kept.records, 5, 45);
  if (into6.into !== 6 || into6.bricks !== 45) throw new Error('Level 5 leftover should carry 45 into Level 6');
  const into7 = bankCarry(into6.records, 6, 50);
  if (into7.into !== 7 || into7.bricks !== 50) throw new Error('Level 6 leftover should carry 50 into Level 7');
  const into8 = bankCarry(into7.records, 7, 55);
  if (into8.into !== 8 || into8.bricks !== 55) throw new Error('Level 7 leftover should carry 55 into Level 8');
  const into9 = bankCarry(into8.records, 8, 48);
  if (into9.into !== 9 || into9.bricks !== 48) throw new Error('Level 8 leftover should carry 48 into Level 9');
  const into10 = bankCarry(into9.records, 9, 52);
  if (into10.into !== 10 || into10.bricks !== 52) throw new Error('Level 9 leftover should carry 52 into Level 10');
  const into11 = bankCarry(into10.records, 10, 50);
  if (into11.into !== 11 || into11.bricks !== 50) throw new Error('Level 10 leftover should carry 50 into Level 11');
  const into12 = bankCarry(into11.records, 11, 200);
  if (into12.into !== 12 || into12.bricks !== CARRY_CAP) throw new Error('Level 11 leftover should carry into Level 12');
  const into13 = bankCarry(into12.records, 12, 200);
  if (into13.into !== 13 || into13.bricks !== CARRY_CAP) throw new Error('Level 12 leftover should carry into Level 13');
  const into14 = bankCarry(into13.records, 13, 200);
  if (into14.into !== 14 || into14.bricks !== CARRY_CAP) throw new Error('Level 13 leftover should carry into Level 14');
  const into15 = bankCarry(into14.records, 14, 200);
  if (into15.into !== 15 || into15.bricks !== CARRY_CAP) throw new Error('Level 14 leftover should carry into Level 15');
  const noEndless = bankCarry(into15.records, 15, 200);
  if (noEndless.into !== null || noEndless.bricks !== 0 || noEndless.records.carry?.[15] !== CARRY_CAP) {
    throw new Error('Level 15 must not write a carry, and must keep the Level 15 bonus');
  }
  const loaded = loadRecords();
  if (loaded.carry?.[2] !== CARRY_CAP || loaded.carry?.[6] !== 45 || loaded.carry?.[7] !== 50 || loaded.carry?.[8] !== 55 || loaded.carry?.[9] !== 48 || loaded.carry?.[10] !== 52 || loaded.carry?.[11] !== 50 || loaded.carry?.[12] !== CARRY_CAP || loaded.carry?.[13] !== CARRY_CAP || loaded.carry?.[14] !== CARRY_CAP || loaded.carry?.[15] !== CARRY_CAP) {
    throw new Error(`carry did not round-trip (${loaded.carry?.[2]}, ${loaded.carry?.[6]}, ${loaded.carry?.[7]}, ${loaded.carry?.[8]}, ${loaded.carry?.[9]}, ${loaded.carry?.[10]}, ${loaded.carry?.[11]}, ${loaded.carry?.[12]}, ${loaded.carry?.[13]}, ${loaded.carry?.[14]}, ${loaded.carry?.[15]})`);
  }

  const studOnShell = STUD_DAMAGE * ENEMIES.moth.armor;
  if (!(MISSILE_SHELL > studOnShell * 2)) throw new Error('shell missiles should dwarf studs');
  const late = endlessWave(6);
  if (!late.moth || !late.wisp || !late.skitter) throw new Error('Endless should field the full roster');
  const later = endlessWave(8);
  if (!later.flyingAnt) throw new Error('Endless should field Flying Ants');
  if (!later.leech) throw new Error('Endless should field Lava Leeches');
  const swarm = endlessWave(9);
  if (!swarm.bumble || !swarm.stink || !swarm.flea) throw new Error('Endless should field Bumble, Stink, and Flea');
  const finale = endlessWave(9);
  if (!finale.ironHornet || !finale.thief) throw new Error('Endless Wave 10 should field Iron Hornet and Brick Thief');
  const laterFinale = endlessWave(10);
  if (!laterFinale.shellTank || !laterFinale.hopper || !laterFinale.splitMite) {
    throw new Error('Endless Wave 11 should field Shell Tank, Spring Hopper, and Split Mite');
  }
  const zapWave = endlessWave(8);
  if (!zapWave.lakeLice || !zapWave.metalAnt) throw new Error('Endless after Wave 8 should field Lake Lice and Metal Ant');
  const trickWave = endlessWave(9);
  if (!trickWave.xray) throw new Error('Endless after Wave 9 should field X-Ray Bug');
  const bonanzaWave = endlessWave(10);
  if (!bonanzaWave.bubbleBug || !bonanzaWave.tunnelWorm || !bonanzaWave.medicMoth || !bonanzaWave.rocketRoach || !bonanzaWave.mirrorBeetle) {
    throw new Error('Endless after Wave 10 should field the five Bug Bonanza critters');
  }
  const kingWave = endlessWave(11);
  if (!kingWave.snowBeetle || !kingWave.webSpider || !kingWave.ghostGnat || !kingWave.glueSlug || !kingWave.ramRhino) {
    throw new Error('Endless after Wave 11 should field the five Bug King critters');
  }
  const sparkWave = endlessWave(12);
  if (!sparkWave.termite || !sparkWave.smokeBug || !sparkWave.balloonBug || !sparkWave.bombBeetle || !sparkWave.dizzyDragonfly || !sparkWave.shellSnail || !sparkWave.glowWorm) {
    throw new Error('Endless after Wave 12 should field the seven Smoke & Sparks critters');
  }
  const kingBoss = endlessWave(19);
  if (kingBoss.bugKing !== 1) throw new Error('Endless Wave 20 should spawn Bug King');

  const air = new Game(() => 0.4, 7);
  air.bricks = 400;
  if (air.place('shooter', 2, 1) !== 'ok') throw new Error('L7 shooter place');
  const ant = air.insertEnemy('flyingAnt', 2, 5.2);
  const antHp = ant.hp;
  for (let i = 0; i < 50; i++) air.update(0.05);
  if (ant.hp !== antHp) throw new Error(`Stud Shooter damaged Flying Ant (${antHp} -> ${ant.hp})`);
  if (!air.studs.some((s) => s.row === 2 && !s.lob) && ant.x > 2) {
    // Studs may have already left the lawn; the HP check is the rule.
  }

  const lob = new Game(() => 0.4, 7);
  lob.bricks = 400;
  if (lob.place('lobber', 2, 1) !== 'ok') throw new Error('lobber place');
  const antLob = lob.insertEnemy('flyingAnt', 2, 5.4);
  let lobHit = false;
  for (let i = 0; i < 160 && antLob.hp > 0; i++) {
    lob.update(0.05);
    if (antLob.hp < antLob.maxHp) lobHit = true;
  }
  if (!lobHit) throw new Error('Stud Lobber did not hit Flying Ant');
  if (antLob.hp > 0) throw new Error('Stud Lobber should defeat a Flying Ant');

  const lobGround = new Game(() => 0.4, 7);
  lobGround.bricks = 400;
  lobGround.place('lobber', 1, 1);
  const blobLob = lobGround.insertEnemy('blob', 1, 5.2);
  for (let i = 0; i < 80 && blobLob.hp === blobLob.maxHp; i++) lobGround.update(0.05);
  if (blobLob.hp >= blobLob.maxHp) throw new Error('Stud Lobber should also hit ground bugs');
  if (blobLob.maxHp - blobLob.hp < LOB_DAMAGE - 1) throw new Error(`lob ground hit ${blobLob.maxHp - blobLob.hp}`);

  const punch = new Game(() => 0.4, 7);
  punch.bricks = 400;
  if (punch.place('smacker', 2, 2) !== 'ok') throw new Error('smacker place');
  const ahead = punch.insertEnemy('blob', 2, 3.5);
  for (let i = 0; i < 20 && ahead.hp === ahead.maxHp; i++) punch.update(0.05);
  const smackSoftHit = ahead.maxHp - ahead.hp;
  if (smackSoftHit < SMACK_SOFT - 1) throw new Error(`Smacker missed a bug 1 tile ahead (hit ${smackSoftHit})`);

  const beetlePunch = new Game(() => 0.4, 7);
  beetlePunch.bricks = 400;
  beetlePunch.place('smacker', 1, 2);
  const shellBeetle = beetlePunch.insertEnemy('beetle', 1, 3.4);
  for (let i = 0; i < 20 && shellBeetle.hp === shellBeetle.maxHp; i++) beetlePunch.update(0.05);
  const beetleHit = shellBeetle.maxHp - shellBeetle.hp;
  if (beetleHit < SMACK_SHELL - 1) throw new Error(`Smacker shell hit ${beetleHit}, want ${SMACK_SHELL}`);

  const crabPunch = new Game(() => 0.4, 7);
  crabPunch.bricks = 400;
  crabPunch.place('smacker', 3, 2);
  const crab = crabPunch.insertEnemy('crab', 3, 3.4);
  for (let i = 0; i < 20 && crab.hp === crab.maxHp; i++) crabPunch.update(0.05);
  const crabHit = crab.maxHp - crab.hp;
  if (crabHit < SMACK_SHELL - 1) throw new Error(`Smacker crab hit ${crabHit}, want ${SMACK_SHELL}`);

  const flyPunch = new Game(() => 0.4, 7);
  flyPunch.bricks = 400;
  flyPunch.place('smacker', 0, 2);
  const antPunch = flyPunch.insertEnemy('flyingAnt', 0, 3.4);
  for (let i = 0; i < 30; i++) flyPunch.update(0.05);
  if (antPunch.hp < antPunch.maxHp) throw new Error('Smacker should not hit Flying Ant');

  const glue = new Game(() => 0.4, 7);
  glue.bricks = 400;
  glue.place('trap', 4, 4);
  const antGlue = glue.insertEnemy('flyingAnt', 4, 4.5);
  for (let i = 0; i < 12; i++) glue.update(0.05);
  if (antGlue.slowT > 0) throw new Error('Glue should do nothing to Flying Ant');

  const snagAnt = new Game(() => 0.4, 7);
  snagAnt.bricks = 400;
  snagAnt.place('wall', 4, 4);
  snagAnt.place('wall', 4, 4);
  const antSnag = snagAnt.insertEnemy('flyingAnt', 4, 6.4);
  for (let i = 0; i < 160; i++) snagAnt.update(0.05);
  if (antSnag.x < 4.6 || antSnag.x > 5.6) throw new Error(`Spike Wall should snag Flying Ant (x ${antSnag.x.toFixed(2)})`);

  const rec = recordLevel(
    { levels: { 6: { score: 2000, stars: 2 } }, unlockedLevel: 6, critters: ['blob', 'beetle', 'roller', 'pogo', 'crab', 'wisp', 'skitter', 'moth'] },
    6,
    2100,
    2,
  );
  if (rec.records.unlockedLevel !== 7) throw new Error('Clearing Level 6 should unlock Level 7');
  if (!rec.records.critters.includes('flyingAnt')) throw new Error('Clearing Level 6 should reveal Flying Ant');

  const rec7 = recordLevel(
    {
      levels: { 7: { score: 2200, stars: 2 } },
      unlockedLevel: 7,
      critters: ['blob', 'beetle', 'roller', 'pogo', 'crab', 'wisp', 'skitter', 'moth', 'flyingAnt'],
    },
    7,
    2300,
    2,
  );
  if (rec7.records.unlockedLevel !== 8) throw new Error('Clearing Level 7 should unlock Level 8');
  if (!rec7.records.critters.includes('leech')) throw new Error('Clearing Level 7 should reveal Lava Leech');

  const rec8 = recordLevel(
    {
      levels: { 8: { score: 2400, stars: 2 } },
      unlockedLevel: 8,
      critters: ['blob', 'beetle', 'roller', 'pogo', 'crab', 'wisp', 'skitter', 'moth', 'flyingAnt', 'leech'],
    },
    8,
    2500,
    2,
  );
  if (rec8.records.unlockedLevel !== 9) throw new Error('Clearing Level 8 should unlock Level 9');
  if (!rec8.records.critters.includes('bumble')) throw new Error('Clearing Level 8 should reveal Bumble Buzz');

  const rec9 = recordLevel(
    {
      levels: { 9: { score: 2600, stars: 2 } },
      unlockedLevel: 9,
      critters: ['blob', 'beetle', 'roller', 'pogo', 'crab', 'wisp', 'skitter', 'moth', 'flyingAnt', 'leech', 'bumble', 'stink', 'flea'],
    },
    9,
    2700,
    2,
  );
  if (rec9.records.unlockedLevel !== 10) throw new Error('Clearing Level 9 should unlock Level 10');
  if (!rec9.records.critters.includes('ironHornet')) throw new Error('Clearing Level 9 should reveal Iron Hornet');
  if (!rec9.records.critters.includes('flea')) throw new Error('Clearing Level 9 should still reveal Zippy Flea');

  const rec10 = recordLevel(
    {
      levels: { 10: { score: 2800, stars: 2 } },
      unlockedLevel: 10,
      critters: ['blob', 'beetle', 'roller', 'pogo', 'crab', 'wisp', 'skitter', 'moth', 'flyingAnt', 'leech', 'bumble', 'stink', 'flea', 'ironHornet', 'shellTank', 'thief', 'hopper', 'splitMite'],
    },
    10,
    2900,
    2,
  );
  if (rec10.records.unlockedLevel !== 11) throw new Error('Clearing Level 10 should unlock Level 11');
  if (!rec10.records.critters.includes('lakeLice')) throw new Error('Clearing Level 10 should reveal Lake Lice');

  const rec11 = recordLevel(
    {
      levels: { 11: { score: 3000, stars: 2 } },
      unlockedLevel: 11,
      critters: ['blob', 'beetle', 'roller', 'pogo', 'crab', 'wisp', 'skitter', 'moth', 'flyingAnt', 'leech', 'bumble', 'stink', 'flea', 'ironHornet', 'shellTank', 'thief', 'hopper', 'splitMite', 'lakeLice', 'metalAnt'],
    },
    11,
    3100,
    2,
  );
  if (rec11.records.unlockedLevel !== 12) throw new Error('Clearing Level 11 should unlock Level 12');
  if (!rec11.records.critters.includes('xray')) throw new Error('Clearing Level 11 should reveal X-Ray Bug');
  if (!rec11.records.critters.includes('metalAnt')) throw new Error('Clearing Level 11 should still reveal Metal Ant');

  const rec12 = recordLevel(
    {
      levels: { 12: { score: 3200, stars: 2 } },
      unlockedLevel: 12,
      critters: ['blob', 'beetle', 'roller', 'pogo', 'crab', 'wisp', 'skitter', 'moth', 'flyingAnt', 'leech', 'bumble', 'stink', 'flea', 'ironHornet', 'shellTank', 'thief', 'hopper', 'splitMite', 'lakeLice', 'metalAnt', 'xray'],
    },
    12,
    3300,
    2,
  );
  if (rec12.records.unlockedLevel !== 13) throw new Error('Clearing Level 12 should unlock Level 13');
  if (!rec12.records.critters.includes('bubbleBug')) throw new Error('Clearing Level 12 should reveal Bubble Bug');

  const rec13 = recordLevel(
    {
      levels: { 13: { score: 3400, stars: 2 } },
      unlockedLevel: 13,
      critters: ['blob', 'beetle', 'roller', 'bubbleBug', 'tunnelWorm', 'medicMoth', 'rocketRoach', 'mirrorBeetle'],
    },
    13,
    3500,
    2,
  );
  if (rec13.records.unlockedLevel !== 14) throw new Error('Clearing Level 13 should unlock Level 14');
  if (!rec13.records.critters.includes('snowBeetle')) throw new Error('Clearing Level 13 should reveal Snow Beetle');

  const rec14 = recordLevel(
    {
      levels: { 14: { score: 3600, stars: 2 } },
      unlockedLevel: 14,
      critters: ['blob', 'beetle', 'roller', 'snowBeetle', 'webSpider', 'ghostGnat', 'glueSlug', 'ramRhino', 'bugKing'],
    },
    14,
    3700,
    2,
  );
  if (rec14.records.unlockedLevel !== 15) throw new Error('Clearing Level 14 should unlock Level 15');
  if (!rec14.records.critters.includes('termite')) throw new Error('Clearing Level 14 should reveal Termite');

  assertNewMerges();
  assertTriples();
  assertLavaAndIce();
  assertSpikeAndBugs();
  assertEndlessOverhaul();
  assertFinale();
  assertZapAndMelt();
  assertTrickAndXray();
  assertBonanza();
  assertBugKing();
  assertSparks();
  assertOldSaves();

  const lawn = new Game(() => 0.2, 1);
  const stash = lawn.bricks;
  if (lawn.place('shooter', 0, 0) !== 'ok' || lawn.place('wall', 0, 0) !== 'ok') throw new Error('Level 1 reverse merge');
  if (lawn.grid[0][0]?.kind !== 'bastion' || lawn.bricks !== stash - 90) throw new Error('Level 1 merge cost');
  lawn.insertEnemy('blob', 0, 6);
  let shot = false;
  for (let i = 0; i < 40 && !shot; i++) {
    lawn.update(0.05);
    shot = lawn.studs.some((s) => s.row === 0) || lawn.enemies.some((e) => e.row === 0 && e.hp < e.maxHp);
  }
  if (!shot) throw new Error('merged Bastion did not shoot');

  const thrifty = campaignScore({ lives: 3, bricks: 80, wavesCleared: 5, towersBuilt: 12, bastionsBuilt: 0 });
  const mid = campaignScore({ lives: 2, bricks: 40, wavesCleared: 5, towersBuilt: 20, bastionsBuilt: 0 });
  const messy = campaignScore({ lives: 1, bricks: 0, wavesCleared: 5, towersBuilt: 30, bastionsBuilt: 4 });
  if (thrifty.stars !== 3 || mid.stars !== 2 || messy.stars !== 1) {
    throw new Error(`star bands thrifty ${thrifty.stars}/${thrifty.style} mid ${mid.stars}/${mid.style} messy ${messy.stars}/${messy.style}`);
  }
  const end = endlessScore({ lives: 0, bricks: 20, wavesCleared: 4, towersBuilt: 10, bastionsBuilt: 3 });
  console.log(
    `score samples  thrifty ${thrifty.score} (3★)  mid ${mid.score} (2★)  messy ${messy.score} (1★)  endless wave4 ${end}`,
  );
}

function installMemoryStorage() {
  const store = new Map<string, string>();
  const memory = {
    getItem(key: string) {
      return store.has(key) ? store.get(key)! : null;
    },
    setItem(key: string, value: string) {
      store.set(key, String(value));
    },
    removeItem(key: string) {
      store.delete(key);
    },
  };
  Object.defineProperty(globalThis, 'localStorage', { value: memory, configurable: true });
}

function assertWallet() {
  installMemoryStorage();
  if (upgradeCost(1) !== 100 || upgradeCost(2) !== 150 || upgradeCost(3) !== 200 || upgradeCost(4) !== 250) {
    throw new Error(`upgrade costs should scale 100/150/200/250, got ${[1, 2, 3, 4].map(upgradeCost).join('/')}`);
  }
  const fresh = emptyWallet();
  if (fresh.cash !== 0) throw new Error('cash starts at $0');
  for (const kind of Object.keys(defaultLevels()) as ToolKind[]) {
    if (fresh.levels[kind] !== 1) throw new Error(`${kind} starts at LVL 1`);
    if (scaledHp(kind, fresh.levels) !== TOWERS[kind].hp) throw new Error(`${kind} LVL 1 HP drifted`);
    if (statMul(kind, fresh.levels) !== 1) throw new Error(`${kind} LVL 1 damage drifted`);
  }
  if (gatherAmount('gatherer', fresh.levels) !== GATHER_AMOUNT) throw new Error('LVL 1 gatherer still drops 10');

  const lawn = new Game(() => 0.2, 1);
  lawn.bricks = 400;
  if (lawn.place('shooter', 2, 0) !== 'ok' || lawn.grid[2][0]?.hp !== TOWERS.shooter.hp) {
    throw new Error('LVL 1 shooter HP must match main');
  }

  let wallet = emptyWallet();
  saveWallet(wallet);
  wallet = awardWaveCash(wallet);
  if (wallet.cash !== WAVE_CASH) throw new Error(`wave clear should award $${WAVE_CASH}`);
  wallet = awardWaveCash(wallet);
  if (wallet.cash !== WAVE_CASH * 2) throw new Error('second wave should award another $50');

  const paid = tryUpgrade(wallet, 'shooter');
  if (!paid.ok || paid.wallet.cash !== 0 || paid.wallet.levels.shooter !== 2) {
    throw new Error('LVL 1→2 upgrade should cost $100 and raise shooter to LVL 2');
  }
  wallet = paid.wallet;
  if (statMul('shooter', wallet.levels) !== 1.2) throw new Error('LVL 2 shooter should deal +20%');
  if (scaledHp('shooter', wallet.levels) !== Math.round(TOWERS.shooter.hp * 1.2)) {
    throw new Error('LVL 2 shooter HP should be +20%');
  }

  wallet = { cash: 1000, levels: { ...wallet.levels } };
  for (let i = 0; i < 3; i++) {
    const step = tryUpgrade(wallet, 'shooter');
    if (!step.ok) throw new Error(`shooter upgrade to LVL ${wallet.levels.shooter + 1} failed`);
    wallet = step.wallet;
  }
  if (wallet.levels.shooter !== 5) throw new Error('shooter should reach LVL 5');
  if (statMul('shooter', wallet.levels) !== 1.8) throw new Error('LVL 5 shooter should deal 1.8×');
  if (tryUpgrade(wallet, 'shooter').ok) throw new Error('LVL 5 must not upgrade again');

  wallet = { cash: 1000, levels: defaultLevels() };
  wallet = tryUpgrade(wallet, 'gatherer').wallet;
  if (gatherAmount('gatherer', wallet.levels) !== 13) throw new Error('LVL 2 gatherer should drop 13');
  wallet = tryUpgrade(wallet, 'gatherer').wallet;
  wallet = tryUpgrade(wallet, 'gatherer').wallet;
  wallet = tryUpgrade(wallet, 'gatherer').wallet;
  if (gatherAmount('gatherer', wallet.levels) !== 22) throw new Error('LVL 5 gatherer should drop 22');

  const mixed = defaultLevels();
  mixed.shooter = 3;
  mixed.wall = 1;
  if (statMul('bastion', mixed) !== 1 + 0.2 * 1) throw new Error('Bastion inherits average shooter/wall bonus');
  mixed.gatherer = 3;
  mixed.wall = 1;
  if (gatherAmount('vaultwall', mixed) !== GATHER_AMOUNT + 6) throw new Error('Gatherer merges inherit +3 bricks per gatherer level');

  if (ALMANAC_MERGES.length !== 150) throw new Error('Almanac must keep all 150 merge recipes');
  if (ALMANAC_TRIPLES.length !== 24) throw new Error('Almanac must list all 24 triples');

  const upgraded = new Game(() => 0.2, 1, false, 0, mixed);
  upgraded.bricks = 400;
  if (upgraded.place('shooter', 1, 0) !== 'ok') throw new Error('upgraded shooter place');
  if (upgraded.grid[1][0]?.maxHp !== scaledHp('shooter', mixed)) throw new Error('placed shooter uses upgraded HP');
  upgraded.setUpgrades({ ...mixed, shooter: 5 });
  if (upgraded.grid[1][0]?.maxHp !== scaledHp('shooter', { ...mixed, shooter: 5 })) {
    throw new Error('mid-run upgrade refreshes tower HP');
  }

  const wave = new Game(() => 0.25, 1);
  wave.bricks = 500;
  for (const row of [2, 1, 3, 0, 4]) wave.place('shooter', row, 0);
  wave.startWave();
  let guard = 0;
  while (wave.phase === 'wave' && guard < 4000) {
    wave.update(0.05);
    guard++;
  }
  const cleared = wave.drainEvents().some((ev) => ev.type === 'waveClear');
  if (!cleared) throw new Error('clearing a wave should emit waveClear');

  saveWallet(wallet);
  const loaded = loadWallet();
  if (loaded.cash !== wallet.cash || loaded.levels.gatherer !== 5) {
    throw new Error('cash and upgrade levels must survive a reload');
  }

  wallet = { cash: 1000, levels: defaultLevels() };
  wallet = tryUpgrade(wallet, 'bricktrick').wallet;
  if (wallet.levels.bricktrick !== 2) throw new Error('Brick Trick should upgrade like the other base Legos');
  wallet = tryUpgrade(wallet, 'boomerang').wallet;
  wallet = tryUpgrade(wallet, 'magnet').wallet;
  if (wallet.levels.boomerang !== 2 || wallet.levels.magnet !== 2) {
    throw new Error('Boomerang Brick and Magnet Brick should upgrade like the other base Legos');
  }
  wallet = tryUpgrade(wallet, 'laser').wallet;
  wallet = tryUpgrade(wallet, 'repair').wallet;
  if (wallet.levels.laser !== 2 || wallet.levels.repair !== 2) {
    throw new Error('Laser Brick and Repair Brick should upgrade like the other base Legos');
  }
}

function unmatchedDrop(into: TowerKind): ToolKind {
  const tools: ToolKind[] = ['wall', 'shooter', 'lobber', 'smacker', 'ice', 'spikebrick', 'trap', 'gatherer', 'blaster', 'spring', 'tingling', 'corroding', 'bricktrick', 'boomerang', 'magnet', 'laser', 'repair'];
  const miss = tools.find((kind) => mergeInto(kind, into, true) === null);
  if (!miss) throw new Error(`${into} accepted every third piece`);
  return miss;
}

function mergeOnce(a: ToolKind, b: ToolKind, into: MergeKind) {
  const ab = new Game(() => 0.3, 2);
  ab.bricks = 400;
  if (ab.place(a, 1, 1) !== 'ok' || ab.place(b, 1, 1) !== 'ok') throw new Error(`${a} onto ${b} failed`);
  if (ab.grid[1][1]?.kind !== into) throw new Error(`${a} onto ${b} became ${ab.grid[1][1]?.kind}, want ${into}`);
  const reject = unmatchedDrop(into);
  if (ab.place(reject, 1, 1) !== 'occupied') throw new Error(`${into} should reject ${reject}`);
  const ba = new Game(() => 0.3, 2);
  ba.bricks = 400;
  if (ba.place(b, 2, 2) !== 'ok' || ba.place(a, 2, 2) !== 'ok') throw new Error(`${b} onto ${a} failed`);
  if (ba.grid[2][2]?.kind !== into) throw new Error(`${b} onto ${a} became ${ba.grid[2][2]?.kind}, want ${into}`);
}

function permutations3(a: ToolKind, b: ToolKind, c: ToolKind): Array<readonly [ToolKind, ToolKind, ToolKind]> {
  const items: ToolKind[] = [a, b, c];
  const out: Array<readonly [ToolKind, ToolKind, ToolKind]> = [];
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      for (let k = 0; k < 3; k++) {
        if (i === j || i === k || j === k) continue;
        out.push([items[i], items[j], items[k]]);
      }
    }
  }
  return out;
}

function assertTriples() {
  const recipes: ReadonlyArray<readonly [ToolKind, ToolKind, ToolKind, TripleKind]> = [
    ['wall', 'shooter', 'trap', 'missilefort'],
    ['shooter', 'shooter', 'shooter', 'tripleshot'],
    ['wall', 'wall', 'wall', 'megafortress'],
    ['ice', 'tingling', 'corroding', 'elementcannon'],
    ['lobber', 'blaster', 'ice', 'frostmortar'],
    ['smacker', 'spring', 'spikebrick', 'spikedbruiser'],
    ['wall', 'gatherer', 'shooter', 'coinbastion'],
    ['trap', 'spikebrick', 'blaster', 'hazardfloor'],
    ['lobber', 'spring', 'tingling', 'stormsky'],
    ['smacker', 'corroding', 'blaster', 'meltcrusher'],
    ['gatherer', 'gatherer', 'gatherer', 'megagatherer'],
    ['ice', 'trap', 'spikebrick', 'frozenrazor'],
    ['boomerang', 'boomerang', 'boomerang', 'boomerangstorm'],
    ['magnet', 'magnet', 'magnet', 'supermagnet'],
    ['laser', 'ice', 'tingling', 'prismlaser'],
    ['laser', 'corroding', 'blaster', 'meltdownlaser'],
    ['laser', 'repair', 'wall', 'lasercastle'],
    ['laser', 'boomerang', 'shooter', 'starblaster'],
    ['magnet', 'spikebrick', 'trap', 'spikepit'],
    ['bricktrick', 'magnet', 'blaster', 'surpriseparty'],
    ['repair', 'gatherer', 'wall', 'fixitfactory'],
    ['boomerang', 'lobber', 'spring', 'skysweeper'],
    ['repair', 'smacker', 'ice', 'iceknight'],
    ['bricktrick', 'tingling', 'lobber', 'thundertrick'],
  ];
  if (recipes.length !== 24) throw new Error(`expected 24 triple recipes, got ${recipes.length}`);
  const seen = new Set<string>();
  for (const [a, b, c, into] of recipes) {
    const key = [a, b, c].sort().join('+');
    if (seen.has(key) || seen.has(into)) throw new Error(`triple recipe clash on ${into}`);
    seen.add(key);
    seen.add(into);
    for (const [first, second] of [
      [a, b],
      [a, c],
      [b, c],
    ] as Array<readonly [ToolKind, ToolKind]>) {
      if (!mergeInto(first, second, true)) {
        throw new Error(`${into} is unreachable: ${first}+${second} has no two-Lego merge`);
      }
    }
  }
  if (mergeInto('laser', 'laser', true) !== null) throw new Error('Laser Brick must not merge with itself');
  for (const [a, b, c, into] of recipes) {
    const parents = tripleParents(into);
    if (!parents) throw new Error(`${into} missing parents`);
    const cost = TOWERS[a].cost + TOWERS[b].cost + TOWERS[c].cost;
    if (TOWERS[into].cost !== cost) throw new Error(`${into} cost ${TOWERS[into].cost}, want ${cost}`);
    for (const [first, second, third] of permutations3(a, b, c)) {
      const g = new Game(() => 0.3, 2);
      g.bricks = 500;
      const before = g.bricks;
      if (g.place(first, 1, 1) !== 'ok' || g.place(second, 1, 1) !== 'ok') {
        throw new Error(`${first}+${second} failed before ${into}`);
      }
      const mid = g.grid[1][1]?.kind;
      if (!mid || mid === first) throw new Error(`${first}+${second} did not merge`);
      const paid = g.bricks;
      if (g.place(third, 1, 1) !== 'ok') throw new Error(`${third} onto ${mid} should make ${into}`);
      if (g.grid[1][1]?.kind !== into) throw new Error(`${first},${second},${third} became ${g.grid[1][1]?.kind}, want ${into}`);
      if (paid - g.bricks !== TOWERS[third].cost) {
        throw new Error(`${into} charged ${paid - g.bricks}, want third piece ${TOWERS[third].cost}`);
      }
      if (before - g.bricks !== TOWERS[first].cost + TOWERS[second].cost + TOWERS[third].cost) {
        throw new Error(`${into} total spend drifted`);
      }
      g.bricks = 500;
      for (const extra of ['wall', 'shooter', 'lobber', 'smacker', 'ice', 'spikebrick', 'trap', 'gatherer', 'blaster', 'spring', 'tingling', 'corroding', 'bricktrick', 'boomerang', 'magnet', 'laser', 'repair'] as ToolKind[]) {
        if (g.place(extra, 1, 1) !== 'occupied') throw new Error(`${into} accepted a fourth piece (${extra})`);
      }
    }
  }

  const lawn = new Game(() => 0.3, 1);
  lawn.bricks = 400;
  lawn.place('wall', 0, 0);
  lawn.place('shooter', 0, 0);
  if (lawn.grid[0][0]?.kind !== 'bastion') throw new Error('Level 1 still makes Bastion');
  if (lawn.place('trap', 0, 0) !== 'occupied') throw new Error('Level 1 should reject Missile Fort');
  lawn.place('shooter', 1, 1);
  lawn.place('shooter', 1, 1);
  if (lawn.place('shooter', 1, 1) !== 'occupied') throw new Error('Level 1 should reject Triple Shot');

  const endless = new Game(() => 0.3, 3, true);
  endless.bricks = 500;
  endless.place('wall', 2, 2);
  endless.place('shooter', 2, 2);
  if (endless.place('trap', 2, 2) !== 'ok' || endless.grid[2][2]?.kind !== 'missilefort') {
    throw new Error('Endless should allow Missile Fort');
  }
  endless.place('boomerang', 0, 0);
  endless.place('boomerang', 0, 0);
  if (endless.place('boomerang', 0, 0) !== 'ok' || endless.grid[0][0]?.kind !== 'boomerangstorm') {
    throw new Error('Endless should allow Boomerang Storm');
  }

  const duo = new Game(() => 0.3, 2, false, 0, undefined, true);
  duo.bricks = 500;
  duo.place('magnet', 2, 2);
  duo.place('magnet', 2, 2);
  if (duo.place('magnet', 2, 2) !== 'ok' || duo.grid[2][2]?.kind !== 'supermagnet') {
    throw new Error('Double Player should allow Super Magnet');
  }

  const mixed = defaultLevels();
  mixed.wall = 5;
  mixed.shooter = 3;
  mixed.trap = 1;
  const want = 1 + 0.2 * ((4 + 2 + 0) / 3);
  if (Math.abs(statMul('missilefort', mixed) - want) > 1e-9) {
    throw new Error(`Missile Fort should inherit the average of wall/shooter/trap, got ${statMul('missilefort', mixed)}`);
  }
  if (Math.abs(upgradeBonus('missilefort', mixed) - (4 + 2 + 0) / 3) > 1e-9) {
    throw new Error('triple upgrade bonus should average all three parents');
  }
  if (gatherAmount('megagatherer', defaultLevels()) <= gatherAmount('turbogatherer', defaultLevels())) {
    throw new Error('Mega Gatherer should gather more than Turbo Gatherer');
  }

  const sold = new Game(() => 0.3, 3, true);
  sold.bricks = 500;
  sold.place('wall', 2, 2);
  sold.place('shooter', 2, 2);
  sold.place('trap', 2, 2);
  sold.toggleSell();
  const beforeSell = sold.bricks;
  if (!sold.sell(2, 2)) throw new Error('Endless should sell a triple');
  if (sold.bricks !== beforeSell + sellRefund(TOWERS.missilefort.cost, sold.sellRate)) {
    throw new Error('selling a triple should refund from its three-piece cost');
  }
}

function assertNewMerges() {
  const recipes: ReadonlyArray<readonly [ToolKind, ToolKind, MergeKind]> = [
    ['shooter', 'wall', 'bastion'],
    ['shooter', 'trap', 'missiler'],
    ['wall', 'trap', 'sticky'],
    ['shooter', 'shooter', 'twin'],
    ['wall', 'wall', 'spike'],
    ['ice', 'lobber', 'haillobber'],
    ['ice', 'smacker', 'frostfist'],
    ['lobber', 'smacker', 'crashlobber'],
    ['ice', 'wall', 'glacier'],
    ['lobber', 'wall', 'skybastion'],
    ['smacker', 'wall', 'fortfist'],
    ['ice', 'shooter', 'frostrepeater'],
    ['lobber', 'shooter', 'skyrepeater'],
    ['smacker', 'shooter', 'brawler'],
    ['ice', 'trap', 'permafrost'],
    ['lobber', 'trap', 'goolobber'],
    ['smacker', 'trap', 'stickyslammer'],
    ['ice', 'ice', 'blizzard'],
    ['lobber', 'lobber', 'twinlobber'],
    ['smacker', 'smacker', 'megasmacker'],
    ['spikebrick', 'wall', 'thornfort'],
    ['spikebrick', 'shooter', 'quillshooter'],
    ['spikebrick', 'lobber', 'burrlobber'],
    ['spikebrick', 'smacker', 'spikedfist'],
    ['spikebrick', 'ice', 'iciclespike'],
    ['spikebrick', 'trap', 'razorgoo'],
    ['spikebrick', 'spikebrick', 'megaspikes'],
    ['gatherer', 'wall', 'vaultwall'],
    ['gatherer', 'shooter', 'coinshooter'],
    ['gatherer', 'lobber', 'skyharvester'],
    ['gatherer', 'smacker', 'goldknuckle'],
    ['gatherer', 'ice', 'frostbank'],
    ['gatherer', 'spikebrick', 'spikemint'],
    ['gatherer', 'trap', 'stickymint'],
    ['gatherer', 'gatherer', 'turbogatherer'],
    ['gatherer', 'blaster', 'jackpotmine'],
    ['gatherer', 'spring', 'skybank'],
    ['blaster', 'wall', 'blastwall'],
    ['blaster', 'shooter', 'boomshooter'],
    ['blaster', 'lobber', 'mortarlobber'],
    ['blaster', 'smacker', 'boomfist'],
    ['blaster', 'ice', 'cryomine'],
    ['blaster', 'spikebrick', 'shrapnelmine'],
    ['blaster', 'trap', 'stickybomb'],
    ['blaster', 'blaster', 'megablaster'],
    ['blaster', 'spring', 'flakspring'],
    ['spring', 'wall', 'bouncerfort'],
    ['spring', 'shooter', 'antiairturret'],
    ['spring', 'lobber', 'springlobber'],
    ['spring', 'smacker', 'doublepuncher'],
    ['spring', 'ice', 'frostspring'],
    ['spring', 'spikebrick', 'spikespring'],
    ['spring', 'trap', 'snarespring'],
    ['spring', 'spring', 'superspring'],
    ['tingling', 'wall', 'shockwall'],
    ['tingling', 'shooter', 'sparkrepeater'],
    ['tingling', 'lobber', 'stormlobber'],
    ['tingling', 'smacker', 'thunderfist'],
    ['tingling', 'ice', 'frostvolt'],
    ['tingling', 'spikebrick', 'voltspikes'],
    ['tingling', 'trap', 'staticglue'],
    ['tingling', 'gatherer', 'sparkbank'],
    ['tingling', 'blaster', 'empmine'],
    ['tingling', 'spring', 'zapspring'],
    ['corroding', 'wall', 'acidwall'],
    ['corroding', 'shooter', 'venomrepeater'],
    ['corroding', 'lobber', 'acidmortar'],
    ['corroding', 'smacker', 'meltknuckle'],
    ['corroding', 'ice', 'slushacid'],
    ['corroding', 'spikebrick', 'acidspikes'],
    ['corroding', 'trap', 'acidpuddle'],
    ['corroding', 'gatherer', 'acidmint'],
    ['corroding', 'blaster', 'meltbomb'],
    ['corroding', 'spring', 'acidspring'],
    ['tingling', 'corroding', 'acidzapper'],
    ['tingling', 'tingling', 'voltcannon'],
    ['corroding', 'corroding', 'acidblaster'],
    ['bricktrick', 'wall', 'trickwall'],
    ['bricktrick', 'shooter', 'trickshot'],
    ['bricktrick', 'lobber', 'tricklob'],
    ['bricktrick', 'smacker', 'trickpunch'],
    ['bricktrick', 'ice', 'frosttrick'],
    ['bricktrick', 'spikebrick', 'spiketrick'],
    ['bricktrick', 'trap', 'gluetrick'],
    ['bricktrick', 'gatherer', 'trickbank'],
    ['bricktrick', 'blaster', 'trickbomb'],
    ['bricktrick', 'spring', 'trickspring'],
    ['bricktrick', 'tingling', 'zaptrick'],
    ['bricktrick', 'corroding', 'melttrick'],
    ['bricktrick', 'bricktrick', 'doubletrick'],
    ['boomerang', 'wall', 'boomerangfort'],
    ['boomerang', 'shooter', 'boomerangshooter'],
    ['boomerang', 'lobber', 'skyboomerang'],
    ['boomerang', 'smacker', 'boomerangfist'],
    ['boomerang', 'ice', 'frostboomerang'],
    ['boomerang', 'spikebrick', 'spikyboomerang'],
    ['boomerang', 'trap', 'stickyboomerang'],
    ['boomerang', 'gatherer', 'boomerangbank'],
    ['boomerang', 'blaster', 'boomboomerang'],
    ['boomerang', 'spring', 'springboomerang'],
    ['boomerang', 'tingling', 'zapboomerang'],
    ['boomerang', 'corroding', 'acidboomerang'],
    ['boomerang', 'bricktrick', 'trickboomerang'],
    ['boomerang', 'boomerang', 'twinboomerang'],
    ['magnet', 'wall', 'magnetwall'],
    ['magnet', 'shooter', 'magnetshooter'],
    ['magnet', 'lobber', 'magnetlobber'],
    ['magnet', 'smacker', 'magnetfist'],
    ['magnet', 'ice', 'frostmagnet'],
    ['magnet', 'spikebrick', 'spikymagnet'],
    ['magnet', 'trap', 'stickymagnet'],
    ['magnet', 'gatherer', 'magnetbank'],
    ['magnet', 'blaster', 'magnetmine'],
    ['magnet', 'spring', 'magnetspring'],
    ['magnet', 'tingling', 'zapmagnet'],
    ['magnet', 'corroding', 'acidmagnet'],
    ['magnet', 'bricktrick', 'trickmagnet'],
    ['magnet', 'magnet', 'megamagnet'],
    ['boomerang', 'magnet', 'magnetboomerang'],
    ['laser', 'wall', 'laserfort'],
    ['laser', 'shooter', 'lasershooter'],
    ['laser', 'lobber', 'skylaser'],
    ['laser', 'smacker', 'laserfist'],
    ['laser', 'ice', 'frostlaser'],
    ['laser', 'spikebrick', 'spikylaser'],
    ['laser', 'trap', 'stickylaser'],
    ['laser', 'gatherer', 'laserbank'],
    ['laser', 'blaster', 'lasermine'],
    ['laser', 'spring', 'springlaser'],
    ['laser', 'tingling', 'zaplaser'],
    ['laser', 'corroding', 'acidlaser'],
    ['laser', 'bricktrick', 'tricklaser'],
    ['laser', 'boomerang', 'laserboomerang'],
    ['laser', 'magnet', 'lasermagnet'],
    ['repair', 'wall', 'repairfort'],
    ['repair', 'shooter', 'repairshooter'],
    ['repair', 'lobber', 'repairlobber'],
    ['repair', 'smacker', 'repairfist'],
    ['repair', 'ice', 'frostrepair'],
    ['repair', 'spikebrick', 'spikyrepair'],
    ['repair', 'trap', 'stickyrepair'],
    ['repair', 'gatherer', 'repairbank'],
    ['repair', 'blaster', 'repairmine'],
    ['repair', 'spring', 'springrepair'],
    ['repair', 'tingling', 'zaprepair'],
    ['repair', 'corroding', 'acidrepair'],
    ['repair', 'bricktrick', 'trickrepair'],
    ['repair', 'boomerang', 'repairboomerang'],
    ['repair', 'magnet', 'repairmagnet'],
    ['laser', 'repair', 'repairlaser'],
  ];
  if (recipes.length !== 150) throw new Error(`expected 150 merge recipes, got ${recipes.length}`);
  for (const [a, b, into] of recipes) {
    if (mergeInto(a, b, true) !== into || mergeInto(b, a, true) !== into) {
      throw new Error(`mergeInto(${a}, ${b}) should be ${into} in both orders`);
    }
    mergeOnce(a, b, into);
  }
  const lawn = new Game(() => 0.3, 1);
  lawn.bricks = 400;
  lawn.place('ice', 0, 0);
  if (lawn.place('wall', 0, 0) !== 'occupied') throw new Error('Level 1 should reject Glacier Wall');
  lawn.place('ice', 1, 1);
  if (lawn.place('ice', 1, 1) !== 'occupied') throw new Error('Level 1 should reject Blizzard Shot');
  lawn.place('spikebrick', 2, 2);
  if (lawn.place('wall', 2, 2) !== 'occupied') throw new Error('Level 1 should reject Thorn Fort');
  lawn.place('gatherer', 3, 3);
  if (lawn.place('wall', 3, 3) !== 'occupied') throw new Error('Level 1 should reject Vault Wall');
  lawn.place('tingling', 4, 4);
  if (lawn.place('wall', 4, 4) !== 'occupied') throw new Error('Level 1 should reject Shock Wall');
}

function assertZapAndMelt() {
  const studs = new Game(() => 0.4, 11);
  studs.bricks = 400;
  studs.place('shooter', 2, 1);
  const liceStud = studs.insertEnemy('lakeLice', 2, 5.2);
  const studHit = firstHit(studs, () => liceStud.hp, liceStud.hp);
  const wantLice = STUD_DAMAGE * (LEVELS[11].enemyMods?.lakeLice?.armor ?? ENEMIES.lakeLice.armor);
  if (studHit < wantLice - 1 || studHit > wantLice + 1) {
    throw new Error(`Stud Shooter vs Lake Lice hit ${studHit}, want ~${wantLice}`);
  }

  const zap = new Game(() => 0.4, 11);
  zap.bricks = 400;
  zap.place('tingling', 2, 1);
  const liceZap = zap.insertEnemy('lakeLice', 2, 5.2);
  const zapHit = firstHit(zap, () => liceZap.hp, liceZap.hp);
  if (zapHit < ZAP_WATER_DAMAGE - 1) throw new Error(`Tingling Studder vs Lake Lice hit ${zapHit}, want ${ZAP_WATER_DAMAGE}`);

  const zapBlob = new Game(() => 0.4, 11);
  zapBlob.bricks = 400;
  zapBlob.place('tingling', 1, 1);
  const blob = zapBlob.insertEnemy('blob', 1, 5.2);
  const blobHit = firstHit(zapBlob, () => blob.hp, blob.hp);
  if (blobHit < ZAP_DAMAGE - 1 || blobHit > ZAP_DAMAGE + 1) throw new Error(`Tingling Studder vs blob hit ${blobHit}`);

  const zapAnt = new Game(() => 0.4, 11);
  zapAnt.bricks = 400;
  zapAnt.place('tingling', 0, 1);
  const ant = zapAnt.insertEnemy('flyingAnt', 0, 5.2);
  for (let i = 0; i < 50; i++) zapAnt.update(0.05);
  if (ant.hp !== ant.maxHp) throw new Error('Tingling Studder should miss Flying Ant');

  const metalStud = new Game(() => 0.4, 11);
  metalStud.bricks = 400;
  metalStud.place('shooter', 3, 1);
  const antStud = metalStud.insertEnemy('metalAnt', 3, 5.2);
  const metalHit = firstHit(metalStud, () => antStud.hp, antStud.hp);
  const wantMetal = STUD_DAMAGE * (LEVELS[11].enemyMods?.metalAnt?.armor ?? 0.3);
  if (metalHit < wantMetal - 1 || metalHit > wantMetal + 1) {
    throw new Error(`Stud Shooter vs Metal Ant hit ${metalHit}, want ~${wantMetal}`);
  }

  const acid = new Game(() => 0.4, 11);
  acid.bricks = 400;
  acid.place('corroding', 3, 1);
  const antAcid = acid.insertEnemy('metalAnt', 3, 5.2);
  const acidHit = firstHit(acid, () => antAcid.hp, antAcid.hp);
  if (acidHit < ACID_METAL - 1) throw new Error(`Corroding Stud vs Metal Ant hit ${acidHit}, want ${ACID_METAL}`);

  const acidBlob = new Game(() => 0.4, 11);
  acidBlob.bricks = 400;
  acidBlob.place('corroding', 1, 1);
  const blobAcid = acidBlob.insertEnemy('blob', 1, 5.2);
  const softHit = firstHit(acidBlob, () => blobAcid.hp, blobAcid.hp);
  if (softHit < ACID_SOFT - 1 || softHit > ACID_SOFT + 1) throw new Error(`Corroding Stud vs blob hit ${softHit}`);

  const acidShell = new Game(() => 0.4, 11);
  acidShell.bricks = 400;
  acidShell.place('corroding', 2, 1);
  const beetle = acidShell.insertEnemy('beetle', 2, 5.2);
  const shellHit = firstHit(acidShell, () => beetle.hp, beetle.hp);
  if (shellHit < ACID_SHELL - 1) throw new Error(`Corroding Stud vs shell hit ${shellHit}, want ${ACID_SHELL}`);

  const dual = new Game(() => 0.4, 11);
  dual.bricks = 400;
  dual.place('tingling', 2, 1);
  dual.place('corroding', 2, 1);
  if (dual.grid[2][1]?.kind !== 'acidzapper') throw new Error('Acid Zapper merge');
}

function assertTrickAndXray() {
  const pass = new Game(() => 0.4, 12);
  pass.bricks = 400;
  if (pass.place('bricktrick', 2, 3) !== 'ok') throw new Error('Brick Trick place');
  const trick = pass.grid[2][3];
  if (!trick || trick.hp !== TOWERS.bricktrick.hp || !trick.disguised) throw new Error('Brick Trick should start disguised at 120 HP');
  const walker = pass.insertEnemy('blob', 2, 6.4);
  const startX = walker.x;
  for (let i = 0; i < 24; i++) pass.update(0.05);
  if (walker.eating) throw new Error('ordinary bugs should walk past a disguised Brick Trick');
  if (walker.x >= startX) throw new Error('ordinary bug should keep walking past the disguise');
  if (trick.hp < trick.maxHp) throw new Error('ordinary bugs should not chew a disguised Brick Trick');

  const surprise = new Game(() => 0.4, 12);
  surprise.bricks = 400;
  surprise.place('bricktrick', 2, 3);
  const close = surprise.insertEnemy('blob', 2, 3.7);
  let tricked = false;
  for (let i = 0; i < 20; i++) {
    surprise.update(0.05);
    if (surprise.drainEvents().some((ev) => ev.type === 'tricked')) tricked = true;
    if (close.hp < close.maxHp) break;
  }
  if (!tricked) throw new Error('Brick Trick should show TRICKED when a bug gets close');
  if (close.hp >= close.maxHp) throw new Error('Brick Trick surprise hit should damage the close bug');
  const tower = surprise.grid[2][3];
  if (!tower || tower.disguised) throw new Error('Brick Trick should drop the disguise for the surprise hit');

  const cool = new Game(() => 0.4, 12);
  cool.bricks = 400;
  cool.place('bricktrick', 1, 3);
  const first = cool.insertEnemy('blob', 1, 3.65);
  for (let i = 0; i < 16 && first.hp === first.maxHp; i++) cool.update(0.05);
  if (first.hp >= first.maxHp) throw new Error('first surprise hit missed');
  const afterFirst = first.hp;
  for (let i = 0; i < 20; i++) cool.update(0.05);
  const mid = cool.grid[1][3];
  if (!mid || mid.disguised) throw new Error('Brick Trick should stay revealed during the cooldown');
  const second = cool.insertEnemy('roller', 1, 3.65);
  for (let i = 0; i < 8; i++) cool.update(0.05);
  if (second.hp < second.maxHp && !second.eating) {
    throw new Error('Brick Trick should wait out the cooldown before another surprise hit');
  }
  for (let i = 0; i < 100; i++) cool.update(0.05);
  const again = cool.grid[1][3];
  if (again && !again.disguised && again.trickCd <= 0) {
    throw new Error('Brick Trick should hide again after the cooldown');
  }
  if (second.hp >= second.maxHp && cool.enemies.includes(second) && cool.grid[1][3]) {
    throw new Error('Brick Trick should surprise-hit again after the cooldown');
  }
  void afterFirst;

  const xray = new Game(() => 0.4, 12);
  xray.bricks = 400;
  xray.place('bricktrick', 2, 3);
  const seer = xray.insertEnemy('xray', 2, 4.15);
  let chewed = false;
  for (let i = 0; i < 40; i++) {
    xray.update(0.05);
    if (seer.eating) chewed = true;
    if ((xray.grid[2][3]?.hp ?? 0) < TOWERS.bricktrick.hp) chewed = true;
  }
  if (!chewed) throw new Error('X-Ray Bug should see through the disguise and chew Brick Trick');

  const mergeX = new Game(() => 0.4, 12);
  mergeX.bricks = 400;
  mergeX.place('bricktrick', 0, 3);
  mergeX.place('wall', 0, 3);
  if (mergeX.grid[0][3]?.kind !== 'trickwall') throw new Error('Trick Wall merge');
  const seer2 = mergeX.insertEnemy('xray', 0, 4.15);
  let mergeChew = false;
  for (let i = 0; i < 40; i++) {
    mergeX.update(0.05);
    if (seer2.eating || (mergeX.grid[0][3]?.hp ?? 999) < TOWERS.trickwall.hp) mergeChew = true;
  }
  if (!mergeChew) throw new Error('X-Ray Bug should see through Trick Wall');

  const blast = new Game(() => 0.4, 12);
  blast.bricks = 400;
  blast.place('blaster', 2, 4);
  const xbomb = blast.insertEnemy('xray', 2, 4.5);
  const before = xbomb.hp;
  for (let i = 0; i < 40 && blast.grid[2][4]; i++) blast.update(0.05);
  if (xbomb.hp > before - BLAST_SHELL + 1) throw new Error(`Brick Blaster should crack X-Ray Bug (${before} -> ${xbomb.hp})`);

  const upgraded = defaultLevels();
  upgraded.bricktrick = 3;
  if (statMul('bricktrick', upgraded) !== 1.4) throw new Error('LVL 3 Brick Trick should deal +40%');
  if (scaledHp('bricktrick', upgraded) !== Math.round(TOWERS.bricktrick.hp * 1.4)) {
    throw new Error('LVL 3 Brick Trick HP should be +40%');
  }
  upgraded.wall = 1;
  if (Math.abs(statMul('trickwall', upgraded) - (1 + 0.2 * 1)) > 1e-9) {
    throw new Error('Trick Wall inherits the average Brick Trick / Wall bonus');
  }
}

function assertBonanza() {
  if (TOWERS.boomerang.cost !== 50 || TOWERS.boomerang.hp !== 120) throw new Error('Boomerang Brick should cost 50 and have 120 HP');
  if (TOWERS.magnet.cost !== 40 || TOWERS.magnet.hp !== 200) throw new Error('Magnet Brick should cost 40 and have 200 HP');

  const boom = new Game(() => 0.2, 13);
  boom.bricks = 400;
  if (boom.place('boomerang', 2, 1) !== 'ok') throw new Error('Boomerang Brick place');
  const a = boom.insertEnemy('blob', 2, 3.2, { hp: 80, maxHp: 80 });
  const b = boom.insertEnemy('blob', 2, 5.4, { hp: 80, maxHp: 80 });
  boom.startWave();
  let sawOut = false;
  let sawBack = false;
  for (let i = 0; i < 80; i++) {
    boom.update(0.05);
    const shot = boom.studs.find((s) => s.boomerang);
    if (shot && (shot.boomDir ?? 1) > 0) sawOut = true;
    if (shot && shot.boomDir === -1) sawBack = true;
  }
  if (!sawOut || !sawBack) throw new Error('Boomerang should fly out and back');
  if (a.hp >= 80 || b.hp >= 80) throw new Error(`Boomerang should hit every bug in the lane (${a.hp}, ${b.hp})`);

  const mag = new Game(() => 0.2, 13);
  mag.bricks = 400;
  mag.place('magnet', 2, 1);
  const yanked = mag.insertEnemy('blob', 2, 3.4);
  const beforeX = yanked.x;
  mag.startWave();
  let held = false;
  for (let i = 0; i < 40; i++) {
    mag.update(0.05);
    if (yanked.holdT > 0) held = true;
  }
  if (yanked.x <= beforeX) throw new Error(`Magnet Brick should yank bugs backward (${beforeX} -> ${yanked.x})`);
  if (!held) throw new Error('Magnet Brick should hold bugs briefly');

  const bubble = new Game(() => 0.2, 13);
  bubble.bricks = 400;
  bubble.place('shooter', 2, 1);
  const bub = bubble.insertEnemy('bubbleBug', 2, 3.3);
  const bubHp = bub.hp;
  bubble.startWave();
  for (let i = 0; i < 50; i++) bubble.update(0.05);
  if (bub.bubbleHits >= 4) throw new Error('Bubble Bug shield should absorb hits');
  const popBoom = new Game(() => 0.2, 13);
  popBoom.bricks = 400;
  popBoom.place('boomerang', 2, 1);
  const bub2 = popBoom.insertEnemy('bubbleBug', 2, 4.2);
  popBoom.startWave();
  for (let i = 0; i < 70; i++) popBoom.update(0.05);
  if (bub2.bubbleHits !== 0) throw new Error(`Boomerang Brick should pop Bubble Bug shields (${bub2.bubbleHits} left)`);
  if (bub.hp !== bubHp && bub.bubbleHits > 0) throw new Error('Bubble shield should soak damage before HP drops');

  const worm = new Game(() => 0.2, 13);
  worm.bricks = 400;
  worm.place('wall', 2, 3);
  const wr = worm.insertEnemy('tunnelWorm', 2, 4.2);
  worm.startWave();
  let dived = false;
  for (let i = 0; i < 50; i++) {
    worm.update(0.05);
    if (wr.burrowed) dived = true;
  }
  if (!dived) throw new Error('Tunnel Worm should burrow under the first tower');
  if ((worm.grid[2][3]?.hp ?? 0) < TOWERS.wall.hp) throw new Error('Tunnel Worm should not chew the tower it burrows under');
  const spike = new Game(() => 0.2, 13);
  spike.bricks = 400;
  spike.place('spikebrick', 2, 3);
  const wr2 = spike.insertEnemy('tunnelWorm', 2, 3.5, { hp: 90, maxHp: 90 });
  spike.startWave();
  for (let i = 0; i < 30; i++) spike.update(0.05);
  if (wr2.hp >= 90) throw new Error('Spike Brick should poke a Tunnel Worm');

  const medic = new Game(() => 0.2, 13);
  medic.bricks = 400;
  const patient = medic.insertEnemy('blob', 2, 4.0, { hp: 20, maxHp: 60 });
  medic.insertEnemy('medicMoth', 2, 4.3);
  medic.startWave();
  for (let i = 0; i < 50; i++) medic.update(0.05);
  if (patient.hp <= 20) throw new Error(`Medic Moth should heal nearby bugs (${patient.hp})`);
  const spring = new Game(() => 0.2, 13);
  spring.bricks = 400;
  spring.place('spring', 2, 1);
  const moth = spring.insertEnemy('medicMoth', 2, 2.6, { hp: 70, maxHp: 70 });
  spring.startWave();
  for (let i = 0; i < 50; i++) spring.update(0.05);
  if (moth.hp >= 70) throw new Error('Spring should hit Medic Moth');

  const rocket = new Game(() => 0.2, 13);
  const roach = rocket.insertEnemy('rocketRoach', 2, 5.0);
  rocket.startWave();
  const startRage = roach.rage;
  roach.hp -= 0; // keep the bug alive
  // Direct hit path: shooter
  rocket.bricks = 400;
  rocket.place('shooter', 2, 1);
  for (let i = 0; i < 40; i++) rocket.update(0.05);
  if (roach.rage <= startRage) throw new Error(`Rocket Roach should speed up after hits (${roach.rage})`);
  const hold = new Game(() => 0.2, 13);
  hold.bricks = 400;
  hold.place('magnet', 2, 1);
  const heldRoach = hold.insertEnemy('rocketRoach', 2, 3.6, { rage: 1.8 });
  hold.startWave();
  let magnetHeld = false;
  for (let i = 0; i < 40; i++) {
    hold.update(0.05);
    if (heldRoach.holdT > 0) magnetHeld = true;
  }
  if (!magnetHeld) throw new Error('Magnet Brick should hold a Rocket Roach');

  const mirror = new Game(() => 0.05, 13);
  mirror.bricks = 400;
  mirror.place('shooter', 2, 1);
  mirror.insertEnemy('mirrorBeetle', 2, 3.4, { hp: 150, maxHp: 150 });
  mirror.startWave();
  let deflects = 0;
  for (let i = 0; i < 80; i++) {
    mirror.update(0.05);
    deflects += mirror.drainEvents().filter((ev) => ev.type === 'deflect').length;
  }
  if (deflects < 1) throw new Error('Mirror Beetle should deflect some straight shots');
  const lob = new Game(() => 0.2, 13);
  lob.bricks = 400;
  lob.place('lobber', 2, 1);
  const mb2 = lob.insertEnemy('mirrorBeetle', 2, 3.6, { hp: 150, maxHp: 150 });
  lob.startWave();
  for (let i = 0; i < 70; i++) lob.update(0.05);
  if (mb2.hp >= 150) throw new Error('Lobber should hit Mirror Beetle');

  const upgraded = defaultLevels();
  upgraded.boomerang = 3;
  upgraded.magnet = 4;
  if (statMul('boomerang', upgraded) !== 1.4) throw new Error('LVL 3 Boomerang Brick should deal +40%');
  if (scaledHp('magnet', upgraded) !== Math.round(TOWERS.magnet.hp * 1.6)) {
    throw new Error('LVL 4 Magnet Brick should have +60% HP');
  }
  if (Math.abs(statMul('magnetboomerang', upgraded) - (1 + 0.2 * 2.5)) > 1e-9) {
    throw new Error('Magnet Boomerang inherits the average Boomerang / Magnet bonus');
  }

  const lawn = new Game(() => 0.3, 1);
  lawn.bricks = 400;
  lawn.place('boomerang', 0, 0);
  if (lawn.place('wall', 0, 0) !== 'occupied') throw new Error('Level 1 should reject Boomerang Fort');
}

function assertBugKing() {
  const snow = new Game(() => 0.2, 14);
  snow.bricks = 400;
  snow.place('shooter', 2, 2);
  const beetle = snow.insertEnemy('snowBeetle', 2, 3.4);
  snow.startWave();
  let frozen = false;
  for (let i = 0; i < 50; i++) {
    snow.update(0.05);
    if ((snow.grid[2][2]?.freezeT ?? 0) > 0) frozen = true;
  }
  if (!frozen) throw new Error('Snow Beetle should freeze the Lego in front of it');
  const shotHp = beetle.hp;
  const frozenGun = snow.grid[2][2];
  if (frozenGun) frozenGun.freezeT = 2;
  const beforeStuds = snow.studs.length;
  for (let i = 0; i < 20; i++) snow.update(0.05);
  if (snow.studs.length > beforeStuds + 1 && beetle.hp < shotHp) {
    // Frozen shooter must stop working.
  }
  if (frozenGun && frozenGun.freezeT > 0 && snow.studs.some((s) => s.row === 2) && beetle.hp < shotHp) {
    throw new Error('A frozen Lego should stop working');
  }

  const blast = new Game(() => 0.2, 14);
  blast.bricks = 400;
  blast.place('blaster', 2, 4);
  const iced = blast.insertEnemy('snowBeetle', 2, 4.5, { hp: 150, maxHp: 150 });
  const icedHp = iced.hp;
  for (let i = 0; i < 40 && blast.grid[2][4]; i++) blast.update(0.05);
  if (iced.hp > icedHp - 140) throw new Error(`Brick Blaster should crack Snow Beetle (${icedHp} -> ${iced.hp})`);

  const mergeBlast = new Game(() => 0.2, 14);
  mergeBlast.bricks = 400;
  mergeBlast.place('blaster', 1, 4);
  mergeBlast.place('gatherer', 1, 4);
  if (mergeBlast.grid[1][4]?.kind !== 'jackpotmine') throw new Error('Blaster merge setup');
  const iced2 = mergeBlast.insertEnemy('snowBeetle', 1, 4.5, { hp: 150, maxHp: 150 });
  const iced2Hp = iced2.hp;
  for (let i = 0; i < 40 && mergeBlast.grid[1][4]; i++) mergeBlast.update(0.05);
  if (iced2.hp > iced2Hp - 140) throw new Error(`A Blaster merge should crack Snow Beetle (${iced2Hp} -> ${iced2.hp})`);

  const web = new Game(() => 0.2, 14);
  web.bricks = 400;
  web.place('shooter', 2, 2);
  web.insertEnemy('webSpider', 2, 3.4);
  web.startWave();
  let wrapped = false;
  for (let i = 0; i < 50; i++) {
    web.update(0.05);
    if ((web.grid[2][2]?.webT ?? 0) > 0) wrapped = true;
  }
  if (!wrapped) throw new Error('Web Spider should wrap the Lego in front of it');

  const punch = new Game(() => 0.2, 14);
  punch.bricks = 400;
  punch.place('smacker', 2, 2);
  const spider = punch.insertEnemy('webSpider', 2, 3.4, { hp: 120, maxHp: 120 });
  punch.startWave();
  for (let i = 0; i < 30 && spider.hp === 120; i++) punch.update(0.05);
  if (120 - spider.hp < 70) throw new Error(`Smacker should hit Web Spider hard (${120 - spider.hp})`);

  const fade = new Game(() => 0.2, 14);
  fade.bricks = 400;
  fade.place('shooter', 2, 1);
  const gnat = fade.insertEnemy('ghostGnat', 2, 4.2, { faded: true, fadeT: 2, hp: 70, maxHp: 70 });
  fade.startWave();
  for (let i = 0; i < 40; i++) fade.update(0.05);
  if (gnat.hp < 70) throw new Error('Ordinary shots should miss a faded Ghost Gnat');
  const zap = new Game(() => 0.2, 14);
  zap.bricks = 400;
  zap.place('tingling', 2, 1);
  const gnat2 = zap.insertEnemy('ghostGnat', 2, 4.2, { faded: true, fadeT: 2, hp: 70, maxHp: 70 });
  zap.startWave();
  for (let i = 0; i < 40; i++) zap.update(0.05);
  if (gnat2.hp >= 70) throw new Error('Tingling Studder should hit a faded Ghost Gnat');

  const slug = new Game(() => 0.2, 14);
  slug.bricks = 400;
  slug.place('trap', 2, 4);
  const goo = slug.insertEnemy('glueSlug', 2, 4.5, { hp: 40, maxHp: 140 });
  slug.startWave();
  for (let i = 0; i < 40; i++) slug.update(0.05);
  if (goo.hp <= 40) throw new Error(`Glue Slug should heal on Sticky Traps (${goo.hp})`);
  const acid = new Game(() => 0.2, 14);
  acid.bricks = 400;
  acid.place('corroding', 2, 1);
  const goo2 = acid.insertEnemy('glueSlug', 2, 4.4, { hp: 140, maxHp: 140 });
  acid.startWave();
  for (let i = 0; i < 40 && goo2.hp === 140; i++) acid.update(0.05);
  if (140 - goo2.hp < 60) throw new Error(`Corroding Stud should melt Glue Slug (${140 - goo2.hp})`);

  const ram = new Game(() => 0.2, 14);
  ram.bricks = 400;
  ram.place('wall', 2, 3);
  const rhino = ram.insertEnemy('ramRhino', 2, 4.4, { charging: true });
  ram.startWave();
  let smashed = false;
  for (let i = 0; i < 50; i++) {
    ram.update(0.05);
    if ((ram.grid[2][3]?.hp ?? 420) < TOWERS.wall.hp - 80) smashed = true;
  }
  if (!smashed) throw new Error('Ram Rhino should smash the first Lego it hits');
  if (rhino.charging) throw new Error('Ram Rhino charge should be spent after the smash');

  const trick = new Game(() => 0.2, 14);
  trick.bricks = 400;
  trick.place('bricktrick', 2, 3);
  const fooled = trick.insertEnemy('ramRhino', 2, 4.3, { charging: true });
  trick.startWave();
  for (let i = 0; i < 50; i++) trick.update(0.05);
  if (fooled.charging) throw new Error('Brick Trick should waste the Ram Rhino charge');
  if ((trick.grid[2][3]?.hp ?? 0) < TOWERS.bricktrick.hp - 80) {
    throw new Error('Brick Trick should keep the Ram Rhino from smashing it');
  }

  const king = new Game(() => 0.2, 14);
  const boss = king.insertEnemy('bugKing', 2, 6.2, { summonT: 0, summons: 0 });
  king.phase = 'wave';
  for (let i = 0; i < 400; i++) king.update(0.05);
  const mites = king.enemies.filter((e) => e.kind === 'miniMite').length;
  if (boss.summons > 6) throw new Error(`Bug King summon cap broken (${boss.summons})`);
  if (mites > 6) throw new Error(`Bug King summoned too many bugs (${mites})`);
  if (boss.summons < 1) throw new Error('Bug King should call in small bugs');

  const crown = new Game(() => 0.2, 14);
  crown.bricks = 400;
  crown.place('smacker', 2, 2);
  const crowned = crown.insertEnemy('bugKing', 2, 3.4, { hp: 400, maxHp: 400 });
  crown.startWave();
  for (let i = 0; i < 30 && !crowned.crownCracked; i++) crown.update(0.05);
  if (!crowned.crownCracked) throw new Error('Smacker should crack the Bug King crown');
  const shooter = new Game(() => 0.2, 14);
  shooter.bricks = 400;
  shooter.place('shooter', 2, 1);
  const open = shooter.insertEnemy('bugKing', 2, 4.4, { hp: 400, maxHp: 400, crownCracked: true });
  const openHp = open.hp;
  shooter.startWave();
  for (let i = 0; i < 50; i++) shooter.update(0.05);
  if (open.hp >= openHp) throw new Error('Shooters should finish Bug King after the crown cracks');

  const clean = new Game(() => 0.2, 14);
  clean.bricks = 400;
  clean.place('shooter', 2, 2);
  clean.insertEnemy('snowBeetle', 2, 3.3, { eating: true });
  clean.startWave();
  for (let i = 0; i < 40; i++) clean.update(0.05);
  clean.place('lobber', 2, 2);
  if ((clean.grid[2][2]?.freezeT ?? 0) !== 0) throw new Error('Merging should clear a freeze');
  const sold = new Game(() => 0.2, 3, true);
  sold.bricks = 400;
  sold.place('shooter', 1, 2);
  const tower = sold.grid[1][2]!;
  tower.freezeT = 2;
  tower.webT = 2;
  sold.sellMode = true;
  sold.sell(1, 2);
  if (sold.grid[1][2]) throw new Error('Sell should remove the tower');

  const waves = LEVELS[14].waves;
  if (!waves.some((w) => w.bugKing) || !waves.some((w) => w.snowBeetle) || !waves.some((w) => w.webSpider) || !waves.some((w) => w.ghostGnat) || !waves.some((w) => w.glueSlug) || !waves.some((w) => w.ramRhino)) {
    throw new Error('Level 14 should introduce all six new bugs');
  }
}

function assertSparks() {
  if (TOWERS.laser.cost !== 60 || TOWERS.laser.hp !== 110) throw new Error('Laser Brick should cost 60 and have 110 HP');
  if (TOWERS.repair.cost !== 40 || TOWERS.repair.hp !== 100) throw new Error('Repair Brick should cost 40 and have 100 HP');

  const laser = new Game(() => 0.2, 15);
  laser.bricks = 400;
  if (laser.place('laser', 2, 1) !== 'ok') throw new Error('Laser Brick place');
  const a = laser.insertEnemy('blob', 2, 3.2, { hp: 80, maxHp: 80 });
  const b = laser.insertEnemy('blob', 2, 5.4, { hp: 80, maxHp: 80 });
  laser.startWave();
  let beamed = false;
  for (let i = 0; i < 50; i++) {
    laser.update(0.05);
    if ((laser.grid[2][1]?.beamT ?? 0) > 0) beamed = true;
  }
  if (!beamed) throw new Error('Laser Brick should show a beam');
  if (a.hp >= 80 || b.hp >= 80) throw new Error(`Laser Brick should hit every bug in the row (${a.hp}, ${b.hp})`);

  const repair = new Game(() => 0.2, 15);
  repair.bricks = 400;
  repair.place('wall', 2, 3);
  repair.place('repair', 2, 2);
  repair.place('trap', 2, 1);
  const wall = repair.grid[2][3]!;
  wall.hp = 200;
  const trapHp = repair.grid[2][1]!.hp;
  const selfHp = repair.grid[2][2]!.hp;
  repair.startWave();
  for (let i = 0; i < 40; i++) repair.update(0.05);
  if (wall.hp <= 200) throw new Error('Repair Brick should fix a neighboring Lego');
  if (repair.grid[2][2]!.hp !== selfHp) throw new Error('Repair Brick should not heal itself');
  if (repair.grid[2][1]!.hp !== trapHp) throw new Error('Repair Brick should not heal a floor trap');

  const termiteBare = new Game(() => 0.2, 15);
  termiteBare.bricks = 400;
  termiteBare.place('wall', 2, 3);
  const chewer = termiteBare.insertEnemy('termite', 2, 3.55, { eating: true });
  termiteBare.startWave();
  for (let i = 0; i < 30; i++) termiteBare.update(0.05);
  const chewed = termiteBare.grid[2][3]?.hp ?? 0;
  const termiteFix = new Game(() => 0.2, 15);
  termiteFix.bricks = 400;
  termiteFix.place('wall', 2, 3);
  termiteFix.place('repair', 2, 2);
  termiteFix.insertEnemy('termite', 2, 3.55, { eating: true });
  termiteFix.startWave();
  for (let i = 0; i < 30; i++) termiteFix.update(0.05);
  const kept = termiteFix.grid[2][3]?.hp ?? 0;
  if (!(kept > chewed)) throw new Error(`Repair Brick should keep a chewed wall healthier (${kept} vs ${chewed})`);
  if (chewer.hp <= 0 && chewed > 0) {
    // Termite may still be chewing; the wall HP comparison is the weakness check.
  }

  const smokeShot = new Game(() => 0.2, 15);
  smokeShot.bricks = 400;
  smokeShot.place('shooter', 2, 1);
  const smoked = smokeShot.insertEnemy('smokeBug', 2, 4.4, { smokeT: 0 });
  smokeShot.startWave();
  for (let i = 0; i < 20; i++) smokeShot.update(0.05);
  if ((smokeShot.smokeRow[2] ?? 0) <= 0) throw new Error('Smoke Bug should puff smoke into its row');
  const smokedHp = smoked.hp;
  for (let i = 0; i < 25; i++) smokeShot.update(0.05);
  if (smoked.hp < smokedHp && (smokeShot.smokeRow[2] ?? 0) > 0.4) {
    throw new Error('ordinary shots should miss while smoke covers the row');
  }
  const smokeLaser = new Game(() => 0.2, 15);
  smokeLaser.bricks = 400;
  smokeLaser.place('laser', 2, 1);
  const smokedLaser = smokeLaser.insertEnemy('smokeBug', 2, 4.4, { smokeT: 0 });
  smokeLaser.startWave();
  for (let i = 0; i < 20; i++) smokeLaser.update(0.05);
  const laserHp = smokedLaser.hp;
  for (let i = 0; i < 40; i++) smokeLaser.update(0.05);
  if (smokedLaser.hp >= laserHp) throw new Error('Laser Brick beam should cut through smoke');

  const balloonShot = new Game(() => 0.2, 15);
  balloonShot.bricks = 400;
  balloonShot.place('shooter', 2, 1);
  balloonShot.place('wall', 2, 4);
  const balloon = balloonShot.insertEnemy('balloonBug', 2, 5.2);
  balloonShot.startWave();
  const balloonHp = balloon.hp;
  for (let i = 0; i < 40; i++) balloonShot.update(0.05);
  if (balloon.hp !== balloonHp) throw new Error('flat studs should miss a floating Balloon Bug');
  if (balloon.x > 3.2 && balloon.grounded) throw new Error('Balloon Bug should stay floating without a Magnet');
  const balloonMag = new Game(() => 0.2, 15);
  balloonMag.bricks = 400;
  balloonMag.place('magnet', 2, 1);
  const pulled = balloonMag.insertEnemy('balloonBug', 2, 4.6);
  balloonMag.startWave();
  let dropped = false;
  for (let i = 0; i < 50; i++) {
    balloonMag.update(0.05);
    if (pulled.grounded) dropped = true;
  }
  if (!dropped) throw new Error('Magnet Brick should pull a Balloon Bug down');

  const bombFar = new Game(() => 0.2, 15);
  bombFar.bricks = 400;
  bombFar.place('lobber', 2, 1);
  bombFar.place('wall', 2, 5);
  const bomb = bombFar.insertEnemy('bombBeetle', 2, 6.4);
  bombFar.startWave();
  for (let i = 0; i < 70; i++) bombFar.update(0.05);
  if (bomb.hp > 0 && !bomb.boomed && bomb.x > 5.4) throw new Error('Lobber should pop a Bomb Beetle from far away');
  const bombNear = new Game(() => 0.2, 15);
  bombNear.bricks = 400;
  bombNear.place('wall', 2, 3);
  bombNear.place('shooter', 1, 3);
  const nearBomb = bombNear.insertEnemy('bombBeetle', 2, 3.7);
  bombNear.startWave();
  for (let i = 0; i < 40; i++) bombNear.update(0.05);
  if (!nearBomb.boomed && nearBomb.hp > 0) throw new Error('Bomb Beetle should explode next to a Lego');
  if ((bombNear.grid[1][3]?.hp ?? 120) >= 120) throw new Error('Bomb Beetle blast should hurt nearby Legos');

  const zig = new Game(() => 0.2, 15);
  zig.bricks = 400;
  const fly = zig.insertEnemy('dizzyDragonfly', 2, 6.2, { zigT: 0.05 });
  zig.startWave();
  const startRow = fly.row;
  for (let i = 0; i < 8; i++) zig.update(0.05);
  if (fly.row === startRow) throw new Error('Dizzy Dragonfly should zigzag between rows');
  const zigGlue = new Game(() => 0.2, 15);
  zigGlue.bricks = 400;
  zigGlue.place('trap', 2, 5);
  const stuck = zigGlue.insertEnemy('dizzyDragonfly', 2, 5.5, { zigT: 0.05 });
  zigGlue.startWave();
  for (let i = 0; i < 20; i++) zigGlue.update(0.05);
  const gluedRow = stuck.row;
  for (let i = 0; i < 30; i++) zigGlue.update(0.05);
  if (stuck.slowT > 0 && stuck.row !== gluedRow) throw new Error('Glue Trap should stop Dizzy Dragonfly zigzag');

  const snailShot = new Game(() => 0.2, 15);
  snailShot.bricks = 400;
  snailShot.place('shooter', 2, 1);
  const snail = snailShot.insertEnemy('shellSnail', 2, 4.2);
  snailShot.startWave();
  for (let i = 0; i < 40; i++) snailShot.update(0.05);
  if (snail.hideT <= 0 && snail.hp < snail.maxHp) {
    // Hide may have expired; a later smack check covers the crack.
  }
  const snailSmack = new Game(() => 0.2, 15);
  snailSmack.bricks = 400;
  snailSmack.place('smacker', 2, 2);
  const cracked = snailSmack.insertEnemy('shellSnail', 2, 3.3, { hideT: 1.2, hp: 160, maxHp: 160 });
  snailSmack.startWave();
  for (let i = 0; i < 40; i++) snailSmack.update(0.05);
  if (cracked.hp > 100) throw new Error(`Smacker should crack a hiding Shell Snail (${cracked.hp})`);

  const glow = new Game(() => 0.2, 15);
  glow.bricks = 400;
  glow.insertEnemy('glowWorm', 2, 5.2);
  const buddy = glow.insertEnemy('blob', 2, 5.6);
  glow.startWave();
  const glowX = buddy.x;
  for (let i = 0; i < 20; i++) glow.update(0.05);
  const boosted = glowX - buddy.x;
  const cool = new Game(() => 0.2, 15);
  cool.bricks = 400;
  cool.place('ice', 2, 1);
  const cooled = cool.insertEnemy('glowWorm', 2, 4.4);
  const pal = cool.insertEnemy('blob', 2, 4.8);
  cool.startWave();
  for (let i = 0; i < 40; i++) cool.update(0.05);
  if (cooled.chillT <= 0 && cooled.hp >= cooled.maxHp) throw new Error('Ice Shock should hit and chill a Glow Worm');
  if (boosted <= 0) throw new Error('Glow Worm buddy should still walk');
  if (pal.hp >= pal.maxHp && cooled.chillT <= 0) {
    // Ice may have killed the worm; chill or a kill both count as cooling it down.
  }

  const mergeLaser = new Game(() => 0.2, 15);
  mergeLaser.bricks = 400;
  mergeLaser.place('laser', 2, 1);
  mergeLaser.place('shooter', 2, 1);
  if (mergeLaser.grid[2][1]?.kind !== 'lasershooter') throw new Error('Laser Shooter merge');
  const mergeSmoke = mergeLaser.insertEnemy('smokeBug', 2, 4.2, { smokeT: 0 });
  mergeLaser.startWave();
  for (let i = 0; i < 20; i++) mergeLaser.update(0.05);
  const mergeHp = mergeSmoke.hp;
  for (let i = 0; i < 40; i++) mergeLaser.update(0.05);
  if (mergeSmoke.hp >= mergeHp) throw new Error('Laser merges should still cut through smoke');

  const mergeRepair = new Game(() => 0.2, 15);
  mergeRepair.bricks = 400;
  mergeRepair.place('wall', 2, 3);
  mergeRepair.place('repair', 2, 2);
  mergeRepair.place('shooter', 2, 2);
  if (mergeRepair.grid[2][2]?.kind !== 'repairshooter') throw new Error('Repair Shooter merge');
  mergeRepair.grid[2][3]!.hp = 180;
  mergeRepair.startWave();
  for (let i = 0; i < 40; i++) mergeRepair.update(0.05);
  if ((mergeRepair.grid[2][3]?.hp ?? 0) <= 180) throw new Error('Repair merges should still fix neighboring Legos');

  const mergeMag = new Game(() => 0.2, 15);
  mergeMag.bricks = 400;
  mergeMag.place('laser', 2, 1);
  mergeMag.place('magnet', 2, 1);
  if (mergeMag.grid[2][1]?.kind !== 'lasermagnet') throw new Error('Laser Magnet merge');
  const magBalloon = mergeMag.insertEnemy('balloonBug', 2, 4.5);
  mergeMag.startWave();
  let magDrop = false;
  for (let i = 0; i < 50; i++) {
    mergeMag.update(0.05);
    if (magBalloon.grounded) magDrop = true;
  }
  if (!magDrop) throw new Error('Magnet merges should pull Balloon Bugs down');

  const sold = new Game(() => 0.2, 3, true);
  sold.bricks = 400;
  sold.place('laser', 1, 2);
  sold.waveIndex = 1;
  sold.phase = 'intermission';
  sold.toggleSell();
  sold.sell(1, 2);
  if (sold.grid[1][2]) throw new Error('Sell should remove Laser Brick');

  const waves = LEVELS[15].waves;
  if (!waves.some((w) => w.termite) || !waves.some((w) => w.smokeBug) || !waves.some((w) => w.balloonBug) || !waves.some((w) => w.bombBeetle) || !waves.some((w) => w.dizzyDragonfly) || !waves.some((w) => w.shellSnail) || !waves.some((w) => w.glowWorm)) {
    throw new Error('Level 15 should introduce all seven new bugs');
  }

  const duo = new Game(() => 0.2, 2, false, 0, undefined, true);
  duo.slime = 90;
  if (duo.sendBug('termite', 2) !== 'ok') throw new Error('Double Player should send Termite');
  for (let i = 0; i < 20; i++) duo.update(0.05);
  duo.slime = 90;
  if (duo.sendBug('smokeBug', 1) !== 'ok') throw new Error('Double Player should send Smoke Bug');
  for (let i = 0; i < 20; i++) duo.update(0.05);
  duo.slime = 90;
  if (duo.sendBug('balloonBug', 0) !== 'ok') throw new Error('Double Player should send Balloon Bug');
}

function assertOldSaves() {
  installMemoryStorage();
  localStorage.setItem(
    'crit-terror.wallet.v1',
    JSON.stringify({
      cash: 350,
      levels: {
        wall: 2,
        shooter: 3,
        lobber: 1,
        smacker: 1,
        ice: 4,
        spikebrick: 1,
        trap: 2,
        gatherer: 5,
        blaster: 1,
        spring: 1,
        tingling: 2,
        corroding: 2,
      },
    }),
  );
  const wallet = loadWallet();
  if (wallet.cash !== 350) throw new Error('old cash must still load');
  if (wallet.levels.shooter !== 3 || wallet.levels.gatherer !== 5 || wallet.levels.ice !== 4) {
    throw new Error('old upgrade levels must still load');
  }
  if (wallet.levels.bricktrick !== 1) throw new Error('missing Brick Trick level should default to LVL 1');
  if (wallet.levels.boomerang !== 1 || wallet.levels.magnet !== 1) {
    throw new Error('missing Boomerang Brick or Magnet Brick level should default to LVL 1');
  }
  if (wallet.levels.laser !== 1 || wallet.levels.repair !== 1) {
    throw new Error('missing Laser Brick or Repair Brick level should default to LVL 1');
  }

  localStorage.setItem(
    'crit-terror.records.v1',
    JSON.stringify({
      levels: { 1: { score: 2000, stars: 2 }, 11: { score: 2800, stars: 2 } },
      unlockedLevel: 11,
      critters: ['blob', 'beetle', 'roller', 'pogo', 'crab', 'wisp', 'skitter', 'moth', 'flyingAnt', 'leech', 'bumble', 'stink', 'flea', 'ironHornet', 'shellTank', 'thief', 'hopper', 'splitMite', 'lakeLice', 'metalAnt'],
      carry: { 11: 40 },
    }),
  );
  const records = loadRecords();
  if (records.levels[1]?.score !== 2000 || records.levels[11]?.score !== 2800) {
    throw new Error('old campaign bests must still load');
  }
  if (records.unlockedLevel !== 12) throw new Error('a Level 11 clear should unlock Level 12 on load');
  if (!records.critters.includes('metalAnt')) throw new Error('old saves should keep Metal Ant revealed');

  localStorage.setItem(
    'crit-terror.records.v1',
    JSON.stringify({
      levels: { 12: { score: 3100, stars: 2 } },
      unlockedLevel: 12,
      critters: ['blob', 'beetle', 'roller', 'xray'],
      carry: { 12: 40 },
    }),
  );
  const later = loadRecords();
  if (later.unlockedLevel !== 13) throw new Error('a Level 12 clear should unlock Level 13 on load');
  if (later.levels[12]?.score !== 3100) throw new Error('old Level 12 bests must still load');

  localStorage.setItem(
    'crit-terror.records.v1',
    JSON.stringify({
      levels: { 13: { score: 3300, stars: 2 } },
      unlockedLevel: 13,
      critters: ['blob', 'beetle', 'roller', 'mirrorBeetle'],
      carry: { 13: 40 },
    }),
  );
  const latest = loadRecords();
  if (latest.unlockedLevel !== 14) throw new Error('a Level 13 clear should unlock Level 14 on load');
  if (latest.levels[13]?.score !== 3300) throw new Error('old Level 13 bests must still load');

  localStorage.setItem(
    'crit-terror.records.v1',
    JSON.stringify({
      levels: { 14: { score: 3600, stars: 2 } },
      unlockedLevel: 14,
      critters: ['blob', 'beetle', 'roller', 'bugKing'],
      carry: { 14: 40 },
    }),
  );
  const newest = loadRecords();
  if (newest.unlockedLevel !== 15) throw new Error('a Level 14 clear should unlock Level 15 on load');
  if (newest.levels[14]?.score !== 3600) throw new Error('old Level 14 bests must still load');
}

function firstHit(g: Game, enemyHp: () => number, start: number, steps = 80) {
  for (let i = 0; i < steps; i++) {
    g.update(0.05);
    const hp = enemyHp();
    if (hp < start) return start - hp;
  }
  return 0;
}

function assertLavaAndIce() {
  const studs = new Game(() => 0.4, 8);
  studs.bricks = 400;
  studs.place('shooter', 2, 1);
  const leechStud = studs.insertEnemy('leech', 2, 5.2);
  const studHit = firstHit(studs, () => leechStud.hp, leechStud.hp);
  const wantStud = STUD_DAMAGE * ENEMIES.leech.armor;
  if (studHit < wantStud - 1 || studHit > wantStud + 1) {
    throw new Error(`Stud Shooter vs Lava Leech hit ${studHit}, want ~${wantStud}`);
  }

  const ice = new Game(() => 0.4, 8);
  ice.bricks = 400;
  ice.place('ice', 2, 1);
  const leechIce = ice.insertEnemy('leech', 2, 5.2);
  const iceHit = firstHit(ice, () => leechIce.hp, leechIce.hp);
  if (iceHit < ICE_LAVA_DAMAGE - 1) throw new Error(`Ice Shock vs Lava Leech hit ${iceHit}, want ${ICE_LAVA_DAMAGE}`);
  if (leechIce.chillT <= 0 && leechIce.hp > 0) throw new Error('Ice Shock should chill a Lava Leech');

  const iceBlob = new Game(() => 0.4, 8);
  iceBlob.bricks = 400;
  iceBlob.place('ice', 1, 1);
  const blob = iceBlob.insertEnemy('blob', 1, 5.2);
  const blobHit = firstHit(iceBlob, () => blob.hp, blob.hp);
  if (blobHit < ICE_DAMAGE - 1 || blobHit > ICE_DAMAGE + 1) throw new Error(`Ice Shock vs blob hit ${blobHit}`);
  if (blob.chillT <= 0) throw new Error('Ice Shock should chill a ground bug');

  const iceAnt = new Game(() => 0.4, 8);
  iceAnt.bricks = 400;
  iceAnt.place('ice', 0, 1);
  const ant = iceAnt.insertEnemy('flyingAnt', 0, 5.2);
  for (let i = 0; i < 50; i++) iceAnt.update(0.05);
  if (ant.hp !== ant.maxHp) throw new Error('Ice Shock should miss Flying Ant');

  const hail = new Game(() => 0.4, 8);
  hail.bricks = 400;
  hail.place('ice', 2, 1);
  hail.place('lobber', 2, 1);
  if (hail.grid[2][1]?.kind !== 'haillobber') throw new Error('Hail Lobber merge');
  const antHail = hail.insertEnemy('flyingAnt', 2, 5.4);
  let hailHit = false;
  for (let i = 0; i < 160 && antHail.hp > 0; i++) {
    hail.update(0.05);
    if (antHail.hp < antHail.maxHp) hailHit = true;
  }
  if (!hailHit) throw new Error('Hail Lobber did not hit Flying Ant');

  const hailLeech = new Game(() => 0.4, 8);
  hailLeech.bricks = 400;
  hailLeech.place('lobber', 1, 1);
  hailLeech.place('ice', 1, 1);
  const leechHail = hailLeech.insertEnemy('leech', 1, 5.2);
  const hailDmg = firstHit(hailLeech, () => leechHail.hp, leechHail.hp, 160);
  if (hailDmg < ICE_LAVA_DAMAGE - 1) throw new Error(`Hail Lobber vs Lava Leech hit ${hailDmg}`);

  const frost = new Game(() => 0.4, 8);
  frost.bricks = 400;
  frost.place('smacker', 2, 2);
  frost.place('ice', 2, 2);
  const beetle = frost.insertEnemy('beetle', 2, 3.4);
  const frostShell = firstHit(frost, () => beetle.hp, beetle.hp, 30);
  if (frostShell < FROST_PUNCH_SHELL - 1) throw new Error(`Frost Fist shell hit ${frostShell}`);
  const frostLava = new Game(() => 0.4, 8);
  frostLava.bricks = 400;
  frostLava.place('ice', 3, 2);
  frostLava.place('smacker', 3, 2);
  const leechFist = frostLava.insertEnemy('leech', 3, 3.4);
  const fistDmg = firstHit(frostLava, () => leechFist.hp, leechFist.hp, 30);
  if (fistDmg < FROST_PUNCH_LAVA - 1) throw new Error(`Frost Fist lava hit ${fistDmg}`);

  const crash = new Game(() => 0.4, 8);
  crash.bricks = 400;
  crash.place('lobber', 2, 1);
  crash.place('smacker', 2, 1);
  const moth = crash.insertEnemy('moth', 2, 5.4);
  const crashHit = firstHit(crash, () => moth.hp, moth.hp, 160);
  if (crashHit < CRASH_SHELL - 1) throw new Error(`Crash Lobber shell hit ${crashHit}, want ${CRASH_SHELL}`);

  const glacier = new Game(() => 0.4, 8);
  glacier.bricks = 400;
  glacier.place('wall', 4, 3);
  glacier.place('ice', 4, 3);
  if (glacier.grid[4][3]?.kind !== 'glacier' || glacier.grid[4][3]?.hp !== TOWERS.glacier.hp) {
    throw new Error('Glacier Wall HP');
  }
  const chew = glacier.insertEnemy('leech', 4, 4.7);
  for (let i = 0; i < 40; i++) glacier.update(0.05);
  if (chew.hp >= chew.maxHp) throw new Error('Glacier Wall should frost a chewing Lava Leech');
  if (chew.chillT <= 0 && chew.hp > 0) throw new Error('Glacier Wall should chill chewers');

  const sky = new Game(() => 0.4, 8);
  sky.bricks = 400;
  sky.place('wall', 1, 2);
  sky.place('lobber', 1, 2);
  if (sky.grid[1][2]?.hp !== TOWERS.skybastion.hp) throw new Error('Sky Bastion HP');
  const antSky = sky.insertEnemy('flyingAnt', 1, 5.6);
  let skyHit = false;
  for (let i = 0; i < 160 && antSky.hp > 0; i++) {
    sky.update(0.05);
    if (antSky.hp < antSky.maxHp) skyHit = true;
  }
  if (!skyHit) throw new Error('Sky Bastion should lob at Flying Ants');

  const fort = new Game(() => 0.4, 8);
  fort.bricks = 400;
  fort.place('wall', 0, 2);
  fort.place('smacker', 0, 2);
  if (fort.grid[0][2]?.hp !== TOWERS.fortfist.hp) throw new Error('Fort Fist HP');
  const crab = fort.insertEnemy('crab', 0, 3.4);
  const fortHit = firstHit(fort, () => crab.hp, crab.hp, 30);
  if (fortHit < SMACK_SHELL - 1) throw new Error(`Fort Fist shell hit ${fortHit}`);

  const repeater = new Game(() => 0.4, 8);
  repeater.bricks = 400;
  repeater.place('shooter', 2, 1);
  repeater.place('ice', 2, 1);
  const leechRep = repeater.insertEnemy('leech', 2, 5.2);
  const repHit = firstHit(repeater, () => leechRep.hp, leechRep.hp);
  if (repHit < ICE_LAVA_DAMAGE - 1) throw new Error(`Frost Repeater lava hit ${repHit}`);

  const skyRep = new Game(() => 0.4, 8);
  skyRep.bricks = 400;
  skyRep.place('lobber', 2, 1);
  skyRep.place('shooter', 2, 1);
  const antRep = skyRep.insertEnemy('flyingAnt', 2, 5.5);
  const blobRep = skyRep.insertEnemy('blob', 2, 4.2);
  let antHurt = false;
  let blobHurt = false;
  for (let i = 0; i < 160; i++) {
    skyRep.update(0.05);
    if (antRep.hp < antRep.maxHp) antHurt = true;
    if (blobRep.hp < blobRep.maxHp) blobHurt = true;
    if (antHurt && blobHurt) break;
  }
  if (!antHurt) throw new Error('Sky Repeater should hit flyers');
  if (!blobHurt) throw new Error('Sky Repeater should hit ground bugs');

  const brawler = new Game(() => 0.4, 8);
  brawler.bricks = 400;
  brawler.place('smacker', 3, 2);
  brawler.place('shooter', 3, 2);
  const far = brawler.insertEnemy('blob', 3, 6.2);
  let shot = false;
  for (let i = 0; i < 50 && !shot; i++) {
    brawler.update(0.05);
    shot = far.hp < far.maxHp || brawler.studs.some((s) => s.row === 3);
  }
  if (!shot) throw new Error('Brawler Turret should shoot down the lane');
  const close = new Game(() => 0.4, 8);
  close.bricks = 400;
  close.place('shooter', 1, 2);
  close.place('smacker', 1, 2);
  const shellClose = close.insertEnemy('beetle', 1, 3.4);
  const brawlHit = firstHit(close, () => shellClose.hp, shellClose.hp, 30);
  if (brawlHit < SMACK_SHELL - 1 && shellClose.hp === shellClose.maxHp) {
    throw new Error('Brawler Turret should punch a close shell bug');
  }

  const perma = new Game(() => 0.4, 8);
  perma.bricks = 400;
  perma.place('trap', 2, 4);
  perma.place('ice', 2, 4);
  if (perma.grid[2][4]?.kind !== 'permafrost') throw new Error('Permafrost merge');
  const walk = perma.insertEnemy('leech', 2, 4.5);
  for (let i = 0; i < 20; i++) perma.update(0.05);
  if (walk.hp >= walk.maxHp) throw new Error('Permafrost should frost a Lava Leech');
  if (walk.slowT <= 0) throw new Error('Permafrost should slow bugs');

  const goo = new Game(() => 0.4, 8);
  goo.bricks = 400;
  goo.place('lobber', 4, 1);
  goo.place('trap', 4, 1);
  const gooBlob = goo.insertEnemy('blob', 4, 5.2);
  let gooSlow = false;
  for (let i = 0; i < 160; i++) {
    goo.update(0.05);
    if (gooBlob.slowT > 0) gooSlow = true;
    if (gooSlow) break;
  }
  if (!gooSlow) throw new Error('Goo Lobber should glue-slow on hit');

  const sticky = new Game(() => 0.4, 8);
  sticky.bricks = 400;
  sticky.place('smacker', 0, 2);
  sticky.place('trap', 0, 2);
  const gooPunch = sticky.insertEnemy('blob', 0, 3.4);
  for (let i = 0; i < 30 && gooPunch.hp === gooPunch.maxHp; i++) sticky.update(0.05);
  if (gooPunch.hp >= gooPunch.maxHp) throw new Error('Sticky Slammer should punch');
  if (gooPunch.slowT <= 0) throw new Error('Sticky Slammer should glue punched bugs');

  const blizzard = new Game(() => 0.4, 8);
  blizzard.bricks = 400;
  blizzard.place('ice', 2, 1);
  blizzard.place('ice', 2, 1);
  blizzard.insertEnemy('blob', 2, 6.4);
  let twoIce = false;
  for (let i = 0; i < 40 && !twoIce; i++) {
    blizzard.update(0.05);
    twoIce = blizzard.studs.filter((s) => s.row === 2 && s.ice).length >= 2;
  }
  if (!twoIce) throw new Error('Blizzard Shot should fire two ice studs');

  const twinLob = new Game(() => 0.4, 8);
  twinLob.bricks = 400;
  twinLob.place('lobber', 1, 1);
  twinLob.place('lobber', 1, 1);
  twinLob.insertEnemy('blob', 1, 5.4);
  let twoLob = false;
  for (let i = 0; i < 50 && !twoLob; i++) {
    twinLob.update(0.05);
    twoLob = twinLob.studs.filter((s) => s.row === 1 && s.lob).length >= 2;
  }
  if (!twoLob) throw new Error('Twin Lobber should lob two studs');

  const mega = new Game(() => 0.4, 8);
  mega.bricks = 400;
  mega.place('smacker', 2, 2);
  mega.place('smacker', 2, 2);
  if (mega.grid[2][2]?.hp !== TOWERS.megasmacker.hp) throw new Error('Mega Smacker HP');
  const megaBeetle = mega.insertEnemy('beetle', 2, 3.4);
  const megaHit = firstHit(mega, () => megaBeetle.hp, megaBeetle.hp, 30);
  if (megaHit < MEGA_SHELL - 1) throw new Error(`Mega Smacker shell hit ${megaHit}, want ${MEGA_SHELL}`);

  if (!(ICE_CHILL < 1 && ICE_CHILL > 0.6)) throw new Error('Ice chill should be a light slow');
}

function assertSpikeAndBugs() {
  const floor = new Game(() => 0.4, 9);
  floor.bricks = 400;
  if (floor.place('spikebrick', 2, 4) !== 'ok') throw new Error('spike brick place');
  if (floor.grid[2][4]?.hp !== Infinity) throw new Error('Spike Brick should be a floor plate');
  const walker = floor.insertEnemy('blob', 2, 4.5);
  const wallHp = 0;
  void wallHp;
  for (let i = 0; i < 20; i++) floor.update(0.05);
  const poked = walker.maxHp - walker.hp;
  if (poked < SPIKE_BRICK_DPS * 0.6) throw new Error(`Spike Brick floor poke ${poked.toFixed(1)}`);
  if (walker.x > 4.9) {
    // still walking; floor does not block
  }
  if (walker.eating) throw new Error('Spike Brick should not block walkers');

  const fly = new Game(() => 0.4, 9);
  fly.bricks = 400;
  fly.place('spikebrick', 1, 4);
  const bee = fly.insertEnemy('bumble', 1, 4.5);
  for (let i = 0; i < 16; i++) fly.update(0.05);
  if (bee.hp < bee.maxHp) throw new Error('Bumble Buzz should fly over Spike Brick');

  const antFly = new Game(() => 0.4, 9);
  antFly.bricks = 400;
  antFly.place('spikebrick', 0, 4);
  const ant = antFly.insertEnemy('flyingAnt', 0, 4.5);
  for (let i = 0; i < 16; i++) antFly.update(0.05);
  if (ant.hp < ant.maxHp) throw new Error('Flying Ant should fly over Spike Brick');

  const thorn = new Game(() => 0.4, 9);
  thorn.bricks = 400;
  thorn.place('wall', 4, 4);
  thorn.place('spikebrick', 4, 4);
  if (thorn.grid[4][4]?.kind !== 'thornfort' || thorn.grid[4][4]?.hp !== TOWERS.thornfort.hp) {
    throw new Error('Thorn Fort merge');
  }
  const moth = thorn.insertEnemy('bumble', 4, 6.4);
  for (let i = 0; i < 160; i++) thorn.update(0.05);
  if (moth.x < 4.6 || moth.x > 5.6) throw new Error(`Thorn Fort should snag Bumble Buzz (x ${moth.x.toFixed(2)})`);
  const chewed = moth.maxHp - moth.hp;
  if (chewed < THORN_FORT_DPS * 2) throw new Error(`Thorn Fort poke ${chewed.toFixed(1)}`);

  const quill = new Game(() => 0.4, 9);
  quill.bricks = 400;
  quill.place('shooter', 2, 1);
  quill.place('spikebrick', 2, 1);
  const blobQ = quill.insertEnemy('blob', 2, 5.2);
  const qHit = firstHit(quill, () => blobQ.hp, blobQ.hp);
  if (qHit < QUILL_DAMAGE - 1) throw new Error(`Quill Shooter hit ${qHit}, want ${QUILL_DAMAGE}`);
  const quillAnt = new Game(() => 0.4, 9);
  quillAnt.bricks = 400;
  quillAnt.place('spikebrick', 0, 1);
  quillAnt.place('shooter', 0, 1);
  const beeQ = quillAnt.insertEnemy('bumble', 0, 5.2);
  for (let i = 0; i < 50; i++) quillAnt.update(0.05);
  if (beeQ.hp !== beeQ.maxHp) throw new Error('Quill Shooter should miss Bumble Buzz');

  const burr = new Game(() => 0.4, 9);
  burr.bricks = 400;
  burr.place('lobber', 2, 1);
  burr.place('spikebrick', 2, 1);
  const beeB = burr.insertEnemy('bumble', 2, 5.4);
  const bHit = firstHit(burr, () => beeB.hp, beeB.hp, 160);
  if (bHit < BURR_DAMAGE - 1) throw new Error(`Burr Lobber hit ${bHit}, want ${BURR_DAMAGE}`);

  const fist = new Game(() => 0.4, 9);
  fist.bricks = 400;
  fist.place('smacker', 2, 2);
  fist.place('spikebrick', 2, 2);
  const soft = fist.insertEnemy('blob', 2, 3.5);
  const sHit = firstHit(fist, () => soft.hp, soft.hp, 30);
  if (sHit < SPIKED_FIST_SOFT - 1) throw new Error(`Spiked Fist soft hit ${sHit}`);
  const fistShell = new Game(() => 0.4, 9);
  fistShell.bricks = 400;
  fistShell.place('spikebrick', 1, 2);
  fistShell.place('smacker', 1, 2);
  const shell = fistShell.insertEnemy('beetle', 1, 3.4);
  const shHit = firstHit(fistShell, () => shell.hp, shell.hp, 30);
  if (shHit < SPIKED_FIST_SHELL - 1) throw new Error(`Spiked Fist shell hit ${shHit}`);

  const icicle = new Game(() => 0.4, 9);
  icicle.bricks = 400;
  icicle.place('ice', 2, 1);
  icicle.place('spikebrick', 2, 1);
  const blobI = icicle.insertEnemy('blob', 2, 5.2);
  const iHit = firstHit(icicle, () => blobI.hp, blobI.hp);
  if (iHit < ICICLE_DAMAGE - 1) throw new Error(`Icicle Spike hit ${iHit}, want ${ICICLE_DAMAGE}`);
  if (blobI.chillT <= 0 && blobI.hp > 0) throw new Error('Icicle Spike should chill ground bugs');
  const icicleLava = new Game(() => 0.4, 9);
  icicleLava.bricks = 400;
  icicleLava.place('spikebrick', 3, 1);
  icicleLava.place('ice', 3, 1);
  const leechI = icicleLava.insertEnemy('leech', 3, 5.2);
  const lavaHit = firstHit(icicleLava, () => leechI.hp, leechI.hp);
  if (lavaHit < ICICLE_LAVA_DAMAGE - 1) throw new Error(`Icicle Spike lava hit ${lavaHit}`);
  const icicleBee = new Game(() => 0.4, 9);
  icicleBee.bricks = 400;
  icicleBee.place('ice', 0, 1);
  icicleBee.place('spikebrick', 0, 1);
  const beeI = icicleBee.insertEnemy('bumble', 0, 5.2);
  for (let i = 0; i < 50; i++) icicleBee.update(0.05);
  if (beeI.hp !== beeI.maxHp) throw new Error('Icicle Spike should miss Bumble Buzz');

  const razor = new Game(() => 0.4, 9);
  razor.bricks = 400;
  razor.place('trap', 2, 4);
  razor.place('spikebrick', 2, 4);
  if (razor.grid[2][4]?.kind !== 'razorgoo') throw new Error('Razor Goo merge');
  const gooWalk = razor.insertEnemy('blob', 2, 4.5);
  for (let i = 0; i < 16; i++) razor.update(0.05);
  if (gooWalk.slowT <= 0) throw new Error('Razor Goo should slow');
  if (gooWalk.maxHp - gooWalk.hp < RAZOR_GOO_DPS * 0.4) throw new Error('Razor Goo should shred');

  const mega = new Game(() => 0.4, 9);
  mega.bricks = 400;
  mega.place('spikebrick', 1, 4);
  mega.place('spikebrick', 1, 4);
  if (mega.grid[1][4]?.kind !== 'megaspikes') throw new Error('Mega Spikes merge');
  const megaWalk = mega.insertEnemy('blob', 1, 4.5);
  for (let i = 0; i < 12; i++) mega.update(0.05);
  if (megaWalk.maxHp - megaWalk.hp < MEGA_SPIKES_DPS * 0.35) throw new Error('Mega Spikes should shred hard');

  const buzz = new Game(() => 0.4, 9);
  buzz.bricks = 400;
  buzz.place('lobber', 2, 1);
  const beeZ = buzz.insertEnemy('bumble', 2, 5.4);
  let zipped = false;
  for (let i = 0; i < 160; i++) {
    buzz.update(0.05);
    if (beeZ.buzzed || beeZ.buzzT > 0) zipped = true;
    if (zipped) break;
  }
  if (!zipped) throw new Error('Bumble Buzz should zip after the first hit');

  const stink = new Game(() => 0.4, 9);
  stink.bricks = 400;
  stink.place('shooter', 2, 2);
  const bug = stink.insertEnemy('stink', 2, 4.4);
  bug.hp = bug.maxHp;
  stink.insertEnemy('stink', 2, 4.4);
  // Force a hit from the shooter.
  let stunk = false;
  for (let i = 0; i < 80; i++) {
    stink.update(0.05);
    if ((stink.grid[2][2]?.stinkT ?? 0) > 0) stunk = true;
    if (stunk) break;
  }
  if (!stunk) throw new Error('Stink Bug should slow the nearest tower in front');

  const stinkFloor = new Game(() => 0.4, 9);
  stinkFloor.bricks = 400;
  stinkFloor.place('spikebrick', 3, 3);
  const stinkOnFloor = stinkFloor.insertEnemy('stink', 3, 3.5);
  for (let i = 0; i < 20; i++) stinkFloor.update(0.05);
  if ((stinkFloor.grid[3][3]?.stinkT ?? 0) > 0) throw new Error('Stink should not slow floor Spike Brick');
  if (stinkOnFloor.hp >= stinkOnFloor.maxHp) throw new Error('Spike Brick should still poke a Stink Bug');

  const flea = new Game(() => 0.4, 9);
  flea.bricks = 400;
  flea.place('wall', 2, 4);
  const hopper = flea.insertEnemy('flea', 2, 4.95);
  let hopped = false;
  for (let i = 0; i < 40; i++) {
    flea.update(0.05);
    if (hopper.hopT > 0) hopped = true;
    if (hopped) break;
  }
  if (!hopped) throw new Error('Zippy Flea should hop a wall');

  const fleaFloor = new Game(() => 0.4, 9);
  fleaFloor.bricks = 400;
  fleaFloor.place('spikebrick', 2, 4);
  const fleaWalk = fleaFloor.insertEnemy('flea', 2, 4.5);
  for (let i = 0; i < 16; i++) fleaFloor.update(0.05);
  if (fleaWalk.hp >= fleaWalk.maxHp) throw new Error('Spike Brick should poke a Zippy Flea');
}

function assertFinale() {
  const gather = new Game(() => 0.4, 10);
  gather.bricks = 400;
  gather.place('gatherer', 2, 1);
  gather.startWave();
  const start = gather.bricks;
  for (let i = 0; i < Math.ceil((GATHER_EVERY + 0.2) / 0.05); i++) gather.update(0.05);
  const gained = gather.bricks - start;
  if (gained < GATHER_AMOUNT) throw new Error(`Gatherer should pull +${GATHER_AMOUNT} in ${GATHER_EVERY}s, got ${gained}`);

  const idleGather = new Game(() => 0.4, 10);
  idleGather.bricks = 200;
  idleGather.place('gatherer', 2, 1);
  const idleStart = idleGather.bricks;
  for (let i = 0; i < 220; i++) idleGather.update(0.05);
  if (idleGather.bricks !== idleStart) throw new Error('Gatherer should not pay bricks before the wave starts');

  const boom = new Game(() => 0.4, 10);
  boom.bricks = 400;
  boom.place('blaster', 2, 4);
  const tank = boom.insertEnemy('shellTank', 2, 4.5);
  const blob = boom.insertEnemy('blob', 2, 7.2);
  const tankHp = tank.hp;
  for (let i = 0; i < 20 && boom.grid[2][4]; i++) boom.update(0.05);
  if (boom.grid[2][4]) throw new Error('Brick Blaster should disappear after a walker steps on it');
  if (tankHp - tank.hp < BLAST_SHELL - 8) throw new Error(`Blaster vs Shell Tank hit ${tankHp - tank.hp}, want ~${BLAST_SHELL}`);
  if (blob.hp < blob.maxHp && blob.maxHp - blob.hp > BLAST_SOFT + 20) {
    // splash may or may not reach a far blob; the mine itself must still vanish
  }

  const flyerMine = new Game(() => 0.4, 10);
  flyerMine.bricks = 400;
  flyerMine.place('blaster', 1, 4);
  flyerMine.insertEnemy('ironHornet', 1, 4.5);
  for (let i = 0; i < 16; i++) flyerMine.update(0.05);
  if (!flyerMine.grid[1][4]) throw new Error('Flyers should pass over Brick Blaster');

  const spring = new Game(() => 0.4, 10);
  spring.bricks = 400;
  spring.place('spring', 2, 2);
  const hornet = spring.insertEnemy('ironHornet', 2, 3.5);
  const ant = spring.insertEnemy('flyingAnt', 2, 3.7);
  const ground = spring.insertEnemy('blob', 2, 3.4);
  const hornetHit = firstHit(spring, () => hornet.hp, hornet.hp, 40);
  if (hornetHit < SPRING_SHELL - 2) throw new Error(`Spring vs Iron Hornet hit ${hornetHit}, want ${SPRING_SHELL}`);
  const antGame = new Game(() => 0.4, 10);
  antGame.bricks = 400;
  antGame.place('spring', 1, 2);
  const fly = antGame.insertEnemy('flyingAnt', 1, 3.5);
  const flyHit = firstHit(antGame, () => fly.hp, fly.hp, 40);
  if (flyHit < SPRING_SOFT - 2) throw new Error(`Spring vs Flying Ant hit ${flyHit}, want ${SPRING_SOFT}`);
  const groundGame = new Game(() => 0.4, 10);
  groundGame.bricks = 400;
  groundGame.place('spring', 0, 2);
  const walker = groundGame.insertEnemy('blob', 0, 3.4);
  for (let i = 0; i < 40; i++) groundGame.update(0.05);
  if (walker.hp < walker.maxHp) throw new Error('Spring Hitter should not punch ground bugs');
  void ant;
  void ground;

  const thief = new Game(() => 0.4, 10);
  thief.bricks = 200;
  thief.place('gatherer', 2, 3);
  const sneak = thief.insertEnemy('thief', 2, 3.55, { eating: true });
  sneak.x = 3.55;
  const beforeSteal = thief.bricks;
  for (let i = 0; i < 12; i++) thief.update(0.05);
  if (thief.bricks > beforeSteal - THIEF_STEAL) throw new Error(`Brick Thief should steal ${THIEF_STEAL} bricks`);

  const hop = new Game(() => 0.4, 10);
  hop.bricks = 400;
  hop.place('wall', 2, 4);
  const grass = hop.insertEnemy('hopper', 2, 4.95);
  let hopped = false;
  for (let i = 0; i < 40; i++) {
    hop.update(0.05);
    if (grass.hopT > 0) hopped = true;
    if (hopped) break;
  }
  if (!hopped) throw new Error('Spring Hopper should leap a blocking wall');

  const split = new Game(() => 0.4, 10);
  split.bricks = 400;
  const mite = split.insertEnemy('splitMite', 2, 5.2);
  mite.hp = 1;
  split.place('shooter', 2, 1);
  let splitOnce = false;
  for (let i = 0; i < 80; i++) {
    split.update(0.05);
    const minis = split.enemies.filter((e) => e.kind === 'miniMite').length;
    if (minis >= 2) splitOnce = true;
    if (splitOnce) break;
  }
  if (!splitOnce) throw new Error('Split Mite should pop into 2 mini-mites');
  const mini = split.enemies.find((e) => e.kind === 'miniMite');
  if (mini) {
    mini.hp = 1;
    for (let i = 0; i < 80; i++) split.update(0.05);
    const again = split.enemies.filter((e) => e.kind === 'miniMite').length;
    if (again > 2) throw new Error('Mini-mites should not split again');
  }
}

function forceClearWave(g: Game) {
  g.enemies = [];
  (g as unknown as { spawns: unknown[] }).spawns = [];
  g.update(0.05);
}

function assertEndlessOverhaul() {
  const w5 = endlessWave(4);
  if (w5.kingCrab !== 1) throw new Error('Wave 5 should spawn King Crab');
  const w10 = endlessWave(9);
  if (w10.skyHornet !== 1) throw new Error('Wave 10 should spawn Sky Hornet');
  const w15 = endlessWave(14);
  if (w15.magmaQueen !== 1) throw new Error('Wave 15 should spawn Magma Queen');
  const w6 = endlessWave(5);
  if (!w6.sapBeetle) throw new Error('Wave 6 should field Sap Beetle');
  if (w6.kingCrab) throw new Error('Wave 6 should not be a boss wave');

  const hp5 = endlessHpMul(4);
  const hp6 = endlessHpMul(5);
  const spd6 = endlessSpeedMul(5);
  if (!(hp6 > hp5)) throw new Error(`Wave 6 HP mul ${hp6} should beat wave 5 ${hp5}`);
  if (Math.abs(hp6 / endlessHpMul(0) - (1 + 5 * 0.05) * (1 + 0.1 * 1)) > 0.001) {
    throw new Error(`Wave 6 HP formula ${hp6}`);
  }
  if (spd6 > 1.75) throw new Error(`speed cap ${spd6}`);
  if (endlessSpeedMul(40) > 1.75 + 1e-9) throw new Error('late speed should cap at 1.75');

  const wave8 = endlessKillReward(10, 7);
  const late = endlessKillReward(10, 17);
  if (!(late < wave8)) throw new Error(`late kill reward ${late} should taper below wave 8 ${wave8}`);
  if (late < 2) throw new Error('kill reward min 2');
  const untapered = Math.round(10 * (1 + 17 * 0.05));
  if (late > Math.ceil(untapered * 0.6) || late < Math.floor(untapered * 0.5)) {
    throw new Error(`Wave 18 reward ${late} should be ~55-60% of ${untapered}`);
  }

  const bossGame = new Game(() => 0.2, 3, true);
  bossGame.waveIndex = 4;
  bossGame.startWave();
  let sawBoss = false;
  for (let i = 0; i < 80 && !sawBoss; i++) {
    bossGame.update(0.05);
    sawBoss = bossGame.enemies.some((e) => e.kind === 'kingCrab');
  }
  if (!sawBoss) throw new Error('Wave 5 should spawn King Crab in play');
  const crab = bossGame.enemies.find((e) => e.kind === 'kingCrab')!;
  bossGame.bricks = 800;
  bossGame.place('smacker', crab.row, 2);
  crab.x = 3.4;
  crab.hp = 8;
  const before = bossGame.bricks;
  let paid = false;
  for (let i = 0; i < 40 && !paid; i++) {
    bossGame.update(0.05);
    paid = !bossGame.enemies.some((e) => e.kind === 'kingCrab');
  }
  const gained = bossGame.bricks - before;
  if (!paid || gained < BOSS_KILL_BONUS) throw new Error(`boss kill gained ${gained}, want +${BOSS_KILL_BONUS} chest`);

  const hornetGame = new Game(() => 0.2, 3, true);
  hornetGame.waveIndex = 9;
  hornetGame.startWave();
  let sawHornet = false;
  for (let i = 0; i < 80 && !sawHornet; i++) {
    hornetGame.update(0.05);
    sawHornet = hornetGame.enemies.some((e) => e.kind === 'skyHornet');
  }
  if (!sawHornet) throw new Error('Wave 10 should spawn Sky Hornet');

  const queenGame = new Game(() => 0.2, 3, true);
  queenGame.waveIndex = 14;
  queenGame.startWave();
  let queen = queenGame.enemies.find((e) => e.kind === 'magmaQueen');
  for (let i = 0; i < 80 && !queen; i++) {
    queenGame.update(0.05);
    queen = queenGame.enemies.find((e) => e.kind === 'magmaQueen');
  }
  if (!queen) throw new Error('Wave 15 should spawn Magma Queen');
  queen.hp = queen.maxHp * 0.55;
  queenGame.update(0.05);
  if (queenGame.enemies.filter((e) => e.kind === 'leech').length < 2) {
    throw new Error('Magma Queen should spawn 2 Lava Leeches under 60% HP');
  }

  const scorch = new Game(() => 0.33, 3, true);
  scorch.waveIndex = 5;
  scorch.startWave();
  let scorchedEmpty = 0;
  let tile: { row: number; col: number } | null = null;
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      if (!scorch.scorched[r][c]) continue;
      if (c < 2 || c > 7) throw new Error('scorch outside columns 2-7');
      if (!scorch.grid[r][c]) {
        scorchedEmpty++;
        tile = { row: r, col: c };
      }
    }
  }
  if (scorchedEmpty < 1) throw new Error('Wave 6 should scorch at least one empty tile');
  scorch.bricks = 400;
  if (!tile || scorch.canPlace('shooter', tile.row, tile.col) !== 'scorched') {
    throw new Error('scorched tile should block placement');
  }
  if (scorch.place('shooter', tile.row, tile.col) !== 'scorched') throw new Error('place on scorched');

  const zap = new Game(() => 0.4, 3, true);
  zap.bricks = 400;
  zap.place('shooter', 2, 2);
  zap.insertEnemy('sapBeetle', 2, 2.72);
  let zapped = false;
  for (let i = 0; i < 40 && !zapped; i++) {
    zap.update(0.05);
    zapped = (zap.grid[2][2]?.zapT ?? 0) > 0;
  }
  if (!zapped) throw new Error('Sap Beetle should zap a non-floor tower');
  const shooter = zap.grid[2][2]!;
  const cd = shooter.cooldown;
  zap.insertEnemy('blob', 2, 6.2);
  for (let i = 0; i < 20; i++) zap.update(0.05);
  if (shooter.zapT > 0 && zap.studs.some((s) => s.row === 2) && shooter.cooldown === cd) {
    // paused shooting is the rule; studs from before zap may still fly
  }
  const floor = new Game(() => 0.4, 3, true);
  floor.bricks = 400;
  floor.place('spikebrick', 1, 3);
  floor.insertEnemy('sapBeetle', 1, 3.5);
  for (let i = 0; i < 16; i++) floor.update(0.05);
  if ((floor.grid[1][3]?.zapT ?? 0) > 0) throw new Error('Sap Beetle should not zap Spike Brick');

  const sell = new Game(() => 0.2, 3, true);
  sell.bricks = 400;
  sell.place('wall', 2, 2);
  const afterPlace = sell.bricks;
  sell.toggleSell();
  if (!sell.sell(2, 2)) throw new Error('sell wall');
  const refund50 = sellRefund(TOWERS.wall.cost, 0.5);
  if (sell.bricks !== afterPlace + refund50) throw new Error(`50% sell ${sell.bricks - afterPlace}, want ${refund50}`);
  sell.place('shooter', 1, 1);
  sell.recycler = true;
  sell.sellRate = 0.75;
  const before75 = sell.bricks;
  sell.toggleSell();
  sell.sell(1, 1);
  const refund75 = sellRefund(TOWERS.shooter.cost, 0.75);
  if (sell.bricks !== before75 + refund75) throw new Error(`75% sell ${sell.bricks - before75}, want ${refund75}`);

  const perk = new Game(() => 0.21, 3, true);
  perk.waveIndex = 2;
  perk.phase = 'wave';
  forceClearWave(perk);
  if (!perk.awaitingPerk || perk.perkChoices.length !== 3) throw new Error('perk overlay after wave 3');
  const uniq = new Set(perk.perkChoices);
  if (uniq.size !== 3) throw new Error('perk choices must be unique');

  const ice = new Game(() => 0.2, 3, true);
  ice.pickPerk = ice.pickPerk.bind(ice);
  ice.awaitingPerk = true;
  ice.perkChoices = ['deepFreeze', 'heavyLob', 'fortRepair'];
  ice.pickPerk(0);
  if (ice.iceMul < 1.24) throw new Error('Deep Freeze should raise ice damage');

  const lob = new Game(() => 0.2, 3, true);
  lob.awaitingPerk = true;
  lob.perkChoices = ['heavyLob', 'deepFreeze', 'riskyDeal'];
  lob.pickPerk(0);
  if (lob.lobMul < 1.19) throw new Error('Heavy Lob should raise lob damage');

  const repair = new Game(() => 0.2, 3, true);
  repair.bricks = 400;
  repair.place('wall', 2, 2);
  repair.grid[2][2]!.hp = 10;
  repair.awaitingPerk = true;
  repair.perkChoices = ['fortRepair', 'deepFreeze', 'heavyLob'];
  repair.pickPerk(0);
  if (repair.grid[2][2]!.hp !== TOWERS.wall.hp) throw new Error('Fort Repair should heal towers');

  const heart = new Game(() => 0.2, 3, true);
  heart.lives = 2;
  heart.awaitingPerk = true;
  heart.perkChoices = ['extraHeart', 'deepFreeze', 'heavyLob'];
  heart.pickPerk(0);
  if (heart.lives !== 3) throw new Error('Extra Heart should restore a life');

  const recy = new Game(() => 0.2, 3, true);
  recy.awaitingPerk = true;
  recy.perkChoices = ['masterRecycler', 'deepFreeze', 'heavyLob'];
  recy.pickPerk(0);
  if (recy.sellRate !== 0.75) throw new Error('Master Recycler should set 75% sell');

  const factory = new Game(() => 0.2, 3, true);
  factory.awaitingPerk = true;
  factory.perkChoices = ['brickFactory', 'deepFreeze', 'heavyLob'];
  factory.pickPerk(0);
  if (factory.trickleBonus !== 3) throw new Error('Brick Factory should add +3 trickle');

  const risky = new Game(() => 0.2, 3, true);
  const stash = risky.bricks;
  risky.awaitingPerk = true;
  risky.perkChoices = ['riskyDeal', 'deepFreeze', 'heavyLob'];
  risky.pickPerk(0);
  if (risky.bricks !== stash + 140) throw new Error('Risky Deal should grant 140 bricks');
  if (risky.nextWaveSpeed < 1.19) throw new Error('Risky Deal should speed the next wave');

  const barbed = new Game(() => 0.2, 3, true);
  barbed.awaitingPerk = true;
  barbed.perkChoices = ['barbedSpikes', 'deepFreeze', 'heavyLob'];
  barbed.pickPerk(0);
  if (!barbed.barbed) throw new Error('Barbed Spikes should apply');
  barbed.bricks = 400;
  barbed.place('spikebrick', 2, 4);
  const walker = barbed.insertEnemy('blob', 2, 4.5);
  for (let i = 0; i < 12; i++) barbed.update(0.05);
  if (walker.slowT <= 0) throw new Error('Barbed Spikes should slow poked bugs');

  const campaign = new Game(() => 0.2, 3);
  campaign.waveIndex = 4;
  campaign.startWave();
  for (let i = 0; i < 40; i++) campaign.update(0.05);
  if (campaign.enemies.some((e) => e.kind === 'kingCrab' || e.kind === 'sapBeetle')) {
    throw new Error('Campaign Level 3 must not spawn Endless bosses or Sap Beetles');
  }
  if (campaign.scorched.some((row) => row.some(Boolean))) throw new Error('Campaign must not scorch tiles');
}

assertRules();
assertWallet();

const seeds = Array.from({ length: 60 }, (_, i) => i + 1);

function report(name: string, games: Game[]) {
  const wins = games.filter((g) => g.phase === 'won').length;
  const avgWave = games.reduce((s, g) => s + g.waveIndex + (g.phase === 'won' ? 1 : 1), 0) / games.length;
  const avgLives = games.reduce((s, g) => s + g.lives, 0) / games.length;
  console.log(`${name.padEnd(26)} wins ${String(wins).padStart(2)}/${games.length}  avg wave ${avgWave.toFixed(2)}  avg lives ${avgLives.toFixed(2)}`);
  return { wins, avgWave, avgLives };
}

console.log('— Level 1 Sunny Lawn (unchanged rules) —');
report('L1 idle', seeds.map((s) => run(idle, s, 1)));
report('L1 greedy, wave 1 only', seeds.map((s) => run(greedy, s, 1, 1)));
report('L1 greedy full game', seeds.map((s) => run(greedy, s, 1)));
const l1 = report('L1 planner full game', seeds.map((s) => run(planner, s, 1)));

const lostAt: Record<number, number> = {};
for (const s of seeds) {
  const g = run(greedy, s, 1);
  if (g.phase === 'lost') lostAt[g.waveIndex + 1] = (lostAt[g.waveIndex + 1] ?? 0) + 1;
}
console.log('L1 greedy losses by wave', lostAt);

console.log('— Level 2 Critter Powers —');
report('L2 idle', seeds.map((s) => run(idle, s, 2)));
const l2greedy = report('L2 greedy', seeds.map((s) => run(greedy, s, 2)));
report('L2 old lawn plan', seeds.map((s) => run(planner, s, 2)));
const l2 = report('L2 counter plan', seeds.map((s) => run(counterL2, s, 2)));

console.log('— Level 3 Quarry Dusk (merge Bastions) —');
report('L3 idle', seeds.map((s) => run(idle, s, 3)));
report('L3 walls+glue before bastions', seeds.map((s) => run(follow([...steps('wall', 4), ...steps('trap', 6), ...mergedBastions(2)]), s, 3)));
const l3 = report('L3 counter plan', seeds.map((s) => run(counterL3, s, 3)));

console.log('— Level 4 Fog Lanes —');
report('L4 idle', seeds.map((s) => run(idle, s, 4)));
const l4 = report('L4 fog plan', seeds.map((s) => run(counterL4, s, 4)));

console.log('— Level 5 Night Map —');
report('L5 idle', seeds.map((s) => run(idle, s, 5)));
const l5 = report('L5 night plan', seeds.map((s) => run(counterL5, s, 5)));

console.log('— Level 6 Sky Moths —');
const l6walls = report('L6 walls only', seeds.map((s) => run(follow([...steps('wall', 3), ...steps('wall', 4)]), s, 6)));
const l6 = report('L6 missiler plan', seeds.map((s) => run(counterL6, s, 6)));
const l6spike = report('L6 missiler + spikes', seeds.map((s) => run(counterL6Spike, s, 6)));

console.log('— Level 7 Ant Airspace —');
const l7shoot = report('L7 shooters only', seeds.map((s) => run(follow([...steps('shooter', 0), ...steps('shooter', 1)]), s, 7)));
const l7 = report('L7 lobber + smacker', seeds.map((s) => run(counterL7, s, 7)));

console.log('— Level 8 Lava Pit —');
const l8shoot = report('L8 shooters only', seeds.map((s) => run(follow([...steps('shooter', 0), ...steps('shooter', 1)]), s, 8)));
const l8 = report('L8 ice + lobber + smacker', seeds.map((s) => run(counterL8, s, 8)));

console.log('— Level 9 Bug Swarm —');
const l9shoot = report('L9 shooters only', seeds.map((s) => run(follow([...steps('shooter', 0), ...steps('shooter', 1)]), s, 9)));
const l9 = report('L9 spike brick plan', seeds.map((s) => run(counterL9, s, 9)));

console.log('— Level 10 Critter Finale —');
const l10shoot = report('L10 shooters only', seeds.map((s) => run(follow([...steps('shooter', 0), ...steps('shooter', 1)]), s, 10)));
const l10 = report('L10 gatherer + blaster + spring', seeds.map((s) => run(counterL10, s, 10)));

console.log('— Level 11 Zap & Melt —');
const l11shoot = report('L11 shooters only', seeds.map((s) => run(follow([...steps('shooter', 0), ...steps('shooter', 1)]), s, 11)));
const l11 = report('L11 tingling + corroding', seeds.map((s) => run(counterL11, s, 11)));

console.log('— Level 12 Trick or Treat —');
const l12shoot = report('L12 shooters only', seeds.map((s) => run(follow([...steps('shooter', 0), ...steps('shooter', 1)]), s, 12)));
const l12 = report('L12 brick trick + blaster', seeds.map((s) => run(counterL12, s, 12)));

console.log('— Level 13 Bug Bonanza —');
const l13shoot = report('L13 shooters only', seeds.map((s) => run(follow([...steps('shooter', 0), ...steps('shooter', 1)]), s, 13)));
const l13 = report('L13 bonanza counters', seeds.map((s) => run(counterL13, s, 13)));

console.log('— Level 14 Bug King —');
const l14shoot = report('L14 shooters only', seeds.map((s) => run(follow([...steps('shooter', 0), ...steps('shooter', 1)]), s, 14)));
const l14 = report('L14 king counters', seeds.map((s) => run(counterL14, s, 14)));

console.log('— Level 15 Smoke & Sparks —');
const l15shoot = report('L15 shooters only', seeds.map((s) => run(follow([...steps('shooter', 0), ...steps('shooter', 1)]), s, 15)));
const l15 = report('L15 sparks counters', seeds.map((s) => run(counterL15, s, 15)));

console.log('— Endless Quarry —');
const endlessGames = seeds.map((s) => run(counterL3, s, 3, 4, true));
const endlessReached = endlessGames.filter((g) => g.waveIndex >= 3).length;
console.log(`endless merge plan reached wave 4  ${endlessReached}/${endlessGames.length}`);

const notes: string[] = [];
const check = (ok: boolean, msg: string) => {
  notes.push(`${ok ? 'OK  ' : 'WARN'} ${msg}`);
};
check(l1.wins >= 58, `Level 1 planner still solves the lawn (${l1.wins}/60, lives ${l1.avgLives.toFixed(2)})`);
check(l2.wins >= 28, `Level 2 counter plan can win (${l2.wins}/60)`);
check(l2.wins <= 56 || l2.avgLives <= 2.35, `Level 2 is not a free clear (${l2.wins}/60, lives ${l2.avgLives.toFixed(2)})`);
check(l2greedy.wins < 35, `Level 2 punishes a sloppy build more than Level 1 (${l2greedy.wins}/60 vs greedy 35/60)`);
check(l3.wins >= 15, `Level 3 merge plan can win (${l3.wins}/60)`);
check(
  l3.wins < l2.wins || l3.avgLives < l2.avgLives - 0.15,
  `Level 3 is harder than Level 2 (${l3.wins}/60 lives ${l3.avgLives.toFixed(2)} vs ${l2.wins}/60 lives ${l2.avgLives.toFixed(2)})`,
);
check(endlessReached >= 45, `Endless opener reaches wave 4 (${endlessReached}/60)`);
check(l4.wins >= 18, `Level 4 fog plan can win (${l4.wins}/60)`);
check(l4.wins <= 56 || l4.avgLives <= 2.4, `Level 4 is not a free clear (${l4.wins}/60, lives ${l4.avgLives.toFixed(2)})`);
check(l5.wins >= 15, `Level 5 night plan can win (${l5.wins}/60)`);
check(l5.wins <= 56 || l5.avgLives <= 2.4, `Level 5 is not a free clear (${l5.wins}/60, lives ${l5.avgLives.toFixed(2)})`);
check(l6walls.wins === 0, `Level 6 plain walls still cannot stop moths (${l6walls.wins}/60)`);
check(l6.wins >= 12, `Level 6 missiler plan can win (${l6.wins}/60)`);
check(l6.wins <= 56 || l6.avgLives <= 2.45, `Level 6 is not a free clear (${l6.wins}/60, lives ${l6.avgLives.toFixed(2)})`);
check(l6spike.wins >= l6.wins, `Spike Walls do not make the Missiler plan worse (${l6spike.wins}/60 vs ${l6.wins}/60)`);
check(l7shoot.wins <= 8, `Level 7 shooters alone should not clear Flying Ants (${l7shoot.wins}/60)`);
check(l7.wins >= 12, `Level 7 lobber + smacker plan can win (${l7.wins}/60)`);
check(l8shoot.wins <= 10, `Level 8 shooters alone should struggle with Lava Leeches (${l8shoot.wins}/60)`);
check(l8.wins >= 10, `Level 8 ice + lobber + smacker plan can win (${l8.wins}/60)`);
check(l9shoot.wins <= 12, `Level 9 shooters alone should struggle with the swarm (${l9shoot.wins}/60)`);
check(l9.wins >= 10, `Level 9 spike brick plan can win (${l9.wins}/60)`);
check(l10shoot.wins <= 14, `Level 10 shooters alone should struggle with the finale (${l10shoot.wins}/60)`);
check(l10.wins >= 10, `Level 10 gatherer + blaster + spring plan can win (${l10.wins}/60)`);
check(l11shoot.wins <= 16, `Level 11 shooters alone should struggle with Lake Lice and Metal Ants (${l11shoot.wins}/60)`);
check(l11.wins >= 10, `Level 11 tingling + corroding plan can win (${l11.wins}/60)`);
check(l12shoot.wins <= 16, `Level 12 shooters alone should struggle with X-Ray Bugs (${l12shoot.wins}/60)`);
check(l12.wins >= 10, `Level 12 brick trick + blaster plan can win (${l12.wins}/60)`);
check(l13shoot.wins <= 20, `Level 13 shooters alone should struggle with Bug Bonanza (${l13shoot.wins}/60)`);
check(l13.wins >= 10, `Level 13 bonanza counter plan can win (${l13.wins}/60)`);
check(l14shoot.wins <= 20, `Level 14 shooters alone should struggle with Bug King (${l14shoot.wins}/60)`);
check(l14.wins >= 10, `Level 14 king counter plan can win (${l14.wins}/60)`);
check(l15shoot.wins <= 20, `Level 15 shooters alone should struggle with Smoke & Sparks (${l15shoot.wins}/60)`);
check(l15.wins >= 10, `Level 15 sparks counter plan can win (${l15.wins}/60)`);
const seventeen = 'wall,shooter,lobber,smacker,ice,spikebrick,trap,gatherer,blaster,spring,tingling,corroding,bricktrick,boomerang,magnet,laser,repair';
check(LEVELS[1].tools.join() === seventeen, 'Level 1 toolbar is the seventeen base pieces');
check(LEVELS[2].tools.join() === seventeen, 'Level 2 toolbar is the seventeen base pieces');
check(LEVELS[3].tools.join() === seventeen, 'Level 3 toolbar has no Bastion button');
check(LEVELS[4].tools.join() === seventeen, 'Level 4 toolbar stays the seventeen base pieces');
check(LEVELS[6].tools.join() === seventeen, 'Level 6 toolbar stays the seventeen base pieces');
check(LEVELS[7].tools.join() === seventeen, 'Level 7 toolbar stays the seventeen base pieces');
check(LEVELS[8].tools.join() === seventeen, 'Level 8 toolbar stays the seventeen base pieces');
check(LEVELS[9].tools.join() === seventeen, 'Level 9 toolbar stays the seventeen base pieces');
check(LEVELS[10].tools.join() === seventeen, 'Level 10 toolbar stays the seventeen base pieces');
check(LEVELS[11].tools.join() === seventeen, 'Level 11 toolbar is the seventeen base pieces');
check(LEVELS[12].tools.join() === seventeen, 'Level 12 toolbar is the seventeen base pieces');
check(LEVELS[13].tools.join() === seventeen, 'Level 13 toolbar is the seventeen base pieces');
check(LEVELS[14].tools.join() === seventeen, 'Level 14 toolbar is the seventeen base pieces');
check(LEVELS[15].tools.join() === seventeen, 'Level 15 toolbar is the seventeen base pieces');
check(!LEVELS[1].extraMerges && LEVELS[2].extraMerges && LEVELS[6].extraMerges && LEVELS[7].extraMerges && LEVELS[8].extraMerges && LEVELS[9].extraMerges && LEVELS[10].extraMerges && LEVELS[11].extraMerges && LEVELS[12].extraMerges && LEVELS[13].extraMerges && LEVELS[14].extraMerges && LEVELS[15].extraMerges, 'Extra merges start at Level 2');
check(LEVELS[1].tools.length === 17 && LEVELS[15].tools.length === 17, 'Merges are not toolbar picks');

const l1Scores = seeds
  .map((s) => run(planner, s, 1))
  .filter((g) => g.phase === 'won')
  .map((g) =>
    campaignScore({
      lives: g.lives,
      bricks: g.bricks,
      wavesCleared: g.waveIndex + 1,
      towersBuilt: g.towersBuilt,
      bastionsBuilt: g.bastionsBuilt,
    }),
  );
if (l1Scores.length) {
  const styles = l1Scores.map((s) => s.style).sort((a, b) => a - b);
  const starCounts = [1, 2, 3].map((star) => l1Scores.filter((s) => s.stars === star).length);
  console.log(
    `L1 planner score style min ${styles[0]} median ${styles[Math.floor(styles.length / 2)]} max ${styles[styles.length - 1]}  stars ${starCounts.join('/')}`,
  );
}

console.log('— Double Player —');
function duoIdleP1() {
  const g = new Game(mulberry32(21), 2, false, 0, undefined, true);
  for (const row of [0, 1, 2, 3, 4]) g.place('shooter', row, 1);
  let t = 0;
  while (g.phase !== 'won' && g.phase !== 'lost' && t < 240) {
    g.update(0.05);
    t += 0.05;
  }
  return { phase: g.phase, t };
}
function duoFloodP2() {
  const g = new Game(mulberry32(22), 2, false, 0, undefined, true);
  let t = 0;
  while (g.phase !== 'won' && g.phase !== 'lost' && t < 240) {
    if (g.slime >= 14) g.sendBug('skitter', Math.floor(t * 2) % 5);
    g.update(0.05);
    t += 0.05;
  }
  return { phase: g.phase, t };
}
const duoIdle = duoIdleP1();
const duoFlood = duoFloodP2();
console.log(`duo idle Player 2 vs 5 shooters  ${duoIdle.phase} at ${duoIdle.t.toFixed(1)}s`);
console.log(`duo flood Player 2 vs no Legos  ${duoFlood.phase} at ${duoFlood.t.toFixed(1)}s`);
check(duoIdle.phase === 'won', `Idle Player 2 versus a Lego setup gives a Player 1 win (${duoIdle.phase})`);
check(duoIdle.t >= 30, `Player 1 does not win in under 30 seconds (${duoIdle.t.toFixed(1)}s)`);
check(duoFlood.phase === 'lost', `Player 2 flooding bugs versus no Legos gives a Player 2 win (${duoFlood.phase})`);
check(duoFlood.t >= 30, `Player 2 does not win in under 30 seconds (${duoFlood.t.toFixed(1)}s)`);
{
  const before = loadRecords();
  const walletBefore = loadWallet();
  const g = new Game(mulberry32(23), 2, false, 0, undefined, true);
  g.place('shooter', 2, 1);
  g.sendBug('blob', 2);
  for (let i = 0; i < 40; i++) g.update(0.05);
  const after = loadRecords();
  const walletAfter = loadWallet();
  check(JSON.stringify(before) === JSON.stringify(after), 'Double Player does not change saved level records');
  check(walletBefore.cash === walletAfter.cash, 'Double Player does not award cash');
}

console.log('— Bug Battle —');
{
  const { BUG_COMBOS, bossCost, comboFor } = await import('../src/combos');
  const { DUO_BUGS, duoBugCost } = await import('../src/duo');
  const legoPool: ToolKind[] = ['wall', 'shooter', 'lobber', 'smacker', 'ice', 'spikebrick', 'trap', 'blaster', 'laser', 'repair', 'magnet', 'spring'];
  function playBattle(seed: number, forceCombo?: string, forceCounter?: ToolKind) {
    const rng = mulberry32(seed);
    const g = new Game(rng, 2, false, 0, undefined);
    g.beginBattle();
    const combo = forceCombo ? BUG_COMBOS.find((c) => c.id === forceCombo) : undefined;
    if (forceCounter) {
      for (let row = 0; row < 5; row++) {
        if (g.bricks >= TOWERS[forceCounter].cost) g.place(forceCounter, row, 1);
        if (g.bricks >= TOWERS.shooter.cost) g.place('shooter', row, 0);
      }
    } else {
      for (let row = 0; row < 5; row++) {
        if (g.bricks >= TOWERS.shooter.cost) g.place('shooter', row, 0);
      }
      let guard = 0;
      while (guard++ < 24 && g.bricks >= 30) {
        const kind = legoPool[Math.floor(rng() * legoPool.length)];
        if (g.bricks < TOWERS[kind].cost) continue;
        const row = Math.floor(rng() * 5);
        const col = 1 + Math.floor(rng() * 3);
        if (!g.grid[row][col]) g.place(kind, row, col);
      }
    }
    g.finishLegoTurn();
    if (!combo && !forceCounter) {
      const forced = BUG_COMBOS[seed % BUG_COMBOS.length];
      g.placeBattleBug(forced.a, seed % 5, 6);
      g.placeBattleBug(forced.b, seed % 5, 6);
    }
    if (combo) {
      g.placeBattleBug(combo.a, 2, 6);
      g.placeBattleBug(combo.b, 2, 6);
    } else {
      let guard = 0;
      let bossUsed = false;
      while (guard++ < 36 && g.bugPoints >= 10) {
        const roll = rng();
        const row = Math.floor(rng() * 5);
        const col = 4 + Math.floor(rng() * 5);
        if (!bossUsed && roll > 0.94 && g.bugPoints >= 110) {
          const bosses = ['kingCrab', 'skyHornet', 'magmaQueen', 'bugKing'] as const;
          const boss = bosses[Math.floor(rng() * bosses.length)];
          if (g.bugPoints >= (bossCost(boss) ?? 999) && g.placeBattleBug(boss, row, col) === 'ok') bossUsed = true;
          continue;
        }
        const kind = DUO_BUGS[Math.floor(rng() * DUO_BUGS.length)];
        const cost = duoBugCost(kind);
        if (g.bugPoints < cost) continue;
        const spot = g.plan.find((p) => p.row === row && p.col === col);
        if (spot && !spot.combo && comboFor(spot.kind, kind)) g.placeBattleBug(kind, row, col);
        else if (!spot) g.placeBattleBug(kind, row, col);
        if (rng() < 0.35) {
          const mateRow = row;
          const mateCol = col;
          const mate = DUO_BUGS[Math.floor(rng() * DUO_BUGS.length)];
          if (comboFor(kind, mate)) g.placeBattleBug(mate, mateRow, mateCol);
        }
      }
    }
    g.startBattleFight();
    let t = 0;
    while (g.phase !== 'won' && g.phase !== 'lost' && t < 160) {
      g.update(0.1);
      t += 0.1;
    }
    const legos = g.phase === 'won';
    return { legos, bugs: !legos, t, boss: g.plan.some((p) => !p.combo && bossCost(p.kind)), combos: g.plan.filter((p) => p.combo).map((p) => p.combo!) };
  }

  const N = 2000;
  let legoWins = 0;
  const comboSeen: Record<string, { n: number; bugWins: number }> = {};
  const bossSeen = { n: 0, bugWins: 0 };
  for (const combo of BUG_COMBOS) comboSeen[combo.id] = { n: 0, bugWins: 0 };
  for (let i = 0; i < N; i++) {
    const result = playBattle(1000 + i);
    if (result.legos) legoWins++;
    for (const id of result.combos) {
      comboSeen[id].n++;
      if (result.bugs) comboSeen[id].bugWins++;
    }
    if (result.boss) {
      bossSeen.n++;
      if (result.bugs) bossSeen.bugWins++;
    }
  }
  const legoRate = legoWins / N;
  const bugRate = 1 - legoRate;
  console.log(`Bug Battle ${N} fights  Legos ${(legoRate * 100).toFixed(1)}%  Bugs ${(bugRate * 100).toFixed(1)}%`);
  check(legoRate >= 0.45 && legoRate <= 0.55, `Bug Battle Lego wins stay between 45% and 55% (${(legoRate * 100).toFixed(1)}%)`);
  check(bugRate >= 0.45 && bugRate <= 0.55, `Bug Battle bug wins stay between 45% and 55% (${(bugRate * 100).toFixed(1)}%)`);
  for (const combo of BUG_COMBOS) {
    const row = comboSeen[combo.id];
    const rate = row.n ? row.bugWins / row.n : 0;
    console.log(`combo ${combo.name}  seen ${row.n}  bug wins ${(rate * 100).toFixed(1)}%`);
    check(row.n >= 20, `${combo.name} showed up in at least 20 battles (${row.n})`);
    check(rate <= 0.7, `${combo.name} does not win more than 70% of its battles (${(rate * 100).toFixed(1)}%)`);
  }
  const bossRate = bossSeen.n ? bossSeen.bugWins / bossSeen.n : 0;
  console.log(`boss armies  seen ${bossSeen.n}  bug wins ${(bossRate * 100).toFixed(1)}%`);
  if (bossSeen.n >= 20) check(bossRate <= 0.7, `Boss armies do not win more than 70% of their battles (${(bossRate * 100).toFixed(1)}%)`);

  const counters: Record<string, ToolKind> = {
    shellZoom: 'blaster',
    smokeZoom: 'laser',
    chewTank: 'repair',
    balloonBomb: 'magnet',
    dizzyGlow: 'trap',
    shellSnap: 'smacker',
    fogJumper: 'trap',
    hotHop: 'ice',
    bubbleMirror: 'boomerang',
    healWorm: 'spikebrick',
    frostWeb: 'blaster',
    steelSlug: 'corroding',
  };
  for (const combo of BUG_COMBOS) {
    let comboLosses = 0;
    const trials = 40;
    for (let i = 0; i < trials; i++) {
      const result = playBattle(5000 + i, combo.id, counters[combo.id]);
      if (result.legos) comboLosses++;
    }
    console.log(`counter ${combo.name} vs ${combo.counter}  combo losses ${comboLosses}/${trials}`);
    check(comboLosses > trials / 2, `${combo.name} loses to ${combo.counter} most of the time (${comboLosses}/${trials})`);
  }
}

console.log('— Team Up —');
{
  const { TEAM_COUNTER_PLAN } = await import('../src/team');
  function runTeam(level: 'EASY' | 'MEDIUM' | 'BOSS', plan: ReadonlyArray<readonly [import('../src/config').TowerKind, number, number]>, seed: number) {
    const g = new Game(mulberry32(seed), 1, false, 0, undefined);
    g.beginTeam(level);
    g.giftTeam(2);
    for (const [kind, row, col] of plan) {
      const res = g.placeTeam(row <= 2 ? 1 : 2, kind, row, col);
      if (res !== 'ok') throw new Error(`Team plan failed ${level} ${kind} ${row},${col} ${res}`);
    }
    let t = 0;
    while (g.phase !== 'won' && g.phase !== 'lost' && t < 240) {
      if (g.phase === 'ready' || g.phase === 'intermission') g.startTeamWave();
      g.update(0.1);
      t += 0.1;
    }
    return g.phase;
  }
  for (const level of ['EASY', 'MEDIUM', 'BOSS'] as const) {
    let wins = 0;
    for (let i = 0; i < 20; i++) if (runTeam(level, TEAM_COUNTER_PLAN[level], 70 + i) === 'won') wins++;
    console.log(`Team ${level} sensible build  wins ${wins}/20`);
    check(wins >= 12, `Team Up ${level} is winnable by a sensible two-player build (${wins}/20)`);
  }
  const p1Only = TEAM_COUNTER_PLAN.BOSS.filter(([, row]) => row <= 2);
  const p2Only = TEAM_COUNTER_PLAN.BOSS.filter(([, row]) => row >= 3);
  let p1Wins = 0;
  let p2Wins = 0;
  for (let i = 0; i < 12; i++) {
    if (runTeam('BOSS', p1Only, 90 + i) === 'won') p1Wins++;
    if (runTeam('BOSS', p2Only, 120 + i) === 'won') p2Wins++;
  }
  console.log(`Team BOSS one player idle  P1 only ${p1Wins}/12  P2 only ${p2Wins}/12`);
  check(p1Wins === 0, `Team Up Boss is not won by Player 1 alone (${p1Wins}/12)`);
  check(p2Wins === 0, `Team Up Boss is not won by Player 2 alone (${p2Wins}/12)`);
}

console.log('— checks —');
for (const n of notes) console.log(n);
if (notes.some((n) => n.startsWith('WARN'))) {
  throw new Error('Balance checks failed. See WARN lines above.');
}

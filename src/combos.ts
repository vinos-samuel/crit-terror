import type { EnemyKind } from './config';

/** Shared Bug Battle budget. Same number for the Lego side and the bug side. */
export const BATTLE_BUDGET = 300;

/** Left lawn columns are the Lego half. Right columns are the bug half. 9 columns cannot split evenly. */
export const LEGO_COLS = 4;

export interface BugCombo {
  id: string;
  name: string;
  a: EnemyKind;
  b: EnemyKind;
  does: string;
  counter: string;
  cost: number;
  /** Sprite used as the combo silhouette. The other bug is painted onto it. */
  base: EnemyKind;
}

/**
 * Proposed combos for the Bug Battle mockup. Regular bugs only.
 * Cost is the two current duo bug costs, plus a small combo fee.
 */
export const BUG_COMBOS: readonly BugCombo[] = [
  {
    id: 'shellZoom',
    name: 'Shell Zoom',
    a: 'beetle',
    b: 'roller',
    does: 'A fast runner wearing a hard shell.',
    counter: 'Brick Blaster',
    cost: 38,
    base: 'beetle',
  },
  {
    id: 'smokeZoom',
    name: 'Smoke Zoom',
    a: 'smokeBug',
    b: 'roller',
    does: 'A fast runner that puffs smoke over its row.',
    counter: 'Laser Brick',
    cost: 36,
    base: 'smokeBug',
  },
  {
    id: 'chewTank',
    name: 'Chew Tank',
    a: 'termite',
    b: 'shellTank',
    does: 'A slow tank that chews Legos super fast.',
    counter: 'Repair Brick',
    cost: 58,
    base: 'shellTank',
  },
  {
    id: 'balloonBomb',
    name: 'Balloon Bomb',
    a: 'balloonBug',
    b: 'bombBeetle',
    does: 'Floats over Legos, then pops and hurts the ones nearby.',
    counter: 'Magnet Brick',
    cost: 50,
    base: 'balloonBug',
  },
  {
    id: 'dizzyGlow',
    name: 'Dizzy Glow',
    a: 'dizzyDragonfly',
    b: 'glowWorm',
    does: 'Zigzags between rows and speeds up nearby bugs.',
    counter: 'Glue Trap',
    cost: 42,
    base: 'dizzyDragonfly',
  },
  {
    id: 'shellSnap',
    name: 'Shell Snap',
    a: 'shellSnail',
    b: 'ramRhino',
    does: 'Charges, then hides in a hard shell when hit.',
    counter: 'Smacker',
    cost: 54,
    base: 'shellSnail',
  },
  {
    id: 'fogJumper',
    name: 'Fog Jumper',
    a: 'wisp',
    b: 'hopper',
    does: 'Hops over walls and hides in fog.',
    counter: 'Glue Trap',
    cost: 30,
    base: 'wisp',
  },
  {
    id: 'hotHop',
    name: 'Hot Hop',
    a: 'leech',
    b: 'flea',
    does: 'A tiny hopper in a molten coat.',
    counter: 'Ice Shock',
    cost: 38,
    base: 'leech',
  },
  {
    id: 'bubbleMirror',
    name: 'Bubble Mirror',
    a: 'mirrorBeetle',
    b: 'bubbleBug',
    does: 'Bubbles soak hits, and straight shots can bounce.',
    counter: 'Boomerang Brick',
    cost: 52,
    base: 'bubbleBug',
  },
  {
    id: 'healWorm',
    name: 'Heal Worm',
    a: 'tunnelWorm',
    b: 'medicMoth',
    does: 'Burrows under the first Lego and heals nearby bugs.',
    counter: 'Spike Brick',
    cost: 44,
    base: 'tunnelWorm',
  },
  {
    id: 'frostWeb',
    name: 'Frost Web',
    a: 'snowBeetle',
    b: 'webSpider',
    does: 'Freezes the Lego in front and wraps it in web.',
    counter: 'Brick Blaster',
    cost: 50,
    base: 'webSpider',
  },
  {
    id: 'steelSlug',
    name: 'Steel Slug',
    a: 'metalAnt',
    b: 'glueSlug',
    does: 'Steel armor, and it heals on sticky traps.',
    counter: 'Corroding Stud',
    cost: 60,
    base: 'glueSlug',
  },
];

export const BOSS_COSTS: ReadonlyArray<{ kind: EnemyKind; name: string; cost: number; why: string }> = [
  { kind: 'kingCrab', name: 'King Crab', cost: 110, why: 'Slow shell boss. Brick Blaster or Smacker cracks it.' },
  { kind: 'skyHornet', name: 'Sky Hornet', cost: 120, why: 'Flying boss. Lobber, Spring Hitter, or Spike Wall hits it.' },
  { kind: 'magmaQueen', name: 'Magma Queen', cost: 120, why: 'Molten boss. Ice Shock cools her.' },
  { kind: 'bugKing', name: 'Bug King', cost: 130, why: 'Calls small bugs and wears a crown. Smacker cracks the crown.' },
];

export function comboById(id: string): BugCombo | undefined {
  return BUG_COMBOS.find((combo) => combo.id === id);
}

export function comboFor(a: EnemyKind, b: EnemyKind): BugCombo | undefined {
  return BUG_COMBOS.find((combo) => (combo.a === a && combo.b === b) || (combo.a === b && combo.b === a));
}

/** The other bug that turns this one into a combo. Bosses have none. */
export function comboMate(kind: EnemyKind): EnemyKind | null {
  const combo = BUG_COMBOS.find((item) => item.a === kind || item.b === kind);
  if (!combo) return null;
  return combo.a === kind ? combo.b : combo.a;
}

export function bossCost(kind: EnemyKind): number | undefined {
  return BOSS_COSTS.find((boss) => boss.kind === kind)?.cost;
}

export function isBattleBoss(kind: EnemyKind): boolean {
  return BOSS_COSTS.some((boss) => boss.kind === kind);
}

/** Bug Battle march speed. Tuned with HP so each side wins about half the time. */
export const BATTLE_SPEED_MUL = 0.48;
/** Bug Battle HP scale for regular bugs, combos, and bosses. */
export const BATTLE_HP_MUL = 0.475;

/** Extra HP scale for combos that were winning too often. */
export const COMBO_HP_MUL: Record<string, number> = {
  chewTank: 0.62,
  smokeZoom: 0.7,
  bubbleMirror: 0.72,
  frostWeb: 0.78,
  steelSlug: 0.74,
  shellZoom: 0.9,
};

export const BATTLE_BUGS_PER_PAGE = 8;

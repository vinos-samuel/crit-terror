import { START_LIVES, type EnemyKind } from './config';

/** 1-based wave number from the 0-based `waveIndex`. */
export function endlessWaveNumber(waveIndex: number): number {
  return Math.max(1, waveIndex + 1);
}

export function isBossWave(waveIndex: number): boolean {
  return endlessWaveNumber(waveIndex) % 5 === 0;
}

export function bossKindForWave(waveIndex: number): EnemyKind | null {
  if (!isBossWave(waveIndex)) return null;
  const cycle = Math.floor(endlessWaveNumber(waveIndex) / 5 - 1) % 4;
  if (cycle === 0) return 'kingCrab';
  if (cycle === 1) return 'skyHornet';
  if (cycle === 2) return 'magmaQueen';
  return 'bugKing';
}

export function isBossKind(kind: EnemyKind): boolean {
  return kind === 'kingCrab' || kind === 'skyHornet' || kind === 'magmaQueen' || kind === 'bugKing';
}

export function isEndlessOnlyKind(kind: EnemyKind): boolean {
  return kind === 'kingCrab' || kind === 'skyHornet' || kind === 'magmaQueen' || kind === 'sapBeetle';
}

/**
 * Existing Endless HP ramp (from wave 2), then the Wave 6+ safety net:
 * `+10%` per wave after wave 5, stacked so later waves never get easier.
 */
export function endlessHpMul(waveIndex: number): number {
  const n = Math.max(0, waveIndex);
  const early = n === 0 ? 1 : 1 + n * 0.05;
  if (n < 5) return early;
  const wave = n + 1;
  return early * (1 + 0.1 * (wave - 5));
}

/**
 * Existing Endless speed ramp, then Wave 6+ `+3%` per wave after wave 5,
 * capped at 1.75 so bugs stay readable.
 */
export function endlessSpeedMul(waveIndex: number): number {
  const n = Math.max(0, waveIndex);
  const early = n === 0 ? 1 : 1 + Math.min(0.22, n * 0.012);
  if (n < 5) return early;
  const wave = n + 1;
  const extra = Math.min(1.75, 1 + 0.03 * (wave - 5));
  return Math.min(1.75, early * extra);
}

export function endlessDpsMul(waveIndex: number): number {
  const n = Math.max(0, waveIndex);
  return n === 0 ? 1 : 1 + n * 0.03;
}

/** Kill bricks. Endless already bumps rewards; after wave 8 they taper, min 2. */
export function endlessKillReward(baseReward: number, waveIndex: number): number {
  const n = Math.max(0, waveIndex);
  const scaled = n === 0 ? baseReward : Math.round(baseReward * (1 + n * 0.05));
  const wave = n + 1;
  if (wave <= 8) return Math.max(2, scaled);
  const t = Math.min(1, (wave - 8) / 10);
  const mul = 1 - t * 0.45;
  return Math.max(2, Math.floor(scaled * mul));
}

export function endlessScalingActive(waveIndex: number): boolean {
  return waveIndex >= 5;
}

export const BOSS_KILL_BONUS = 100;
export const SAP_ZAP_DUR = 4;
export const PERK_EVERY = 3;
export const SELL_RATE = 0.5;
export const SELL_RATE_RECYCLER = 0.75;
export const RISKY_BRICKS = 140;
export const RISKY_SPEED = 1.2;
export const BRICK_FACTORY_BONUS = 3;
export const ICE_PERK_MUL = 1.25;
export const LOB_PERK_MUL = 1.2;
export const BARBED_SLOW = 0.62;
export const BARBED_SLOW_DUR = 0.85;
export const MAX_HEARTS = START_LIVES;

export type PerkId =
  | 'deepFreeze'
  | 'barbedSpikes'
  | 'fortRepair'
  | 'heavyLob'
  | 'extraHeart'
  | 'masterRecycler'
  | 'brickFactory'
  | 'riskyDeal';

export interface PerkDef {
  id: PerkId;
  name: string;
  blurb: string;
  unique?: boolean;
}

export const PERKS: Record<PerkId, PerkDef> = {
  deepFreeze: { id: 'deepFreeze', name: 'Deep Freeze', blurb: '+25% damage for Ice Shock and ice merges' },
  barbedSpikes: { id: 'barbedSpikes', name: 'Barbed Spikes', blurb: 'Spike floors and Thorn Fort briefly slow bugs' },
  fortRepair: { id: 'fortRepair', name: 'Fort Repair', blurb: 'Repair every tower on the board to full HP' },
  heavyLob: { id: 'heavyLob', name: 'Heavy Lob', blurb: '+20% damage for Stud Lobber and lobber merges' },
  extraHeart: { id: 'extraHeart', name: 'Extra Heart', blurb: 'Restore +1 Fort Heart, up to 3', unique: true },
  masterRecycler: { id: 'masterRecycler', name: 'Master Recycler', blurb: 'Sell refund rises from 50% to 75%', unique: true },
  brickFactory: { id: 'brickFactory', name: 'Brick Factory', blurb: 'Brick trickle gives +3 extra bricks' },
  riskyDeal: { id: 'riskyDeal', name: 'Risky Deal', blurb: '+140 bricks now. Next wave moves 20% faster' },
};

export const PERK_POOL: PerkId[] = [
  'deepFreeze',
  'barbedSpikes',
  'fortRepair',
  'heavyLob',
  'extraHeart',
  'masterRecycler',
  'brickFactory',
  'riskyDeal',
];

export function perkWaveDue(clearedWaveIndex: number): boolean {
  return endlessWaveNumber(clearedWaveIndex) % PERK_EVERY === 0;
}

export function drawPerks(
  rng: () => number,
  opts: { lives: number; recycler: boolean },
): PerkId[] {
  const pool = PERK_POOL.filter((id) => {
    if (id === 'extraHeart' && opts.lives >= MAX_HEARTS) return false;
    if (id === 'masterRecycler' && opts.recycler) return false;
    return true;
  });
  const bag = [...pool];
  for (let i = bag.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [bag[i], bag[j]] = [bag[j], bag[i]];
  }
  return bag.slice(0, 3);
}

export function sellRefund(cost: number, rate: number): number {
  return Math.max(1, Math.floor(cost * rate));
}

export const BOSS_LABEL: Record<'kingCrab' | 'skyHornet' | 'magmaQueen' | 'bugKing', string> = {
  kingCrab: 'King Crab',
  skyHornet: 'Sky Hornet',
  magmaQueen: 'Magma Queen',
  bugKing: 'Bug King',
};

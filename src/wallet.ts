import {
  GATHER_AMOUNT,
  GLUE_SLOW,
  JACKPOT_BRICKS,
  MEGA_GATHER_AMOUNT,
  TOWERS,
  TURBO_GATHER_AMOUNT,
  isGatherKind,
  isToolKind,
  mergeParents,
  tripleParents,
  type ToolKind,
  type TowerKind,
} from './config';

/** Persistent cash awarded after every cleared wave. */
export const WAVE_CASH = 50;
export const MAX_LEGO_LEVEL = 5;
export const START_CASH = 0;
export const START_LEGO_LEVEL = 1;

const STORAGE_KEY = 'crit-terror.wallet.v1';

export type LegoLevels = Record<ToolKind, number>;

export interface Wallet {
  cash: number;
  levels: LegoLevels;
}

export const BASE_LEGOS: readonly ToolKind[] = [
  'wall',
  'shooter',
  'lobber',
  'smacker',
  'ice',
  'spikebrick',
  'trap',
  'gatherer',
  'blaster',
  'spring',
  'tingling',
  'corroding',
  'bricktrick',
  'boomerang',
  'magnet',
  'laser',
  'repair',
];

export function defaultLevels(): LegoLevels {
  return {
    wall: 1,
    shooter: 1,
    lobber: 1,
    smacker: 1,
    ice: 1,
    spikebrick: 1,
    trap: 1,
    gatherer: 1,
    blaster: 1,
    spring: 1,
    tingling: 1,
    corroding: 1,
    bricktrick: 1,
    boomerang: 1,
    magnet: 1,
    laser: 1,
    repair: 1,
  };
}

export function emptyWallet(): Wallet {
  return { cash: START_CASH, levels: defaultLevels() };
}

/** Cost to raise a Lego from `currentLevel` to the next level. */
export function upgradeCost(currentLevel: number): number {
  const level = clampLevel(currentLevel);
  if (level >= MAX_LEGO_LEVEL) return 0;
  return 100 + (level - 1) * 50;
}

export function clampLevel(n: number): number {
  if (!Number.isFinite(n)) return START_LEGO_LEVEL;
  return Math.max(START_LEGO_LEVEL, Math.min(MAX_LEGO_LEVEL, Math.floor(n)));
}

export function legoLevel(levels: LegoLevels, kind: ToolKind): number {
  return clampLevel(levels[kind] ?? START_LEGO_LEVEL);
}

/** bonus = level - 1, max 4 at LVL 5. Two-Lego merges average two parents. Triples average three. */
export function upgradeBonus(kind: TowerKind, levels: LegoLevels): number {
  if (isToolKind(kind)) return legoLevel(levels, kind) - 1;
  const triple = tripleParents(kind);
  if (triple) {
    return (
      ((legoLevel(levels, triple[0]) - 1) + (legoLevel(levels, triple[1]) - 1) + (legoLevel(levels, triple[2]) - 1)) / 3
    );
  }
  const parents = mergeParents(kind);
  if (!parents) return 0;
  return ((legoLevel(levels, parents[0]) - 1) + (legoLevel(levels, parents[1]) - 1)) / 2;
}

/** Damage and HP multiplier. LVL 1 is exactly 1. */
export function statMul(kind: TowerKind, levels: LegoLevels): number {
  return 1 + 0.2 * upgradeBonus(kind, levels);
}

export function scaledHp(kind: TowerKind, levels: LegoLevels): number {
  const base = TOWERS[kind].hp;
  if (!Number.isFinite(base)) return base;
  return Math.round(base * statMul(kind, levels));
}

export function gatherBonus(levels: LegoLevels): number {
  return 3 * (legoLevel(levels, 'gatherer') - 1);
}

export function gatherAmount(kind: TowerKind, levels: LegoLevels): number {
  if (!isGatherKind(kind)) return 0;
  const base =
    kind === 'megagatherer' ? MEGA_GATHER_AMOUNT : kind === 'turbogatherer' ? TURBO_GATHER_AMOUNT : GATHER_AMOUNT;
  return base + gatherBonus(levels);
}

export function jackpotAmount(levels: LegoLevels): number {
  return JACKPOT_BRICKS + gatherBonus(levels);
}

/** Glue Trap slow. Lower is stickier. LVL 1 stays at the current 0.4. */
export function trapSlow(kind: TowerKind, levels: LegoLevels): number {
  const bonus = kind === 'trap' ? legoLevel(levels, 'trap') - 1 : upgradeBonus(kind, levels);
  return Math.max(0.18, GLUE_SLOW - 0.04 * bonus);
}

/** Extra chip on a Glue Trap. Zero at LVL 1 so campaign balance stays put. */
export function trapChipDps(kind: TowerKind, levels: LegoLevels): number {
  if (kind !== 'trap') return 0;
  return 2 * (legoLevel(levels, 'trap') - 1);
}

export function displayLevel(kind: TowerKind, levels: LegoLevels): number {
  const bonus = upgradeBonus(kind, levels);
  if (bonus <= 0) return 1;
  return Math.min(MAX_LEGO_LEVEL, Math.max(2, Math.round(1 + bonus)));
}

export function upgradeNote(kind: ToolKind, levels: LegoLevels): string {
  const level = legoLevel(levels, kind);
  const bonus = level - 1;
  if (bonus <= 0) return 'LVL 1 stats match the lawn';
  if (kind === 'gatherer') return `+${GATHER_AMOUNT + gatherBonus(levels)} BRICKS/DROP`;
  if (kind === 'trap') return `stickier glue + ${trapChipDps(kind, levels)} chip/s`;
  const pct = Math.round(bonus * 20);
  return `+${pct}% DMG & HP`;
}

export function cheapestUpgrade(wallet: Wallet): number | null {
  let best: number | null = null;
  for (const kind of BASE_LEGOS) {
    const level = legoLevel(wallet.levels, kind);
    if (level >= MAX_LEGO_LEVEL) continue;
    const cost = upgradeCost(level);
    if (best === null || cost < best) best = cost;
  }
  return best;
}

export function canAffordUpgrade(wallet: Wallet): boolean {
  const cost = cheapestUpgrade(wallet);
  return cost !== null && wallet.cash >= cost;
}

function readLevels(raw: unknown): LegoLevels {
  const levels = defaultLevels();
  if (!raw || typeof raw !== 'object') return levels;
  const src = raw as Partial<Record<ToolKind, unknown>>;
  for (const kind of BASE_LEGOS) {
    const n = src[kind];
    if (typeof n === 'number') levels[kind] = clampLevel(n);
  }
  return levels;
}

export function loadWallet(): Wallet {
  try {
    if (typeof localStorage === 'undefined') return emptyWallet();
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyWallet();
    const data = JSON.parse(raw) as Partial<Wallet>;
    const cash = typeof data.cash === 'number' && Number.isFinite(data.cash) ? Math.max(0, Math.floor(data.cash)) : START_CASH;
    return { cash, levels: readLevels(data.levels) };
  } catch {
    return emptyWallet();
  }
}

export function saveWallet(wallet: Wallet) {
  try {
    if (typeof localStorage === 'undefined') return;
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        cash: Math.max(0, Math.floor(wallet.cash)),
        levels: readLevels(wallet.levels),
      }),
    );
  } catch {
    // Private mode still keeps this session's cash in memory.
  }
}

export function awardWaveCash(wallet: Wallet): Wallet {
  const next: Wallet = { cash: wallet.cash + WAVE_CASH, levels: { ...wallet.levels } };
  saveWallet(next);
  return next;
}

export function tryUpgrade(wallet: Wallet, kind: ToolKind): { wallet: Wallet; ok: boolean; cost: number } {
  const level = legoLevel(wallet.levels, kind);
  const cost = upgradeCost(level);
  if (level >= MAX_LEGO_LEVEL || cost <= 0 || wallet.cash < cost) {
    return { wallet, ok: false, cost };
  }
  const next: Wallet = {
    cash: wallet.cash - cost,
    levels: { ...wallet.levels, [kind]: level + 1 },
  };
  saveWallet(next);
  return { wallet: next, ok: true, cost };
}

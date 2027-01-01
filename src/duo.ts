import { CRITTER_ORDER, ENEMIES, type EnemyKind } from './config';

const BOSSES: readonly EnemyKind[] = ['kingCrab', 'skyHornet', 'magmaQueen', 'bugKing'];

/** Regular bugs Player 2 can send. Bosses and Mini Mites stay out. */
export const DUO_BUGS: readonly EnemyKind[] = [...CRITTER_ORDER.filter((kind) => !BOSSES.includes(kind)), 'sapBeetle'];

export const DUO_BUGS_PER_PAGE = 3;
export const DUO_BUG_PAGES = Math.ceil(DUO_BUGS.length / DUO_BUGS_PER_PAGE);

export const DUO_HOUSE_HP = 3400;
export const DUO_START_BRICKS = 220;
export const DUO_START_SLIME = 36;
export const DUO_SLIME_MAX = 90;
export const DUO_SLIME_RATE = 7.2;
export const DUO_BRICK_EVERY = 2.2;
export const DUO_BRICK_AMOUNT = 8;
/** Slow bugs so even the fastest runner needs more than 30s to cross an empty lawn. */
export const DUO_SPEED_MUL = 0.2;
export const DUO_SEND_GAP = 0.55;
export const DUO_ROW_GAP = 2.1;
export const DUO_HOUSE_STUD = 22;
export const DUO_HOUSE_MISSILE = 30;
export const DUO_HOUSE_LOB = 24;
export const DUO_HOUSE_BOOM = 18;
export const DUO_HOUSE_PUNCH = 16;

const COST: Partial<Record<EnemyKind, number>> = {
  blob: 10,
  roller: 12,
  flea: 12,
  wisp: 12,
  skitter: 14,
  pogo: 14,
  hopper: 14,
  thief: 16,
  bumble: 16,
  flyingAnt: 16,
  splitMite: 16,
  sapBeetle: 16,
  rocketRoach: 18,
  medicMoth: 18,
  stink: 18,
  bubbleBug: 20,
  moth: 20,
  tunnelWorm: 20,
  leech: 22,
  beetle: 22,
  lakeLice: 22,
  ironHornet: 22,
  crab: 24,
  xray: 24,
  mirrorBeetle: 26,
  shellTank: 30,
  metalAnt: 32,
  snowBeetle: 24,
  webSpider: 20,
  ghostGnat: 16,
  glueSlug: 22,
  ramRhino: 26,
  termite: 22,
  smokeBug: 20,
  balloonBug: 20,
  bombBeetle: 24,
  dizzyDragonfly: 18,
  shellSnail: 22,
  glowWorm: 20,
};

export function duoBugCost(kind: EnemyKind): number {
  return COST[kind] ?? 18;
}

export function isDuoBug(kind: EnemyKind): boolean {
  return (DUO_BUGS as readonly string[]).includes(kind);
}

export function duoBugsOnPage(page: number): EnemyKind[] {
  const start = ((page % DUO_BUG_PAGES) + DUO_BUG_PAGES) % DUO_BUG_PAGES;
  return DUO_BUGS.slice(start * DUO_BUGS_PER_PAGE, start * DUO_BUGS_PER_PAGE + DUO_BUGS_PER_PAGE);
}

export function nextDuoBugPage(page: number): number {
  return (page + 1) % DUO_BUG_PAGES;
}

export function duoBugLabel(kind: EnemyKind): string {
  return ENEMIES[kind].label;
}

/** Bug Battle picker: every regular duo bug, then the four bosses. */
export const BATTLE_PICKS: readonly EnemyKind[] = [...DUO_BUGS, 'kingCrab', 'skyHornet', 'magmaQueen', 'bugKing'];
/** 8 cards a page keeps every bug within 5 flips. */
export const BATTLE_BUGS_PER_PAGE = 8;
export const BATTLE_PICK_PAGES = Math.ceil(BATTLE_PICKS.length / BATTLE_BUGS_PER_PAGE);

export function battleBugsOnPage(page: number): EnemyKind[] {
  const start = ((page % BATTLE_PICK_PAGES) + BATTLE_PICK_PAGES) % BATTLE_PICK_PAGES;
  return BATTLE_PICKS.slice(start * BATTLE_BUGS_PER_PAGE, start * BATTLE_BUGS_PER_PAGE + BATTLE_BUGS_PER_PAGE);
}

export function nextBattleBugPage(page: number): number {
  return (page + 1) % BATTLE_PICK_PAGES;
}

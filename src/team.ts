import type { EnemyKind, TowerKind } from './config';

export type TeamLevel = 'EASY' | 'MEDIUM' | 'BOSS';

export interface TeamSpawn {
  t: number;
  kind: EnemyKind;
  row: number;
}

export const TEAM_START_P1 = 140;
export const TEAM_START_P2 = 160;
export const TEAM_GIFT = 20;

/** Computer waves for Team Up. Boss waves always use both row bands. */
export const TEAM_WAVES: Record<TeamLevel, TeamSpawn[][]> = {
  EASY: [
    [
      { t: 0.6, kind: 'blob', row: 0 },
      { t: 1.8, kind: 'blob', row: 3 },
      { t: 3.0, kind: 'blob', row: 1 },
      { t: 4.4, kind: 'blob', row: 4 },
    ],
    [
      { t: 0.6, kind: 'blob', row: 2 },
      { t: 1.8, kind: 'roller', row: 4 },
      { t: 3.2, kind: 'beetle', row: 0 },
      { t: 4.6, kind: 'blob', row: 3 },
    ],
  ],
  MEDIUM: [
    [
      { t: 0.5, kind: 'beetle', row: 0 },
      { t: 1.6, kind: 'hopper', row: 3 },
      { t: 2.8, kind: 'blob', row: 1 },
      { t: 4.0, kind: 'roller', row: 4 },
      { t: 5.2, kind: 'beetle', row: 2 },
    ],
    [
      { t: 0.5, kind: 'wisp', row: 1 },
      { t: 1.8, kind: 'beetle', row: 4 },
      { t: 3.0, kind: 'hopper', row: 0 },
      { t: 4.2, kind: 'blob', row: 3 },
      { t: 5.4, kind: 'roller', row: 2 },
    ],
  ],
  BOSS: [
    [
      { t: 0.5, kind: 'blob', row: 0 },
      { t: 1.6, kind: 'beetle', row: 4 },
      { t: 2.8, kind: 'hopper', row: 2 },
      { t: 4.0, kind: 'smokeBug', row: 1 },
      { t: 5.2, kind: 'blob', row: 3 },
    ],
    [
      { t: 0.5, kind: 'shellSnail', row: 1 },
      { t: 1.8, kind: 'blob', row: 3 },
      { t: 3.0, kind: 'beetle', row: 0 },
      { t: 4.2, kind: 'blob', row: 4 },
      { t: 5.4, kind: 'roller', row: 2 },
    ],
    [
      { t: 0.6, kind: 'bugKing', row: 2 },
      { t: 1.8, kind: 'blob', row: 0 },
      { t: 1.8, kind: 'beetle', row: 4 },
      { t: 3.2, kind: 'blob', row: 1 },
      { t: 3.2, kind: 'blob', row: 3 },
    ],
  ],
};

export function nextTeamLevel(level: TeamLevel): TeamLevel {
  if (level === 'EASY') return 'MEDIUM';
  if (level === 'MEDIUM') return 'BOSS';
  return 'EASY';
}

export const TEAM_COUNTER_PLAN: Record<TeamLevel, Array<readonly [TowerKind, number, number]>> = {
  EASY: [
    ['shooter', 0, 1],
    ['shooter', 1, 1],
    ['shooter', 2, 1],
    ['shooter', 3, 1],
    ['shooter', 4, 1],
    ['wall', 4, 3],
  ],
  MEDIUM: [
    ['shooter', 0, 1],
    ['shooter', 1, 1],
    ['lobber', 2, 1],
    ['shooter', 3, 1],
    ['shooter', 4, 1],
    ['wall', 4, 3],
  ],
  BOSS: [
    ['shooter', 0, 1],
    ['shooter', 1, 1],
    ['shooter', 2, 1],
    ['shooter', 3, 1],
    ['shooter', 4, 1],
    ['wall', 4, 3],
  ],
};

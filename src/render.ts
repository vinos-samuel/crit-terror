import {
  COLS,
  ENEMIES,
  GAME_TITLE,
  LEVELS,
  LEVEL_IDS,
  ROWS,
  TOWERS,
  isFloorKind,
  isSpringKind,
  isTripleKind,
  mergeInto,
  nextLevelId,
  toolsOnPage,
  type AnyMergeKind,
  type EnemyKind,
  type Theme,
  type TowerKind,
} from './config';
import { BOSS_LABEL, PERKS, endlessScalingActive, isBossKind } from './endless';
import {
  ellipsePts,
  hatch,
  HAND_FONT,
  INK,
  inkText,
  line,
  mulberry32,
  PAPER,
  rectPts,
  shape,
  starburstPts,
  type Pt,
  type Rng,
} from './ink';
import {
  ALMANAC_BUGS,
  ALMANAC_LEGOS,
  ALMANAC_MERGES,
  ALMANAC_TRIPLES,
  almanacLayout,
  tabCount,
  bugBlurb,
  bugLabel,
  bugTraits,
  bugWeakAgainst,
  hpBadge,
  legoBlurb,
  legoButtonRect,
  legoRole,
  mergeBlurb,
  mergeRole,
  tripleBlurb,
  tripleRole,
  pageCount,
  pageSize,
  speedFeel,
  towerLabel,
  type AlmanacTab,
} from './almanac';
import { pickBattleLayout, pickDuoLayout, pickLayout, pickTeamLayout, toolRect, type Layout, type Rect } from './layout';
import { BATTLE_PICK_PAGES, DUO_BUG_PAGES, DUO_SLIME_MAX, battleBugsOnPage, duoBugCost, duoBugsOnPage } from './duo';
import { BATTLE_BUDGET, BUG_COMBOS, LEGO_COLS, bossCost, comboById, comboById as comboLookup, comboMate } from './combos';
import { formatScore, isLevelUnlocked, type Records, type RunOutcome } from './score';
import type { Enemy, Game, Tower } from './sim';
import {
  canAffordUpgrade,
  displayLevel,
  legoLevel,
  MAX_LEGO_LEVEL,
  scaledHp,
  upgradeCost,
  upgradeNote,
  type Wallet,
} from './wallet';
import { BOIL_FRAMES, clearSpriteCache, PAL, sprite, type SpriteName } from './sprites';

export type Screen = 'modes' | 'title' | 'howto' | 'play' | 'sheet';
export type SheetKind = 'king' | 'sparks' | 'merges' | 'triples2';

export interface Effect {
  kind: 'word' | 'float' | 'pop' | 'puff' | 'cash';
  x: number;
  y: number;
  t: number;
  dur: number;
  text?: string;
  color?: string;
  size?: number;
  rot?: number;
  gray?: boolean;
}

export interface ViewState {
  screen: Screen;
  game: Game;
  paused: boolean;
  selected: TowerKind | null;
  hover: { row: number; col: number } | null;
  hoverUi: string | null;
  effects: Effect[];
  toast: { text: string; t: number; dur: number } | null;
  shakeT: number;
  denyTool: { kind: TowerKind; t: number } | null;
  time: number;
  /** When set, the scene draws but the sim does not advance (screenshot tableaus). */
  hold: boolean;
  records: Records;
  outcome: RunOutcome | null;
  /** Holds comic words on screen for screenshot frames. */
  freezeFx: boolean;
  /** Critter just revealed, pulsed on the title gallery until the next game. */
  reveal: EnemyKind | null;
  /** 0 = page 1 of the toolbar. */
  toolPage: 0 | 1 | 2 | 3;
  sheetKind?: SheetKind;
  almanacOpen: boolean;
  almanacTab: AlmanacTab;
  almanacIndex: number;
  almanacPage: number;
  /** True when opening the Almanac paused a running game, so close can resume it. */
  almanacHeldPause: boolean;
  wallet: Wallet;
  duo: boolean;
  selectedBug: EnemyKind | null;
  bugPage: number;
  denyBug: { kind: EnemyKind; t: number } | null;
  /** Layout pictures and the playable Double Player screens share this art. */
  mockup: null | 'chooser' | 'battle' | 'team' | 'trophy' | 'legoTurn' | 'bugTurn' | 'fight' | 'combos' | 'teamPick';
  comboPreview: { row: number; col: number; name: string } | null;
  comboPop: { row: number; col: number; name: string; t: number } | null;
  teamLevel: 'EASY' | 'MEDIUM' | 'BOSS';
  p1Bricks: number;
  p2Bricks: number;
  toolPageP2: 0 | 1 | 2 | 3;
  selectedP2: TowerKind | null;
}

export interface UiButton {
  id: string;
  label: string;
  color: string;
  rect: Rect;
}

const LAWN_A = '#97d267';
const LAWN_B = '#87c65a';
const DARK_PILL = '#3a3835';
const GREEN_BTN = '#86d06b';

const MERGE_TINT: Record<AnyMergeKind, string> = {
  bastion: 'rgba(248,213,90,0.95)',
  missiler: 'rgba(244,160,90,0.95)',
  sticky: 'rgba(248,213,90,0.95)',
  twin: 'rgba(163,194,245,0.95)',
  spike: 'rgba(244,161,154,0.95)',
  haillobber: 'rgba(126,212,240,0.95)',
  frostfist: 'rgba(126,212,240,0.95)',
  crashlobber: 'rgba(244,160,90,0.95)',
  glacier: 'rgba(126,212,240,0.95)',
  skybastion: 'rgba(244,160,90,0.95)',
  fortfist: 'rgba(244,161,154,0.95)',
  frostrepeater: 'rgba(126,212,240,0.95)',
  skyrepeater: 'rgba(163,194,245,0.95)',
  brawler: 'rgba(244,161,154,0.95)',
  permafrost: 'rgba(126,212,240,0.95)',
  goolobber: 'rgba(248,213,90,0.95)',
  stickyslammer: 'rgba(248,213,90,0.95)',
  blizzard: 'rgba(126,212,240,0.95)',
  twinlobber: 'rgba(244,160,90,0.95)',
  megasmacker: 'rgba(244,161,154,0.95)',
  thornfort: 'rgba(197,206,214,0.95)',
  quillshooter: 'rgba(197,206,214,0.95)',
  burrlobber: 'rgba(196,69,60,0.95)',
  spikedfist: 'rgba(196,69,60,0.95)',
  iciclespike: 'rgba(126,212,240,0.95)',
  razorgoo: 'rgba(248,213,90,0.95)',
  megaspikes: 'rgba(197,206,214,0.95)',
  vaultwall: 'rgba(232,180,35,0.95)',
  coinshooter: 'rgba(232,180,35,0.95)',
  skyharvester: 'rgba(232,180,35,0.95)',
  goldknuckle: 'rgba(232,180,35,0.95)',
  frostbank: 'rgba(126,212,240,0.95)',
  spikemint: 'rgba(232,180,35,0.95)',
  stickymint: 'rgba(248,213,90,0.95)',
  turbogatherer: 'rgba(232,180,35,0.95)',
  jackpotmine: 'rgba(232,180,35,0.95)',
  skybank: 'rgba(232,180,35,0.95)',
  blastwall: 'rgba(196,69,60,0.95)',
  boomshooter: 'rgba(196,69,60,0.95)',
  mortarlobber: 'rgba(196,69,60,0.95)',
  boomfist: 'rgba(196,69,60,0.95)',
  cryomine: 'rgba(126,212,240,0.95)',
  shrapnelmine: 'rgba(197,206,214,0.95)',
  stickybomb: 'rgba(248,213,90,0.95)',
  megablaster: 'rgba(196,69,60,0.95)',
  flakspring: 'rgba(196,69,60,0.95)',
  bouncerfort: 'rgba(125,190,74,0.95)',
  antiairturret: 'rgba(125,190,74,0.95)',
  springlobber: 'rgba(125,190,74,0.95)',
  doublepuncher: 'rgba(244,161,154,0.95)',
  frostspring: 'rgba(126,212,240,0.95)',
  spikespring: 'rgba(197,206,214,0.95)',
  snarespring: 'rgba(248,213,90,0.95)',
  superspring: 'rgba(125,190,74,0.95)',
  shockwall: 'rgba(90,160,240,0.95)',
  sparkrepeater: 'rgba(90,160,240,0.95)',
  stormlobber: 'rgba(90,160,240,0.95)',
  thunderfist: 'rgba(248,213,90,0.95)',
  frostvolt: 'rgba(126,212,240,0.95)',
  voltspikes: 'rgba(248,213,90,0.95)',
  staticglue: 'rgba(248,213,90,0.95)',
  sparkbank: 'rgba(232,180,35,0.95)',
  empmine: 'rgba(90,160,240,0.95)',
  zapspring: 'rgba(90,160,240,0.95)',
  acidwall: 'rgba(125,190,74,0.95)',
  venomrepeater: 'rgba(125,190,74,0.95)',
  acidmortar: 'rgba(125,190,74,0.95)',
  meltknuckle: 'rgba(125,190,74,0.95)',
  slushacid: 'rgba(126,212,240,0.95)',
  acidspikes: 'rgba(125,190,74,0.95)',
  acidpuddle: 'rgba(125,190,74,0.95)',
  acidmint: 'rgba(232,180,35,0.95)',
  meltbomb: 'rgba(125,190,74,0.95)',
  acidspring: 'rgba(125,190,74,0.95)',
  acidzapper: 'rgba(90,160,240,0.95)',
  voltcannon: 'rgba(248,213,90,0.95)',
  acidblaster: 'rgba(125,190,74,0.95)',
  missilefort: 'rgba(244,160,90,0.95)',
  tripleshot: 'rgba(163,194,245,0.95)',
  megafortress: 'rgba(244,161,154,0.95)',
  elementcannon: 'rgba(90,160,240,0.95)',
  frostmortar: 'rgba(126,212,240,0.95)',
  spikedbruiser: 'rgba(196,69,60,0.95)',
  coinbastion: 'rgba(232,180,35,0.95)',
  hazardfloor: 'rgba(248,213,90,0.95)',
  stormsky: 'rgba(90,160,240,0.95)',
  meltcrusher: 'rgba(125,190,74,0.95)',
  megagatherer: 'rgba(232,180,35,0.95)',
  frozenrazor: 'rgba(126,212,240,0.95)',
  boomerangstorm: 'rgba(240,160,74,0.95)',
  supermagnet: 'rgba(212,91,106,0.95)',
  prismlaser: 'rgba(62,198,216,0.95)',
  meltdownlaser: 'rgba(125,190,74,0.95)',
  lasercastle: 'rgba(244,161,154,0.95)',
  starblaster: 'rgba(110,156,232,0.95)',
  spikepit: 'rgba(197,206,214,0.95)',
  surpriseparty: 'rgba(201,132,214,0.95)',
  fixitfactory: 'rgba(232,180,35,0.95)',
  skysweeper: 'rgba(244,160,90,0.95)',
  iceknight: 'rgba(126,212,240,0.95)',
  thundertrick: 'rgba(90,160,240,0.95)',
  trickwall: 'rgba(201,132,214,0.95)',
  trickshot: 'rgba(163,194,245,0.95)',
  tricklob: 'rgba(244,160,90,0.95)',
  trickpunch: 'rgba(244,161,154,0.95)',
  frosttrick: 'rgba(126,212,240,0.95)',
  spiketrick: 'rgba(197,206,214,0.95)',
  gluetrick: 'rgba(248,213,90,0.95)',
  trickbank: 'rgba(232,180,35,0.95)',
  trickbomb: 'rgba(63,58,54,0.95)',
  trickspring: 'rgba(125,190,74,0.95)',
  zaptrick: 'rgba(90,160,240,0.95)',
  melttrick: 'rgba(125,190,74,0.95)',
  doubletrick: 'rgba(201,132,214,0.95)',
  boomerangfort: 'rgba(240,160,74,0.95)',
  boomerangshooter: 'rgba(240,160,74,0.95)',
  skyboomerang: 'rgba(244,160,90,0.95)',
  boomerangfist: 'rgba(244,161,154,0.95)',
  frostboomerang: 'rgba(126,212,240,0.95)',
  spikyboomerang: 'rgba(197,206,214,0.95)',
  stickyboomerang: 'rgba(248,213,90,0.95)',
  boomerangbank: 'rgba(232,180,35,0.95)',
  boomboomerang: 'rgba(63,58,54,0.95)',
  springboomerang: 'rgba(125,190,74,0.95)',
  zapboomerang: 'rgba(90,160,240,0.95)',
  acidboomerang: 'rgba(125,190,74,0.95)',
  trickboomerang: 'rgba(201,132,214,0.95)',
  twinboomerang: 'rgba(240,160,74,0.95)',
  magnetwall: 'rgba(212,91,106,0.95)',
  magnetshooter: 'rgba(212,91,106,0.95)',
  magnetlobber: 'rgba(212,91,106,0.95)',
  magnetfist: 'rgba(212,91,106,0.95)',
  frostmagnet: 'rgba(126,212,240,0.95)',
  spikymagnet: 'rgba(197,206,214,0.95)',
  stickymagnet: 'rgba(248,213,90,0.95)',
  magnetbank: 'rgba(232,180,35,0.95)',
  magnetmine: 'rgba(63,58,54,0.95)',
  magnetspring: 'rgba(125,190,74,0.95)',
  zapmagnet: 'rgba(90,160,240,0.95)',
  acidmagnet: 'rgba(125,190,74,0.95)',
  trickmagnet: 'rgba(201,132,214,0.95)',
  megamagnet: 'rgba(212,91,106,0.95)',
  magnetboomerang: 'rgba(240,160,74,0.95)',
  laserfort: 'rgba(62,198,216,0.95)',
  lasershooter: 'rgba(110,156,232,0.95)',
  skylaser: 'rgba(244,160,90,0.95)',
  laserfist: 'rgba(244,161,154,0.95)',
  frostlaser: 'rgba(126,212,240,0.95)',
  spikylaser: 'rgba(197,206,214,0.95)',
  stickylaser: 'rgba(248,213,90,0.95)',
  laserbank: 'rgba(232,180,35,0.95)',
  lasermine: 'rgba(63,58,54,0.95)',
  springlaser: 'rgba(125,190,74,0.95)',
  zaplaser: 'rgba(90,160,240,0.95)',
  acidlaser: 'rgba(125,190,74,0.95)',
  tricklaser: 'rgba(201,132,214,0.95)',
  laserboomerang: 'rgba(240,160,74,0.95)',
  lasermagnet: 'rgba(212,91,106,0.95)',
  repairfort: 'rgba(125,190,74,0.95)',
  repairshooter: 'rgba(110,156,232,0.95)',
  repairlobber: 'rgba(244,160,90,0.95)',
  repairfist: 'rgba(244,161,154,0.95)',
  frostrepair: 'rgba(126,212,240,0.95)',
  spikyrepair: 'rgba(197,206,214,0.95)',
  stickyrepair: 'rgba(248,213,90,0.95)',
  repairbank: 'rgba(232,180,35,0.95)',
  repairmine: 'rgba(63,58,54,0.95)',
  springrepair: 'rgba(125,190,74,0.95)',
  zaprepair: 'rgba(90,160,240,0.95)',
  acidrepair: 'rgba(125,190,74,0.95)',
  trickrepair: 'rgba(201,132,214,0.95)',
  repairboomerang: 'rgba(240,160,74,0.95)',
  repairmagnet: 'rgba(212,91,106,0.95)',
  repairlaser: 'rgba(62,198,216,0.95)',
};

const LEVEL_COLORS = [GREEN_BTN, PAL.yellow, '#ef8f62', '#b7c9d6', '#6d7ec4', '#f7c6de', '#9fd46c', '#f08a3c', '#7dbe4a', '#e8b423', '#5aa0f0', '#c984d6', '#f0a04a', '#8ed4f0', '#7ed4f0'];

export function titleLayout(L: Layout) {
  const gallery: Rect[] = [];
  if (L.portrait) {
    const top = 10;
    const bannerH = 70;
    const subY = top + bannerH + 18;
    const cardsY = subY + 20;
    const cardH = Math.min(78, Math.max(64, (L.H - 1180) * 0.03 + 66));
    const panels: Rect[] = Array.from({ length: 17 }, (_, i) => {
      const cols = 6;
      const row = Math.floor(i / cols);
      const col = i % cols;
      const gap = 4;
      const w = (720 - 20 - gap * (cols - 1)) / cols;
      return { x: 10 + col * (w + gap), y: cardsY + row * (cardH + 5), w, h: cardH };
    });
    const ly = cardsY + cardH * 3 + 16;
    const endlessH = 72;
    const footerY = L.H - 28;
    const endlessY = footerY - endlessH - 14;
    const levelCols = 4;
    const lw = 164;
    const rowGap = 8;
    const levelRows = Math.ceil(LEVEL_IDS.length / levelCols);
    const lh = Math.max(88, (endlessY - 16 - ly - rowGap * (levelRows - 1)) / levelRows);
    const levels: Rect[] = LEVEL_IDS.map((_, i) => {
      const col = i % levelCols;
      const row = Math.floor(i / levelCols);
      const rowW = levelCols * lw + (levelCols - 1) * 8;
      const x0 = (720 - rowW) / 2;
      return { x: x0 + col * (lw + 8), y: ly + row * (lh + rowGap), w: lw, h: lh };
    });
    return {
      banner: { x: 40, y: top, w: 640, h: bannerH },
      subtitle: { x: 360, y: subY },
      panels,
      gallery,
      levels,
      endless: { x: 48, y: endlessY, w: 624, h: endlessH },
      footer: { x: 360, y: footerY },
    };
  }
  const ph = 46;
  const panels: Rect[] = Array.from({ length: 17 }, (_, i) => {
    const cols = 6;
    const row = Math.floor(i / cols);
    const col = i % cols;
    const gap = 6;
    const w = (1280 - 36 - gap * (cols - 1)) / cols;
    return { x: 18 + col * (w + gap), y: 68 + row * (ph + 4), w, h: ph };
  });
  const gap = 10;
  const cols = 8;
  const lw = (1280 - 56 - gap * (cols - 1)) / cols;
  const footerY = 700;
  const endlessH = 68;
  const endlessY = footerY - endlessH - 16;
  const ly = 68 + 3 * (ph + 4) + 16;
  const levelRows = Math.ceil(LEVEL_IDS.length / cols);
  const rowGap = 12;
  const lh = Math.max(100, (endlessY - 14 - ly - rowGap * (levelRows - 1)) / levelRows);
  const levels: Rect[] = LEVEL_IDS.map((_, i) => {
    const col = i % cols;
    const row = Math.floor(i / cols);
    return { x: 28 + col * (lw + gap), y: ly + row * (lh + rowGap), w: lw, h: lh };
  });
  return {
    banner: { x: 290, y: 2, w: 700, h: 42 },
    subtitle: { x: 640, y: 54 },
    panels,
    gallery,
    levels,
    endless: { x: 340, y: endlessY, w: 600, h: endlessH },
    footer: { x: 640, y: footerY },
  };
}

export type OverlayExtra = 'next' | 'endless' | null;

export function overlayExtra(g: { endless: boolean; phase: string; levelId: number }): OverlayExtra {
  if (g.endless || g.phase !== 'won') return null;
  return g.levelId < 15 ? 'next' : 'endless';
}

export function overlayLayout(L: Layout, kind: 'pause' | 'won' | 'lost', extra: OverlayExtra = null) {
  const pw = Math.min(700, L.W - 40);
  let ph = kind === 'pause' ? (L.portrait ? 520 : 460) : L.portrait ? 720 : 640;
  if (extra) ph += L.portrait ? 108 : 100;
  if (ph > L.H - 24) ph = L.H - 24;
  const panel: Rect = { x: (L.W - pw) / 2, y: Math.max(12, (L.H - ph) / 2), w: pw, h: ph };
  const bw = Math.min(250, (pw - 72) / 2);
  const bh = L.portrait ? 84 : 78;
  const by = panel.y + ph - bh - 22;
  const left: Rect = { x: panel.x + pw / 2 - bw - 12, y: by, w: bw, h: bh };
  const right: Rect = { x: panel.x + pw / 2 + 12, y: by, w: bw, h: bh };
  let buttons: UiButton[];
  if (kind === 'pause') {
    buttons = [
      { id: 'resume', label: 'Resume', color: GREEN_BTN, rect: left },
      { id: 'restart', label: 'Restart', color: PAL.red, rect: right },
    ];
  } else if (extra) {
    buttons = [
      {
        id: extra,
        label: extra === 'next' ? 'Next Level' : 'Endless',
        color: extra === 'next' ? GREEN_BTN : PAL.purple,
        rect: { x: panel.x + 48, y: by - bh - 12, w: pw - 96, h: bh },
      },
      { id: 'restart', label: 'Replay', color: PAL.blue, rect: left },
      { id: 'menu', label: 'Levels', color: PAL.yellow, rect: right },
    ];
  } else {
    buttons = [
      { id: 'restart', label: kind === 'won' ? 'Play Again' : 'Try Again', color: PAL.blue, rect: left },
      { id: 'menu', label: 'Levels', color: PAL.yellow, rect: right },
    ];
  }
  return { panel, buttons };
}

export function perkCardLayout(L: Layout): { panel: Rect; cards: Rect[] } {
  const pw = Math.min(L.portrait ? 680 : 980, L.W - 32);
  const ph = L.portrait ? 520 : 340;
  const panel: Rect = { x: (L.W - pw) / 2, y: Math.max(16, (L.H - ph) / 2), w: pw, h: ph };
  const gap = L.portrait ? 12 : 18;
  const cw = (pw - 48 - gap * 2) / 3;
  const ch = L.portrait ? 280 : 210;
  const y = panel.y + (L.portrait ? 120 : 96);
  const cards = [0, 1, 2].map((i) => ({
    x: panel.x + 24 + i * (cw + gap),
    y,
    w: cw,
    h: ch,
  }));
  return { panel, cards };
}

export class Renderer {
  readonly canvas: HTMLCanvasElement;
  readonly ctx: CanvasRenderingContext2D;
  L: Layout = pickLayout(1280, 720);
  theme: Theme = 'lawn';
  dpr = 1;
  cssW = 1280;
  cssH = 720;
  scale = 1;
  offX = 0;
  offY = 0;
  private paperLayer = document.createElement('canvas');
  private fieldLayer = document.createElement('canvas');
  private boardLevels = {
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

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d')!;
  }

  duoMode = false;
  mockup: null | 'chooser' | 'battle' | 'team' | 'trophy' | 'legoTurn' | 'bugTurn' | 'fight' | 'combos' | 'teamPick' = null;

  setDuoMode(on: boolean) {
    if (this.duoMode === on && this.canvas.width > 0) return;
    this.duoMode = on;
    this.resize();
  }

  setMockup(kind: null | 'chooser' | 'battle' | 'team' | 'trophy' | 'legoTurn' | 'bugTurn' | 'fight' | 'combos' | 'teamPick') {
    if (this.mockup === kind && this.canvas.width > 0) return;
    this.mockup = kind;
    this.duoMode = kind === 'battle' || kind === 'legoTurn' || kind === 'bugTurn' || kind === 'fight';
    this.resize();
  }

  resize() {
    this.cssW = window.innerWidth;
    this.cssH = window.innerHeight;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    this.canvas.width = Math.round(this.cssW * this.dpr);
    this.canvas.height = Math.round(this.cssH * this.dpr);
    this.canvas.style.width = `${this.cssW}px`;
    this.canvas.style.height = `${this.cssH}px`;
    this.L =
      this.mockup === 'battle' || this.mockup === 'legoTurn' || this.mockup === 'bugTurn' || this.mockup === 'fight'
        ? pickBattleLayout(this.cssW, this.cssH)
        : this.mockup === 'team' || this.mockup === 'trophy'
          ? pickTeamLayout(this.cssW, this.cssH)
          : this.duoMode
            ? pickDuoLayout(this.cssW, this.cssH)
            : pickLayout(this.cssW, this.cssH);
    this.scale = Math.min(this.cssW / this.L.W, this.cssH / this.L.H);
    this.offX = (this.cssW - this.L.W * this.scale) / 2;
    this.offY = (this.cssH - this.L.H * this.scale) / 2;
    clearSpriteCache();
    this.buildStatic();
  }

  setTheme(theme: Theme) {
    if (this.theme === theme && this.fieldLayer.width === this.canvas.width && this.canvas.width > 0) return;
    this.theme = theme;
    if (this.canvas.width > 0) this.buildStatic();
  }

  toDesign(clientX: number, clientY: number) {
    const b = this.canvas.getBoundingClientRect();
    return {
      x: (clientX - b.left - this.offX) / this.scale,
      y: (clientY - b.top - this.offY) / this.scale,
    };
  }

  /** Device pixels for a length in design units. */
  private px(n: number) {
    return n * this.scale * this.dpr;
  }

  private designTransform(ctx: CanvasRenderingContext2D, sx = 0, sy = 0) {
    const k = this.scale * this.dpr;
    ctx.setTransform(k, 0, 0, k, this.dpr * (this.offX + sx * this.scale), this.dpr * (this.offY + sy * this.scale));
  }

  private buildStatic() {
    for (const layer of [this.paperLayer, this.fieldLayer]) {
      layer.width = this.canvas.width;
      layer.height = this.canvas.height;
    }
    const pctx = this.paperLayer.getContext('2d')!;
    drawPaper(pctx, this.paperLayer.width, this.paperLayer.height, this.dpr, mulberry32(7));

    const fctx = this.fieldLayer.getContext('2d')!;
    fctx.drawImage(this.paperLayer, 0, 0);
    this.designTransform(fctx);
    const L = this.L;
    const theme = this.theme;
    const themeSeed =
      theme === 'quarry'
        ? 6
        : theme === 'fog'
          ? 12
          : theme === 'night'
            ? 18
            : theme === 'sky'
              ? 24
              : theme === 'lava'
                ? 30
                : theme === 'garden'
                  ? 36
                  : theme === 'finale'
                    ? 42
                    : 0;
    drawFortress(fctx, L, mulberry32(11 + themeSeed), theme);
    drawLawn(fctx, L, mulberry32(21 + themeSeed), theme);
    if (this.mockup === 'battle' || (this.duoMode && this.mockup !== 'team' && this.mockup !== 'trophy')) {
      drawBugHouse(fctx, L, mulberry32(51 + themeSeed));
    } else drawRift(fctx, L, mulberry32(31 + themeSeed), theme);
    this.drawBanner(fctx, L.banner, mulberry32(41));
  }

  private drawKingSheet(v: ViewState) {
    const ctx = this.ctx;
    const L = this.L;
    const frame = this.boil(v.time);
    inkText(ctx, 'BUG KING SHEET', L.W / 2, 36, { size: 34, fill: INK, outline: 'none', shadow: false });
    const cells: Array<{ kind: EnemyKind; label: string; crack?: boolean }> = [
      { kind: 'beetle', label: 'Armored Beetle' },
      { kind: 'mirrorBeetle', label: 'Mirror Beetle' },
      { kind: 'snowBeetle', label: 'Snow Beetle' },
      { kind: 'webSpider', label: 'Web Spider' },
      { kind: 'ghostGnat', label: 'Ghost Gnat' },
      { kind: 'glueSlug', label: 'Glue Slug' },
      { kind: 'ramRhino', label: 'Ram Rhino' },
      { kind: 'bugKing', label: 'Bug King' },
      { kind: 'bugKing', label: 'Crown cracked', crack: true },
    ];
    cells.forEach((cell, i) => {
      const col = i % 5;
      const row = Math.floor(i / 5);
      const x = 70 + col * 230;
      const y = 120 + row * 280;
      const rng = mulberry32(1900 + i);
      shape(ctx, rectPts(x, y, 210, 250, 14), rng, { fill: '#fffdf7', lw: 3.2 });
      if (cell.kind === 'bugKing') {
        const name = cell.crack ? (Math.floor(v.time * 5) % 2 ? 'bugKingCrackA' : 'bugKingCrackB') : Math.floor(v.time * 5) % 2 ? 'bugKingA' : 'bugKingB';
        this.drawSprite(name, x + 105, y + 188, 168, frame);
      } else {
        this.drawCritter(cell.kind, x + 105, y + 188, 150, frame, v.time);
      }
      inkText(ctx, cell.label, x + 105, y + 222, {
        size: 18,
        font: 'hand',
        fill: INK,
        outline: 'none',
        shadow: false,
        maxWidth: 190,
      });
    });
  }

  private drawSparksSheet(v: ViewState) {
    const ctx = this.ctx;
    const L = this.L;
    const frame = this.boil(v.time);
    inkText(ctx, 'SMOKE & SPARKS SHEET', L.W / 2, 32, { size: 32, fill: INK, outline: 'none', shadow: false });
    const cells: Array<{ kind: TowerKind | EnemyKind; label: string; tower?: boolean }> = [
      { kind: 'shooter', label: 'Stud Shooter', tower: true },
      { kind: 'magnet', label: 'Magnet Brick', tower: true },
      { kind: 'laser', label: 'Laser Brick', tower: true },
      { kind: 'repair', label: 'Repair Brick', tower: true },
      { kind: 'beetle', label: 'Armored Beetle' },
      { kind: 'flyingAnt', label: 'Flying Ant' },
      { kind: 'termite', label: 'Termite' },
      { kind: 'smokeBug', label: 'Smoke Bug' },
      { kind: 'balloonBug', label: 'Balloon Bug' },
      { kind: 'bombBeetle', label: 'Bomb Beetle' },
      { kind: 'dizzyDragonfly', label: 'Dizzy Dragonfly' },
      { kind: 'shellSnail', label: 'Shell Snail' },
      { kind: 'glowWorm', label: 'Glow Worm' },
    ];
    cells.forEach((cell, i) => {
      const col = i % 7;
      const row = Math.floor(i / 7);
      const x = 24 + col * 178;
      const y = 58 + row * 320;
      const rng = mulberry32(2100 + i);
      shape(ctx, rectPts(x, y, 168, 300, 14), rng, { fill: '#fffdf7', lw: 3.2 });
      if (cell.tower) this.drawTowerSprite(cell.kind as TowerKind, x + 84, y + 210, 150, frame, 1);
      else this.drawCritter(cell.kind as EnemyKind, x + 84, y + 210, 140, frame, v.time);
      inkText(ctx, cell.label, x + 84, y + 262, {
        size: 16,
        font: 'hand',
        fill: INK,
        outline: 'none',
        shadow: false,
        maxWidth: 156,
      });
    });
  }

  private drawTriples2Sheet(v: ViewState) {
    const ctx = this.ctx;
    const L = this.L;
    const frame = this.boil(v.time);
    inkText(ctx, 'NEW TRIPLES', L.W / 2, 28, { size: 30, fill: INK, outline: 'none', shadow: false });
    const cells: Array<{ kind: TowerKind; label: string }> = [
      { kind: 'missilefort', label: 'Missile Fort' },
      { kind: 'tripleshot', label: 'Triple Shot' },
      { kind: 'boomerangstorm', label: 'Boomerang Storm' },
      { kind: 'supermagnet', label: 'Super Magnet' },
      { kind: 'prismlaser', label: 'Prism Laser' },
      { kind: 'meltdownlaser', label: 'Meltdown Laser' },
      { kind: 'lasercastle', label: 'Laser Castle' },
      { kind: 'starblaster', label: 'Star Blaster' },
      { kind: 'spikepit', label: 'Spike Pit' },
      { kind: 'surpriseparty', label: 'Surprise Party' },
      { kind: 'fixitfactory', label: 'Fix-It Factory' },
      { kind: 'skysweeper', label: 'Sky Sweeper' },
      { kind: 'iceknight', label: 'Ice Knight' },
      { kind: 'thundertrick', label: 'Thunder Trick' },
    ];
    cells.forEach((cell, i) => {
      const col = i % 7;
      const row = Math.floor(i / 7);
      const x = 18 + col * 180;
      const y = 48 + row * 330;
      const rng = mulberry32(2500 + i);
      shape(ctx, rectPts(x, y, 170, 312, 14), rng, { fill: '#fffdf7', lw: 3.2 });
      this.drawTowerSprite(cell.kind, x + 85, y + 230, 168, frame, 1);
      this.drawTripleBadge(x + 18, y + 16);
      inkText(ctx, cell.label, x + 85, y + 278, {
        size: 16,
        font: 'hand',
        fill: INK,
        outline: 'none',
        shadow: false,
        maxWidth: 156,
      });
    });
  }

  private drawSparksMergesSheet(v: ViewState) {
    const ctx = this.ctx;
    const L = this.L;
    const frame = this.boil(v.time);
    inkText(ctx, 'SMOKE & SPARKS MERGES', L.W / 2, 28, { size: 30, fill: INK, outline: 'none', shadow: false });
    const merges = ALMANAC_MERGES.filter((recipe) => recipe.a === 'laser' || recipe.b === 'laser' || recipe.a === 'repair' || recipe.b === 'repair');
    merges.forEach((recipe, i) => {
      const col = i % 7;
      const row = Math.floor(i / 7);
      const x = 18 + col * 180;
      const y = 46 + row * 132;
      const rng = mulberry32(2300 + i);
      shape(ctx, rectPts(x, y, 170, 124, 12), rng, { fill: '#fffdf7', lw: 2.8 });
      this.drawTowerSprite(recipe.into, x + 85, y + 88, 84, frame, 1);
      inkText(ctx, TOWERS[recipe.into].label, x + 85, y + 110, {
        size: 13,
        font: 'hand',
        fill: INK,
        outline: 'none',
        shadow: false,
        maxWidth: 160,
      });
    });
  }

  render(v: ViewState) {
    const ctx = this.ctx;
    this.boardLevels = { ...v.wallet.levels };
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    if (v.mockup === 'chooser') {
      ctx.drawImage(this.paperLayer, 0, 0);
      this.designTransform(ctx);
      this.drawChooser(v);
      this.drawLegoButton(v, 'title');
      return;
    }
    if (v.mockup === 'teamPick') {
      ctx.drawImage(this.paperLayer, 0, 0);
      this.designTransform(ctx);
      this.drawTeamPick(v);
      return;
    }
    if (v.mockup === 'combos') {
      ctx.drawImage(this.paperLayer, 0, 0);
      this.designTransform(ctx);
      this.drawComboSheet(v);
      return;
    }
    if (v.screen === 'modes' || v.screen === 'title' || v.screen === 'howto') {
      ctx.drawImage(this.paperLayer, 0, 0);
      this.designTransform(ctx);
      if (v.screen === 'modes') this.drawModes(v);
      else if (v.screen === 'howto') this.drawHowto(v);
      else this.drawTitle(v);
      if (v.screen !== 'howto') this.drawLegoButton(v, 'title');
      if (v.almanacOpen) this.drawAlmanac(v);
      return;
    }
    if (v.screen === 'sheet') {
      ctx.drawImage(this.paperLayer, 0, 0);
      this.designTransform(ctx);
      if (v.sheetKind === 'sparks') this.drawSparksSheet(v);
      else if (v.sheetKind === 'merges') this.drawSparksMergesSheet(v);
      else if (v.sheetKind === 'triples2') this.drawTriples2Sheet(v);
      else this.drawKingSheet(v);
      return;
    }
    let sx = 0;
    let sy = 0;
    if (v.shakeT > 0) {
      const k = v.shakeT * 18;
      sx = (Math.random() - 0.5) * k;
      sy = (Math.random() - 0.5) * k;
    }
    ctx.fillStyle = PAPER;
    ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    ctx.drawImage(this.fieldLayer, sx * this.scale * this.dpr, sy * this.scale * this.dpr);
    this.designTransform(ctx, sx, sy);
    this.drawScene(v);
    this.designTransform(ctx);
    if (v.mockup === 'battle') {
      this.drawBattleMockHud(v);
    } else if (v.mockup === 'legoTurn' || v.mockup === 'bugTurn' || v.mockup === 'fight') {
      this.drawTurnMock(v);
    } else if (v.mockup === 'team' || v.mockup === 'trophy') {
      this.drawTeamMockHud(v);
    } else if (v.duo && v.game.phase !== 'won' && v.game.phase !== 'lost') {
      this.drawDuoHud(v);
      this.drawDuoToolbar(v);
    } else if (!v.duo) {
      this.drawHud(v);
      this.drawToolbar(v);
      this.drawLegoButton(v, 'play');
    }
    this.drawEffects(v, true);
    this.drawToast(v);
    const g = v.game;
    if (v.mockup === 'trophy' || (v.game.battle && (g.phase === 'won' || g.phase === 'lost'))) this.drawTeamTrophy(v);
    else if (v.duo && (g.phase === 'won' || g.phase === 'lost')) this.drawDuoTrophy(v, g.phase === 'won' ? 1 : 2);
    else if (g.phase === 'won' || g.phase === 'lost') this.drawOverlay(v, g.phase);
    else if (v.almanacOpen) this.drawAlmanac(v);
    else if (v.paused) this.drawOverlay(v, 'pause');
    else if (g.awaitingPerk) this.drawPerkOverlay(v);
    this.drawCashPops(v);
  }

  // ---------- scene ----------

  private boil(t: number) {
    return Math.floor(t * 5) % BOIL_FRAMES;
  }

  private drawSprite(
    name: SpriteName,
    cx: number,
    bottom: number,
    size: number,
    frame: number,
    o: { sx?: number; sy?: number; rot?: number; alpha?: number } = {},
  ) {
    const ctx = this.ctx;
    const img = sprite(name, this.px(size), frame);
    ctx.save();
    ctx.translate(cx, bottom);
    if (o.rot) ctx.rotate(o.rot);
    ctx.scale(o.sx ?? 1, o.sy ?? 1);
    if (o.alpha !== undefined) ctx.globalAlpha = o.alpha;
    ctx.drawImage(img, -size / 2, -size * 0.9, size, size);
    ctx.restore();
  }

  private drawCritter(kind: EnemyKind, cx: number, bottom: number, size: number, frame: number, time: number) {
    if (kind === 'roller') this.drawRoller(cx, bottom, size * 0.9, frame, -time * 5);
    else if (kind === 'blob') {
      const hop = Math.abs(Math.sin(time * 5));
      this.drawSprite('blob', cx, bottom - hop * 8, size * 0.86, frame, { sx: 1 + (1 - hop) * 0.06, sy: 1 - (1 - hop) * 0.06 });
    } else if (kind === 'beetle') this.drawSprite(Math.floor(time * 6) % 2 ? 'beetleA' : 'beetleB', cx, bottom, size, frame);
    else if (kind === 'pogo') this.drawSprite(Math.floor(time * 6) % 2 ? 'pogoA' : 'pogoB', cx, bottom, size, frame);
    else if (kind === 'crab') this.drawSprite(Math.floor(time * 4) % 2 ? 'crabWalk' : 'crabChomp', cx, bottom, size, frame);
    else if (kind === 'wisp') this.drawSprite('wisp', cx, bottom - Math.sin(time * 3) * 4, size * 0.92, frame, { alpha: 0.9 });
    else if (kind === 'skitter') this.drawSprite('skitter', cx, bottom, size * 0.88, frame);
    else if (kind === 'flyingAnt') {
      this.drawSprite(Math.floor(time * 10) % 2 ? 'flyingAntA' : 'flyingAntB', cx, bottom - 12, size * 1.12, frame);
    } else if (kind === 'leech') {
      this.drawSprite(Math.floor(time * 6) % 2 ? 'leechA' : 'leechB', cx, bottom, size * 1.02, frame);
    } else if (kind === 'bumble') {
      this.drawSprite(Math.floor(time * 10) % 2 ? 'bumbleA' : 'bumbleB', cx, bottom - 12, size * 1.08, frame);
    } else if (kind === 'stink') {
      this.drawSprite('stink', cx, bottom, size * 1.02, frame);
    } else if (kind === 'flea') {
      this.drawSprite(Math.floor(time * 8) % 2 ? 'fleaA' : 'fleaB', cx, bottom, size * 0.78, frame);
    } else if (kind === 'kingCrab') {
      this.drawSprite(Math.floor(time * 4) % 2 ? 'kingCrabWalk' : 'kingCrabChomp', cx, bottom, size * 1.28, frame);
    } else if (kind === 'skyHornet') {
      this.drawSprite(Math.floor(time * 10) % 2 ? 'skyHornetA' : 'skyHornetB', cx, bottom - 12, size * 1.32, frame);
    } else if (kind === 'magmaQueen') {
      this.drawSprite(Math.floor(time * 6) % 2 ? 'magmaQueenA' : 'magmaQueenB', cx, bottom, size * 1.28, frame);
    } else if (kind === 'sapBeetle') {
      this.drawSprite(Math.floor(time * 6) % 2 ? 'sapBeetleA' : 'sapBeetleB', cx, bottom, size * 1.02, frame);
    } else if (kind === 'ironHornet') {
      this.drawSprite(Math.floor(time * 10) % 2 ? 'ironHornetA' : 'ironHornetB', cx, bottom - 12, size * 1.16, frame);
    } else if (kind === 'shellTank') {
      this.drawSprite('shellTank', cx, bottom, size * 1.22, frame);
    } else if (kind === 'thief') {
      this.drawSprite('thief', cx, bottom, size * 0.96, frame);
    } else if (kind === 'hopper') {
      this.drawSprite(Math.floor(time * 8) % 2 ? 'hopperA' : 'hopperB', cx, bottom, size * 0.92, frame);
    } else if (kind === 'splitMite') {
      this.drawSprite('splitMite', cx, bottom, size * 1.04, frame);
    } else if (kind === 'miniMite') {
      this.drawSprite('miniMite', cx, bottom, size * 0.7, frame);
    } else if (kind === 'lakeLice') {
      this.drawSprite(Math.floor(time * 6) % 2 ? 'lakeLiceA' : 'lakeLiceB', cx, bottom, size * 1.02, frame);
    }     else if (kind === 'metalAnt') {
      this.drawSprite(Math.floor(time * 5) % 2 ? 'metalAntA' : 'metalAntB', cx, bottom, size * 1.12, frame);
    } else if (kind === 'xray') {
      this.drawSprite(Math.floor(time * 6) % 2 ? 'xrayA' : 'xrayB', cx, bottom, size * 1.04, frame);
    } else if (kind === 'bubbleBug') {
      this.drawSprite('bubbleBug', cx, bottom, size * 1.02, frame);
    } else if (kind === 'tunnelWorm') {
      this.drawSprite(Math.floor(time * 7) % 2 ? 'tunnelWormA' : 'tunnelWormB', cx, bottom, size * 1.04, frame);
    } else if (kind === 'medicMoth') {
      this.drawSprite(Math.floor(time * 10) % 2 ? 'medicMothA' : 'medicMothB', cx, bottom - 12, size * 1.1, frame);
    } else if (kind === 'rocketRoach') {
      this.drawSprite(Math.floor(time * 8) % 2 ? 'rocketRoachA' : 'rocketRoachB', cx, bottom, size * 1.02, frame);
    } else if (kind === 'mirrorBeetle') {
      this.drawSprite(Math.floor(time * 6) % 2 ? 'mirrorBeetleA' : 'mirrorBeetleB', cx, bottom, size * 1.06, frame);
    } else if (kind === 'snowBeetle') {
      this.drawSprite(Math.floor(time * 6) % 2 ? 'snowBeetleA' : 'snowBeetleB', cx, bottom, size * 1.06, frame);
    } else if (kind === 'webSpider') {
      this.drawSprite(Math.floor(time * 7) % 2 ? 'webSpiderA' : 'webSpiderB', cx, bottom, size * 1.08, frame);
    } else if (kind === 'ghostGnat') {
      this.drawSprite(Math.floor(time * 10) % 2 ? 'ghostGnatA' : 'ghostGnatB', cx, bottom, size * 0.96, frame);
    } else if (kind === 'glueSlug') {
      this.drawSprite(Math.floor(time * 5) % 2 ? 'glueSlugA' : 'glueSlugB', cx, bottom, size * 1.04, frame);
    } else if (kind === 'ramRhino') {
      this.drawSprite(Math.floor(time * 7) % 2 ? 'ramRhinoA' : 'ramRhinoB', cx, bottom, size * 1.1, frame);
    } else if (kind === 'bugKing') {
      this.drawSprite(Math.floor(time * 5) % 2 ? 'bugKingA' : 'bugKingB', cx, bottom, size * 1.38, frame);
    } else if (kind === 'termite') {
      this.drawSprite(Math.floor(time * 8) % 2 ? 'termiteA' : 'termiteB', cx, bottom, size * 1.02, frame);
    } else if (kind === 'smokeBug') {
      this.drawSprite(Math.floor(time * 6) % 2 ? 'smokeBugA' : 'smokeBugB', cx, bottom, size * 1.04, frame);
    } else if (kind === 'balloonBug') {
      this.drawSprite(Math.floor(time * 8) % 2 ? 'balloonBugA' : 'balloonBugB', cx, bottom - 4, size * 1.02, frame);
    } else if (kind === 'bombBeetle') {
      this.drawSprite(Math.floor(time * 6) % 2 ? 'bombBeetleA' : 'bombBeetleB', cx, bottom, size * 1.06, frame);
    } else if (kind === 'dizzyDragonfly') {
      this.drawSprite(Math.floor(time * 10) % 2 ? 'dizzyDragonflyA' : 'dizzyDragonflyB', cx, bottom, size * 1.04, frame);
    } else if (kind === 'shellSnail') {
      this.drawSprite(Math.floor(time * 4) % 2 ? 'shellSnailA' : 'shellSnailB', cx, bottom, size * 1.06, frame);
    } else if (kind === 'glowWorm') {
      this.drawSprite(Math.floor(time * 6) % 2 ? 'glowWormA' : 'glowWormB', cx, bottom, size * 1.02, frame);
    } else this.drawSprite('moth', cx, bottom - 8, size, frame, { sx: 1 + Math.sin(time * 8) * 0.06 });
  }

  private drawRoller(cx: number, bottom: number, size: number, frame: number, spin: number, alpha = 1, rot = 0) {
    this.drawSprite('rollerBody', cx, bottom, size, frame, { alpha, rot });
    const ctx = this.ctx;
    const wheel = size * 0.44;
    const wx = cx + size * 0.12;
    const wy = bottom - size * 0.2;
    const img = sprite('rollerWheel', this.px(wheel), frame);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(wx, wy);
    ctx.rotate(spin);
    ctx.drawImage(img, -wheel / 2, -wheel / 2, wheel, wheel);
    ctx.restore();
  }

  private cellBottom(row: number) {
    return this.L.lawn.y + (row + 1) * this.L.cellH - this.L.cellH * 0.1;
  }

  private unitSize() {
    return Math.min(this.L.cellW * 1.2, this.L.cellH * 1.22);
  }

  private drawScene(v: ViewState) {
    const ctx = this.ctx;
    const L = this.L;
    const g = v.game;
    const t = v.time;
    const frame = this.boil(t);

    if (v.mockup === 'team' || v.mockup === 'trophy') this.drawTeamLanes();
    if (v.mockup === 'legoTurn' || v.mockup === 'bugTurn' || v.mockup === 'fight') this.drawHalfWash();
    if (!v.duo) this.drawRiftArrows(t, g.theme);
    this.drawScorched(g, t);
    if (v.duo && v.mockup !== 'legoTurn' && v.mockup !== 'bugTurn' && v.mockup !== 'fight' && v.game.phase !== 'won' && v.game.phase !== 'lost') {
      this.drawHouseHealth(v);
    }

    if (v.selected && g.phase !== 'won' && g.phase !== 'lost' && !g.sellMode) {
      ctx.save();
      ctx.setLineDash([7, 7]);
      ctx.lineDashOffset = -t * 20;
      ctx.lineWidth = 2.5;
      for (let r = 0; r < ROWS; r++)
        for (let c = 0; c < COLS; c++) {
          const tile = g.grid[r][c];
          const into = tile && v.selected ? mergeInto(v.selected, tile.kind, g.level.extraMerges) : null;
          if (tile && !into) continue;
          ctx.strokeStyle = into ? MERGE_TINT[into] : 'rgba(255,255,255,0.55)';
          ctx.lineWidth = into ? 3.4 : 2.5;
          ctx.strokeRect(L.lawn.x + c * L.cellW + 7, L.lawn.y + r * L.cellH + 7, L.cellW - 14, L.cellH - 14);
        }
      ctx.restore();
    }

    if (v.hover && v.selected && !v.paused && !g.sellMode) {
      const { row, col } = v.hover;
      const check = g.canPlace(v.selected, row, col);
      const x = L.lawn.x + col * L.cellW;
      const y = L.lawn.y + row * L.cellH;
      ctx.save();
      ctx.fillStyle = check === 'ok' ? 'rgba(255,255,255,0.35)' : 'rgba(236,90,80,0.35)';
      ctx.fillRect(x + 3, y + 3, L.cellW - 6, L.cellH - 6);
      ctx.restore();
      if (check === 'ok' && !g.grid[row][col]) {
        this.drawTowerSprite(v.selected, x + L.cellW / 2, this.cellBottom(row), this.unitSize(), frame, 1, 0.55);
      }
    }

    const size = this.unitSize();
    for (const tw of g.towers()) {
      if (isFloorKind(tw.kind)) this.drawTower(tw, size, frame);
    }
    for (let r = 0; r < ROWS; r++) {
      for (const e of g.enemies) {
        if (e.row !== r) continue;
        if (e.slowT > 0) this.drawGoo(e, size);
        else if (e.chillT > 0) this.drawChill(e, size);
      }
      for (let c = 0; c < COLS; c++) {
        const tw = g.grid[r][c];
        if (tw && !isFloorKind(tw.kind)) this.drawTower(tw, size, frame);
      }
      const inRow = g.enemies.filter((e) => e.row === r).sort((a, b) => b.x - a.x);
      for (const e of inRow) this.drawEnemy(e, size, frame, g);
      this.drawSmokeRow(g, r, size, t);
      for (const tw of g.towers()) {
        if (tw.row === r && tw.beamT > 0) this.drawLaserBeam(tw, size);
        if (tw.row === r && tw.repairFlash > 0 && (tw.kind === 'repair' || tw.kind.startsWith('repair') || tw.kind.endsWith('repair'))) this.drawRepairSpark(tw, size);
      }
    }

    for (const s of g.studs) {
      const sx = L.lawn.x + s.x * L.cellW;
      const sy = this.cellBottom(s.row) - size * (s.missile ? 0.5 : 0.46);
      if (s.missile) {
        const d = size * 0.46;
        ctx.save();
        ctx.globalAlpha = 0.55;
        shape(ctx, ellipsePts(sx - d * 0.35, sy + d * 0.15, d * 0.28, d * 0.16, 8), mulberry32(s.id), {
          fill: '#ffb15a',
          stroke: 'none',
        });
        ctx.restore();
        ctx.save();
        ctx.translate(sx, sy);
        ctx.rotate(-0.55);
        ctx.drawImage(sprite('missile', this.px(d), 0), -d / 2, -d / 2, d, d);
        ctx.restore();
      } else if (s.boomerang) {
        const d = size * 0.34;
        ctx.save();
        ctx.translate(sx, sy);
        ctx.rotate((s.boomDir ?? 1) * t * 10);
        ctx.drawImage(sprite('boomerangStud', this.px(d), 0), -d / 2, -d / 2, d, d);
        ctx.restore();
      } else if (s.lob) {
        const p = Math.min(1, s.lobT ?? 0);
        const groundY = this.cellBottom(s.row) - size * 0.08;
        const peak = size * 0.86;
        const lobY = groundY - size * 0.42 - Math.sin(Math.PI * p) * peak;
        const d = size * 0.24;
        const from = s.lobFrom ?? s.x;
        const to = s.lobTo ?? s.x;
        const lobSprite = s.burr ? 'burrStud' : s.ice ? 'iceStud' : s.zap ? 'zapStud' : s.acid ? 'acidStud' : 'stud';
        ctx.save();
        ctx.globalAlpha = 0.45;
        const trail: { x: number; y: number }[] = [];
        for (let i = 0; i <= 8; i++) {
          const tp = (i / 8) * p;
          const tx = L.lawn.x + (from + (to - from) * tp) * L.cellW;
          const ty = groundY - size * 0.42 - Math.sin(Math.PI * tp) * peak;
          trail.push({ x: tx, y: ty });
        }
        if (trail.length > 1) line(ctx, trail, mulberry32(s.id + 4), 2.2, '#6e9ce8', 0.6);
        ctx.restore();
        ctx.save();
        ctx.globalAlpha = 0.34;
        shape(ctx, ellipsePts(sx, groundY, d * 0.85, d * 0.26, 10), mulberry32(s.id + 9), {
          fill: INK,
          stroke: 'none',
        });
        ctx.restore();
        ctx.drawImage(sprite(lobSprite, this.px(d), 0), sx - d / 2, lobY - d / 2, d, d);
      } else {
        const d = size * 0.2;
        ctx.save();
        ctx.globalAlpha = 0.5;
        line(ctx, [{ x: sx - d * 2.2, y: sy }, { x: sx - d * 0.8, y: sy }], mulberry32(s.id), 2, s.ice ? PAL.iceDeep : s.zap ? PAL.zapDeep : s.acid ? PAL.acidDeep : INK, 0.5);
        ctx.restore();
        ctx.drawImage(
          sprite(s.icicle || s.ice ? 'iceStud' : s.quill ? 'quillStud' : s.zap ? 'zapStud' : s.acid ? 'acidStud' : 'stud', this.px(d), 0),
          sx - d / 2,
          sy - d / 2,
          d,
          d,
        );
      }
    }

    if (v.hover && v.selected && !v.paused && !g.sellMode) {
      const tile = g.grid[v.hover.row][v.hover.col];
      const into = tile ? mergeInto(v.selected, tile.kind, g.level.extraMerges) : null;
      if (into && g.canPlace(v.selected, v.hover.row, v.hover.col) === 'ok') {
        const cx = L.lawn.x + (v.hover.col + 0.5) * L.cellW;
        this.drawTowerSprite(into, cx, this.cellBottom(v.hover.row), size, frame, 1, 0.82);
      }
    }

    this.drawVeil(g, t);
    this.drawEffects(v, false);
  }

  private drawVeil(g: Game, t: number) {
    const veil = g.level.veil;
    if (!veil) return;
    const ctx = this.ctx;
    const L = this.L;
    const rows = veil.kind === 'night' ? [0, 1, 2, 3, 4] : (veil.rows ?? []);
    ctx.save();
    for (const row of rows) {
      for (let c = veil.fromCol; c < COLS; c++) {
        const cx = L.lawn.x + (c + 0.5) * L.cellW;
        const cy = L.lawn.y + (row + 0.45) * L.cellH;
        const rng = mulberry32(4000 + row * 17 + c);
        for (let i = 0; i < 3; i++) {
          const ox = Math.sin(t * 0.7 + i * 2 + c) * 8;
          const oy = Math.cos(t * 0.5 + row + i) * 5;
          ctx.globalAlpha = veil.kind === 'night' ? 0.22 + i * 0.06 : 0.34 + i * 0.08;
          shape(
            ctx,
            ellipsePts(cx + ox + (rng() - 0.5) * 10, cy + oy, L.cellW * 0.55, L.cellH * 0.42, 12),
            rng,
            { fill: veil.kind === 'night' ? '#161a33' : '#f4f8fc', stroke: 'none' },
          );
        }
      }
    }
    ctx.restore();
    const labelX = L.lawn.x + (veil.fromCol + (COLS - veil.fromCol) / 2) * L.cellW;
    const labelY = L.lawn.y + (veil.kind === 'fog' ? 0.42 : 0.5) * L.cellH;
    inkText(ctx, veil.kind === 'fog' ? 'FOG' : 'NIGHT', labelX, labelY, {
      size: 22,
      fill: veil.kind === 'fog' ? '#5d7380' : '#d5def8',
      outline: 'none',
      shadow: false,
    });
    if (veil.kind === 'night') {
      const x = L.lawn.x + veil.fromCol * L.cellW;
      ctx.save();
      ctx.setLineDash([8, 8]);
      ctx.strokeStyle = 'rgba(255, 236, 170, 0.85)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(x, L.lawn.y + 6);
      ctx.lineTo(x, L.lawn.y + L.lawn.h - 6);
      ctx.stroke();
      ctx.restore();
    }
  }

  private drawTowerSprite(kind: TowerKind, cx: number, bottom: number, size: number, frame: number, hpRatio: number, alpha?: number) {
    let name: SpriteName;
    if (kind === 'wall') name = hpRatio < 0.34 ? 'wall2' : hpRatio < 0.67 ? 'wall1' : 'wall0';
    else if (kind === 'bastion') name = hpRatio < 0.34 ? 'bastion2' : hpRatio < 0.67 ? 'bastion1' : 'bastion0';
    else if (kind === 'spike') name = hpRatio < 0.34 ? 'spike2' : hpRatio < 0.67 ? 'spike1' : 'spike0';
    else if (kind === 'smacker') name = 'smacker';
    else if (kind === 'spikedfist') name = 'spikedfist';
    else if (kind === 'spring') name = 'spring';
    else if (kind === 'goldknuckle') name = 'goldknuckle';
    else if (kind === 'skybank') name = 'skybank';
    else if (kind === 'boomfist') name = 'boomfist';
    else if (kind === 'flakspring') name = 'flakspring';
    else if (kind === 'doublepuncher') name = 'doublepuncher';
    else if (kind === 'spikespring') name = 'spikespring';
    else if (kind === 'superspring') name = 'superspring';
    else if (kind === 'thunderfist') name = 'thunderfist';
    else if (kind === 'meltknuckle') name = 'meltknuckle';
    else if (kind === 'zapspring') name = 'zapspring';
    else if (kind === 'acidspring') name = 'acidspring';
    else if (kind === 'bricktrick') name = 'bricktrick';
    else name = kind as SpriteName;
    const o = alpha === undefined ? {} : { alpha };
    if (isFloorKind(kind)) this.drawSprite(name, cx, bottom + size * 0.06, size * 0.96, frame, o);
    else this.drawSprite(name, cx, bottom, size, frame, o);
  }

  private drawTripleBadge(x: number, y: number) {
    const w = 22;
    const h = 16;
    shape(this.ctx, rectPts(x, y, w, h, 6), mulberry32(1818), { fill: PAL.gold, lw: 2.1 });
    inkText(this.ctx, '3', x + w / 2, y + h / 2, {
      size: 12,
      fill: INK,
      outline: 'none',
      shadow: false,
    });
  }

  /** Keep the gold 3 and upgrade badges on the stacked tower art. */
  private tripleBadgeY(bottom: number, size: number, floor: boolean, cellTop?: number) {
    const y = bottom - size * (floor ? 0.38 : 0.52);
    if (cellTop === undefined) return y;
    return Math.max(cellTop + 4, Math.min(y, bottom - 18));
  }

  private drawTower(tw: Tower, size: number, frame: number) {
    const L = this.L;
    let cx = L.lawn.x + (tw.col + 0.5) * L.cellW;
    const bottom = this.cellBottom(tw.row);
    const ratio = tw.hp / tw.maxHp;
    if (tw.hitT > 0) cx += Math.sin(tw.placedT * 70) * 1.8;
    const lobGun =
      tw.kind === 'lobber' ||
      tw.kind === 'haillobber' ||
      tw.kind === 'crashlobber' ||
      tw.kind === 'skybastion' ||
      tw.kind === 'goolobber' ||
      tw.kind === 'twinlobber' ||
      tw.kind === 'skyrepeater' ||
      tw.kind === 'burrlobber' ||
      tw.kind === 'skyharvester' ||
      tw.kind === 'mortarlobber' ||
      tw.kind === 'springlobber' ||
      tw.kind === 'stormlobber' ||
      tw.kind === 'acidmortar' ||
      tw.kind === 'frostmortar' ||
      tw.kind === 'stormsky';
    const gun =
      tw.kind === 'shooter' ||
      tw.kind === 'bastion' ||
      tw.kind === 'missiler' ||
      tw.kind === 'twin' ||
      tw.kind === 'ice' ||
      tw.kind === 'frostrepeater' ||
      tw.kind === 'blizzard' ||
      tw.kind === 'brawler' ||
      tw.kind === 'quillshooter' ||
      tw.kind === 'iciclespike' ||
      tw.kind === 'coinshooter' ||
      tw.kind === 'frostbank' ||
      tw.kind === 'boomshooter' ||
      tw.kind === 'antiairturret' ||
      tw.kind === 'frostspring' ||
      tw.kind === 'tingling' ||
      tw.kind === 'corroding' ||
      tw.kind === 'shockwall' ||
      tw.kind === 'sparkrepeater' ||
      tw.kind === 'frostvolt' ||
      tw.kind === 'sparkbank' ||
      tw.kind === 'acidwall' ||
      tw.kind === 'venomrepeater' ||
      tw.kind === 'slushacid' ||
      tw.kind === 'acidmint' ||
      tw.kind === 'acidzapper' ||
      tw.kind === 'voltcannon' ||
      tw.kind === 'acidblaster' ||
      tw.kind === 'missilefort' ||
      tw.kind === 'tripleshot' ||
      tw.kind === 'elementcannon' ||
      tw.kind === 'coinbastion' ||
      tw.kind === 'starblaster' ||
      lobGun;
    const punch =
      tw.kind === 'smacker' ||
      tw.kind === 'frostfist' ||
      tw.kind === 'fortfist' ||
      tw.kind === 'brawler' ||
      tw.kind === 'stickyslammer' ||
      tw.kind === 'megasmacker' ||
      tw.kind === 'spikedfist' ||
      tw.kind === 'goldknuckle' ||
      tw.kind === 'boomfist' ||
      tw.kind === 'doublepuncher' ||
      tw.kind === 'thunderfist' ||
      tw.kind === 'meltknuckle' ||
      tw.kind === 'spikedbruiser' ||
      tw.kind === 'meltcrusher' ||
      tw.kind === 'iceknight' ||
      isSpringKind(tw.kind);
    if (gun) cx -= tw.recoil * (lobGun ? 7 : 4);
    if (punch) cx += tw.recoil * 3;
    const pop = tw.placedT < 0.3 ? 1 + Math.sin((tw.placedT / 0.3) * Math.PI) * 0.18 : 1;
    this.ctx.save();
    this.ctx.translate(cx, bottom);
    this.ctx.scale(pop, 2 - pop);
    if (lobGun) this.ctx.rotate(-tw.recoil * 0.18);
    const punchName: SpriteName | null =
      tw.recoil > 0.35
        ? tw.kind === 'smacker'
          ? 'smackerPunch'
          : tw.kind === 'frostfist'
            ? 'frostfistPunch'
            : tw.kind === 'fortfist'
              ? 'fortfistPunch'
              : tw.kind === 'brawler'
                ? 'brawlerPunch'
                : tw.kind === 'stickyslammer'
                  ? 'stickyslammerPunch'
                  : tw.kind === 'megasmacker'
                    ? 'megasmackerPunch'
                    : tw.kind === 'spikedfist'
                      ? 'spikedfistPunch'
                      : tw.kind === 'spring'
                        ? 'springPunch'
                        : tw.kind === 'goldknuckle'
                          ? 'goldknucklePunch'
                          : tw.kind === 'skybank'
                            ? 'skybankPunch'
                            : tw.kind === 'boomfist'
                              ? 'boomfistPunch'
                              : tw.kind === 'flakspring'
                                ? 'flakspringPunch'
                                : tw.kind === 'doublepuncher'
                                  ? 'doublepuncherPunch'
                                  : tw.kind === 'spikespring'
                                    ? 'spikespringPunch'
                                    : tw.kind === 'superspring'
                                      ? 'superspringPunch'
                                      : tw.kind === 'thunderfist'
                                        ? 'thunderfistPunch'
                                        : tw.kind === 'meltknuckle'
                                          ? 'meltknucklePunch'
                                          : tw.kind === 'zapspring'
                                            ? 'zapspringPunch'
                                            : tw.kind === 'acidspring'
                                              ? 'acidspringPunch'
                                              : tw.kind === 'bouncerfort' ||
                                          tw.kind === 'antiairturret' ||
                                          tw.kind === 'springlobber' ||
                                          tw.kind === 'frostspring' ||
                                          tw.kind === 'snarespring'
                                        ? 'springPunch'
                                        : null
        : null;
    const drawSize = isTripleKind(tw.kind) ? Math.min(size * 1.02, L.cellW * 0.94, L.cellH * 0.98) : size;
    if (punchName) this.drawSprite(punchName, 0, 0, size, frame);
    else if (tw.kind === 'bricktrick' && !tw.disguised) this.drawSprite('bricktrickOpen', 0, 0, drawSize, frame);
    else this.drawTowerSprite(tw.kind, 0, 0, drawSize, frame, ratio);
    this.ctx.restore();
    if (gun && tw.recoil > 0.6) {
      const mx = cx + size * (tw.kind === 'twin' || tw.kind === 'tripleshot' || tw.kind === 'blizzard' || tw.kind === 'twinlobber' ? 0.28 : lobGun ? 0.22 : 0.44);
      const my = bottom - size * (tw.kind === 'missiler' ? 0.62 : lobGun ? 0.7 : 0.46);
      const flash =
        tw.kind === 'missiler'
          ? '#ffb15a'
          : tw.kind === 'ice' || tw.kind === 'frostrepeater' || tw.kind === 'blizzard' || tw.kind === 'haillobber' || tw.kind === 'iciclespike'
            ? PAL.iceTop
            : tw.kind === 'quillshooter'
              ? PAL.steelHi
              : '#fff7c2';
      shape(this.ctx, starburstPts(mx, my, size * 0.12, size * 0.05, 6, mulberry32(tw.id + frame)), mulberry32(3), {
        fill: flash,
        lw: 2,
        sketch: false,
      });
      if (tw.kind === 'twin' || tw.kind === 'tripleshot' || tw.kind === 'blizzard' || tw.kind === 'twinlobber') {
        shape(this.ctx, starburstPts(cx + size * 0.52, my, size * 0.1, size * 0.04, 6, mulberry32(tw.id + frame + 2)), mulberry32(4), {
          fill: flash,
          lw: 2,
          sketch: false,
        });
      }
    }
    if (tw.kind !== 'trap' && tw.kind !== 'permafrost' && ratio < 1) this.hpBar(cx, bottom - size * 0.9, size * 0.6, ratio);
    if (tw.zapT > 0 && !isFloorKind(tw.kind)) this.drawZap(tw, size);
    if (tw.freezeT > 0 && !isFloorKind(tw.kind)) this.drawFreeze(tw, size);
    if (tw.webT > 0 && !isFloorKind(tw.kind)) this.drawWeb(tw, size);
    const shown = displayLevel(tw.kind, this.boardLevels);
    if (isTripleKind(tw.kind)) {
      const cellTop = L.lawn.y + tw.row * L.cellH;
      const drawSize = Math.min(size * 1.02, L.cellW * 0.94, L.cellH * 0.98);
      const badgeY = this.tripleBadgeY(bottom, drawSize, isFloorKind(tw.kind), cellTop);
      this.drawTripleBadge(cx - drawSize * 0.4, badgeY);
      if (shown > 1) this.drawLevelBadge(cx + drawSize * 0.38, badgeY, shown);
    } else if (shown > 1) {
      const cellTop = L.lawn.y + tw.row * L.cellH;
      const badgeY = Math.max(cellTop + 4, Math.min(bottom - size * 0.92, bottom - 22));
      this.drawLevelBadge(cx + size * 0.38, badgeY, shown);
    }
  }

  private drawZap(tw: Tower, size: number) {
    const L = this.L;
    const cx = L.lawn.x + (tw.col + 0.5) * L.cellW;
    const cy = L.lawn.y + (tw.row + 0.42) * L.cellH;
    const ctx = this.ctx;
    ctx.save();
    ctx.globalAlpha = 0.9;
    const rng = mulberry32(tw.id + Math.floor(tw.zapT * 20));
    for (let i = 0; i < 4; i++) {
      const x1 = cx + (rng() - 0.5) * size * 0.7;
      const y1 = cy + (rng() - 0.5) * size * 0.6;
      line(
        ctx,
        [
          { x: x1, y: y1 },
          { x: x1 + 8, y: y1 - 10 },
          { x: x1 + 2, y: y1 - 4 },
          { x: x1 + 12, y: y1 - 16 },
        ],
        rng,
        2.2,
        PAL.iceTop,
        0.4,
      );
    }
    ctx.restore();
    this.comicTag('ZAP!', cx, cy - size * 0.55, '#cbb8f0', 16);
  }

  private drawFreeze(tw: Tower, size: number) {
    const L = this.L;
    const cx = L.lawn.x + (tw.col + 0.5) * L.cellW;
    const cy = L.lawn.y + (tw.row + 0.42) * L.cellH;
    const ctx = this.ctx;
    ctx.save();
    ctx.globalAlpha = 0.55;
    ctx.fillStyle = 'rgba(160, 220, 245, 0.55)';
    ctx.beginPath();
    ctx.roundRect(cx - size * 0.42, cy - size * 0.42, size * 0.84, size * 0.84, 10);
    ctx.fill();
    ctx.restore();
    this.comicTag('FROZEN!', cx, cy - size * 0.55, '#c8f2ff', 15);
  }

  private drawWeb(tw: Tower, size: number) {
    const L = this.L;
    const cx = L.lawn.x + (tw.col + 0.5) * L.cellW;
    const cy = L.lawn.y + (tw.row + 0.42) * L.cellH;
    const ctx = this.ctx;
    const rng = mulberry32(tw.id + 44);
    ctx.save();
    ctx.globalAlpha = 0.85;
    for (let i = 0; i < 4; i++) {
      line(
        ctx,
        [
          { x: cx - size * 0.38, y: cy - size * 0.28 + i * 8 },
          { x: cx + size * 0.38, y: cy - size * 0.18 + i * 7 },
        ],
        rng,
        1.8,
        '#efe6ff',
        0.4,
      );
    }
    ctx.restore();
    this.comicTag('WEB!', cx, cy - size * 0.55, '#cbb8d8', 15);
  }

  private drawScorched(g: Game, t: number) {
    if (!g.endless) return;
    const L = this.L;
    const ctx = this.ctx;
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        if (!g.scorched[r]?.[c]) continue;
        const x = L.lawn.x + c * L.cellW;
        const y = L.lawn.y + r * L.cellH;
        ctx.save();
        ctx.globalAlpha = 0.55 + Math.sin(t * 4 + r + c) * 0.08;
        ctx.fillStyle = 'rgba(196, 74, 18, 0.38)';
        ctx.fillRect(x + 4, y + 4, L.cellW - 8, L.cellH - 8);
        ctx.restore();
        const rng = mulberry32(7000 + r * 13 + c);
        line(
          ctx,
          [
            { x: x + 14, y: y + L.cellH * 0.62 },
            { x: x + L.cellW * 0.38, y: y + L.cellH * 0.4 },
            { x: x + L.cellW * 0.62, y: y + L.cellH * 0.7 },
            { x: x + L.cellW - 16, y: y + L.cellH * 0.46 },
          ],
          rng,
          3.2,
          '#ff8a2a',
          0.5,
        );
        this.comicTag('SCORCHED!', x + L.cellW / 2, y + 16, '#ffb15a', 11);
      }
    }
  }

  private drawGoo(e: Enemy, size: number) {
    const L = this.L;
    const cx = L.lawn.x + e.x * L.cellW;
    const by = this.cellBottom(e.row);
    this.ctx.save();
    this.ctx.globalAlpha = Math.min(1, e.slowT / 0.4);
    shape(this.ctx, ellipsePts(cx, by - 2, size * 0.34, size * 0.08, 14), mulberry32(e.id), {
      fill: PAL.yellow,
      lw: 2,
      sketch: false,
    });
    this.ctx.restore();
  }

  private drawChill(e: Enemy, size: number) {
    const L = this.L;
    const cx = L.lawn.x + e.x * L.cellW;
    const by = this.cellBottom(e.row);
    this.ctx.save();
    this.ctx.globalAlpha = Math.min(1, e.chillT / 0.5);
    shape(this.ctx, ellipsePts(cx, by - 2, size * 0.32, size * 0.08, 14), mulberry32(e.id + 11), {
      fill: PAL.ice,
      lw: 2,
      sketch: false,
    });
    this.ctx.restore();
  }

  private drawEnemy(e: Enemy, size: number, frame: number, g: Game) {
    const L = this.L;
    if (e.combo) {
      const combo = comboLookup(e.combo);
      if (combo) {
        const cx = L.lawn.x + e.x * L.cellW;
        const bottom = this.cellBottom(e.row);
        const partner = combo.base === combo.a ? combo.b : combo.a;
        this.drawComboCreature(combo.base, partner, cx, bottom, size * 0.92, frame, g.time);
        if (e.hp < e.maxHp) this.hpBar(cx, bottom - size * 0.95, size * 0.5, e.hp / e.maxHp);
        return;
      }
    }
    if (g.duo) {
      this.ctx.save();
      this.ctx.beginPath();
      this.ctx.rect(L.lawn.x, L.lawn.y - 8, L.lawn.w, L.lawn.h + 16);
      this.ctx.clip();
    }
    let cx = L.lawn.x + e.x * L.cellW;
    const ground = this.cellBottom(e.row);
    let bottom = ground;
    const slow = e.slowT > 0 ? 0.45 : e.chillT > 0 ? 0.72 : 1;
    const a = e.age * e.rage * slow;
    let sx = 1;
    let sy = 1;
    let rot = 0;
    let lift = 0;
    if (e.hopT > 0 && e.hopMax > 0) {
      const p = 1 - e.hopT / e.hopMax;
      lift = Math.sin(Math.PI * p) * size * (e.kind === 'pogo' || e.kind === 'flea' ? 0.72 : 0.48);
      bottom -= lift;
      rot = (e.kind === 'pogo' || e.kind === 'flea' ? -0.35 : -0.55) * Math.sin(Math.PI * p);
    }
    if (e.hitT > 0) {
      cx += (e.hitT / 0.18) * 4;
      sx = 1.08;
      sy = 0.92;
    }
    if (e.reviveT > 0) {
      const k = 0.5 + 0.5 * Math.sin(e.reviveT * 28);
      sx *= 1 + k * 0.16;
      sy *= 1 - k * 0.12;
    }
    const alpha = (e.x > COLS + 0.1 ? Math.max(0.35, 1 - (e.x - COLS - 0.1) * 2) : 1) * this.hiddenAlpha(e, g);
    if (lift > 4) {
      this.ctx.save();
      this.ctx.globalAlpha = 0.28 * alpha;
      shape(this.ctx, ellipsePts(cx, ground - 2, size * 0.28, size * 0.07, 12), mulberry32(e.id + 3), {
        fill: INK,
        stroke: 'none',
      });
      this.ctx.restore();
    }
    if (e.kind === 'blob') {
      const hop = Math.abs(Math.sin(a * 5 + e.id));
      bottom -= e.eating || lift > 0 ? 0 : hop * size * 0.08;
      const squash = e.eating ? Math.sin(a * 12) * 0.06 : (1 - hop) * 0.12;
      sx *= 1 + squash;
      sy *= 1 - squash;
      if (e.reviveT > 0) {
        this.ctx.save();
        this.ctx.globalAlpha = 0.45;
        shape(this.ctx, starburstPts(cx, bottom - size * 0.4, size * 0.42, size * 0.22, 10, mulberry32(e.id + frame), 0.7), mulberry32(4), {
          fill: '#d8f5b0',
          lw: 2,
          sketch: false,
        });
        this.ctx.restore();
      }
      this.drawSprite('blob', cx, bottom, size * 0.86, frame, { sx, sy, alpha, rot });
    } else if (e.kind === 'beetle') {
      if (e.eating) rot += Math.sin(a * 10) * 0.06;
      const step = Math.floor(a * 6) % 2 === 0 ? 'beetleA' : 'beetleB';
      this.drawSprite(e.eating ? 'beetleA' : step, cx, bottom, size * 1.02, frame, { sx, sy, rot, alpha });
    } else if (e.kind === 'pogo') {
      const sprung = lift > size * 0.2 || Math.floor(a * 7) % 2 === 0;
      this.drawSprite(sprung ? 'pogoA' : 'pogoB', cx, bottom, size * 0.98, frame, { sx, sy, rot, alpha });
    } else if (e.kind === 'crab') {
      if (e.eating) rot += Math.sin(a * 14) * 0.05;
      const bob = e.eating ? 0 : Math.abs(Math.sin(a * 6)) * 2;
      this.drawSprite(e.eating ? 'crabChomp' : 'crabWalk', cx, bottom + bob, size * 1.05, frame, { sx, sy, rot, alpha });
    } else if (e.kind === 'wisp') {
      const bob = Math.sin(a * 3 + e.id) * size * 0.06;
      this.drawSprite('wisp', cx, bottom - bob, size * 0.92, frame, { sx, sy, rot, alpha: alpha * 0.82 });
    } else if (e.kind === 'skitter') {
      const bob = Math.abs(Math.sin(a * 16)) * 3;
      sx *= 1 + Math.sin(a * 18) * 0.04;
      this.drawSprite('skitter', cx, bottom + bob, size * 0.88, frame, { sx, sy, rot, alpha });
    } else if (e.kind === 'moth') {
      const flap = Math.sin(a * 10) * 0.08;
      const snag = e.eating;
      lift = (snag ? size * 0.1 : size * 0.28) + Math.sin(a * 4) * size * (snag ? 0.02 : 0.06);
      if (snag) rot += Math.sin(a * 14) * 0.1;
      bottom = ground - lift;
      this.drawSprite('moth', cx, bottom, size * 1.02, frame, { sx: sx + flap, sy, rot, alpha });
    } else if (e.kind === 'flyingAnt') {
      const flap = Math.floor(a * 12) % 2 === 0;
      const snag = e.eating;
      lift = (snag ? size * 0.12 : size * 0.36) + Math.sin(a * 6) * size * (snag ? 0.02 : 0.04);
      if (snag) rot += Math.sin(a * 16) * 0.1;
      bottom = ground - lift;
      this.ctx.save();
      this.ctx.globalAlpha = 0.4 * alpha;
      shape(this.ctx, ellipsePts(cx, ground - 2, size * 0.32, size * 0.09, 12), mulberry32(e.id + 5), {
        fill: INK,
        stroke: 'none',
      });
      this.ctx.restore();
      this.drawSprite(flap ? 'flyingAntA' : 'flyingAntB', cx, bottom, size * 1.18, frame, { sx, sy, rot, alpha });
    } else if (e.kind === 'leech') {
      if (e.eating) rot += Math.sin(a * 10) * 0.05;
      const step = Math.floor(a * 6) % 2 === 0 ? 'leechA' : 'leechB';
      this.drawSprite(step, cx, bottom, size * 1.02, frame, { sx, sy, rot, alpha });
    } else if (e.kind === 'bumble') {
      const flap = Math.floor(a * 12) % 2 === 0;
      lift = size * 0.34 + Math.sin(a * 7) * size * 0.05;
      bottom = ground - lift;
      this.ctx.save();
      this.ctx.globalAlpha = 0.4 * alpha;
      shape(this.ctx, ellipsePts(cx, ground - 2, size * 0.3, size * 0.08, 12), mulberry32(e.id + 5), {
        fill: INK,
        stroke: 'none',
      });
      this.ctx.restore();
      this.drawSprite(flap ? 'bumbleA' : 'bumbleB', cx, bottom, size * 1.12, frame, { sx, sy, rot, alpha });
    } else if (e.kind === 'stink') {
      if (e.eating) rot += Math.sin(a * 10) * 0.05;
      this.drawSprite('stink', cx, bottom, size * 1.04, frame, { sx, sy, rot, alpha });
    } else if (e.kind === 'flea') {
      const sprung = lift > size * 0.16 || Math.floor(a * 9) % 2 === 0;
      this.drawSprite(sprung ? 'fleaA' : 'fleaB', cx, bottom, size * 0.78, frame, { sx, sy, rot, alpha });
    } else if (e.kind === 'kingCrab') {
      if (e.eating) rot += Math.sin(a * 14) * 0.05;
      const bob = e.eating ? 0 : Math.abs(Math.sin(a * 6)) * 2;
      this.drawSprite(e.eating ? 'kingCrabChomp' : 'kingCrabWalk', cx, bottom + bob, size * 1.42, frame, { sx, sy, rot, alpha });
    } else if (e.kind === 'skyHornet') {
      const flap = Math.floor(a * 12) % 2 === 0;
      lift = size * 0.4 + Math.sin(a * 7) * size * 0.05;
      bottom = ground - lift;
      this.ctx.save();
      this.ctx.globalAlpha = 0.4 * alpha;
      shape(this.ctx, ellipsePts(cx, ground - 2, size * 0.38, size * 0.1, 12), mulberry32(e.id + 5), {
        fill: INK,
        stroke: 'none',
      });
      this.ctx.restore();
      this.drawSprite(flap ? 'skyHornetA' : 'skyHornetB', cx, bottom, size * 1.46, frame, { sx, sy, rot, alpha });
    } else if (e.kind === 'magmaQueen') {
      if (e.eating) rot += Math.sin(a * 10) * 0.05;
      const step = Math.floor(a * 6) % 2 === 0 ? 'magmaQueenA' : 'magmaQueenB';
      this.drawSprite(step, cx, bottom, size * 1.4, frame, { sx, sy, rot, alpha });
    } else if (e.kind === 'sapBeetle') {
      if (e.eating) rot += Math.sin(a * 10) * 0.06;
      const step = Math.floor(a * 6) % 2 === 0 ? 'sapBeetleA' : 'sapBeetleB';
      this.drawSprite(step, cx, bottom, size * 1.04, frame, { sx, sy, rot, alpha });
    } else if (e.kind === 'ironHornet') {
      const flap = Math.floor(a * 12) % 2 === 0;
      lift = size * 0.32 + Math.sin(a * 6) * size * 0.04;
      bottom = ground - lift;
      this.drawSprite(flap ? 'ironHornetA' : 'ironHornetB', cx, bottom, size * 1.2, frame, { sx, sy, rot, alpha });
    } else if (e.kind === 'shellTank') {
      if (e.eating) rot += Math.sin(a * 8) * 0.04;
      this.drawSprite('shellTank', cx, bottom, size * 1.28, frame, { sx, sy, rot, alpha });
    } else if (e.kind === 'thief') {
      if (e.eating) rot += Math.sin(a * 12) * 0.06;
      this.drawSprite('thief', cx, bottom, size * 0.98, frame, { sx, sy, rot, alpha });
    } else if (e.kind === 'hopper') {
      const sprung = lift > size * 0.16 || Math.floor(a * 8) % 2 === 0;
      this.drawSprite(sprung ? 'hopperA' : 'hopperB', cx, bottom, size * 0.94, frame, { sx, sy, rot, alpha });
    } else if (e.kind === 'splitMite') {
      this.drawSprite('splitMite', cx, bottom, size * 1.06, frame, { sx, sy, rot, alpha });
    } else if (e.kind === 'miniMite') {
      this.drawSprite('miniMite', cx, bottom, size * 0.68, frame, { sx, sy, rot, alpha });
    } else if (e.kind === 'lakeLice') {
      if (e.eating) rot += Math.sin(a * 10) * 0.05;
      const step = Math.floor(a * 6) % 2 === 0 ? 'lakeLiceA' : 'lakeLiceB';
      this.drawSprite(step, cx, bottom, size * 1.02, frame, { sx, sy, rot, alpha });
    } else if (e.kind === 'metalAnt') {
      if (e.eating) rot += Math.sin(a * 8) * 0.04;
      const step = Math.floor(a * 5) % 2 === 0 ? 'metalAntA' : 'metalAntB';
      this.drawSprite(step, cx, bottom, size * 1.16, frame, { sx, sy, rot, alpha });
    } else if (e.kind === 'xray') {
      if (e.eating) rot += Math.sin(a * 10) * 0.05;
      const step = Math.floor(a * 6) % 2 === 0 ? 'xrayA' : 'xrayB';
      this.drawSprite(step, cx, bottom, size * 1.04, frame, { sx, sy, rot, alpha });
    } else if (e.kind === 'bubbleBug') {
      this.drawSprite('bubbleBug', cx, bottom, size * 1.02, frame, { sx, sy, rot, alpha });
    } else if (e.kind === 'tunnelWorm') {
      const dip = e.burrowId >= 0 ? size * 0.18 : 0;
      const step = Math.floor(a * 7) % 2 === 0 ? 'tunnelWormA' : 'tunnelWormB';
      this.drawSprite(step, cx, bottom + dip, size * 1.04, frame, { sx, sy, rot, alpha: e.burrowId >= 0 ? 0.7 : alpha });
    } else if (e.kind === 'medicMoth') {
      const flap = Math.floor(a * 12) % 2 === 0;
      lift = size * 0.32 + Math.sin(a * 6) * size * 0.04;
      bottom = ground - lift;
      this.drawSprite(flap ? 'medicMothA' : 'medicMothB', cx, bottom, size * 1.12, frame, { sx, sy, rot, alpha });
    } else if (e.kind === 'rocketRoach') {
      const step = Math.floor(a * 8) % 2 === 0 ? 'rocketRoachA' : 'rocketRoachB';
      this.drawSprite(step, cx, bottom, size * 1.02, frame, { sx, sy, rot, alpha });
    } else if (e.kind === 'mirrorBeetle') {
      const step = Math.floor(a * 6) % 2 === 0 ? 'mirrorBeetleA' : 'mirrorBeetleB';
      this.drawSprite(step, cx, bottom, size * 1.06, frame, { sx, sy, rot, alpha });
    } else if (e.kind === 'snowBeetle') {
      if (e.eating) rot += Math.sin(a * 10) * 0.05;
      const step = Math.floor(a * 6) % 2 === 0 ? 'snowBeetleA' : 'snowBeetleB';
      this.drawSprite(step, cx, bottom, size * 1.06, frame, { sx, sy, rot, alpha });
    } else if (e.kind === 'webSpider') {
      if (e.eating) rot += Math.sin(a * 10) * 0.05;
      const step = Math.floor(a * 7) % 2 === 0 ? 'webSpiderA' : 'webSpiderB';
      this.drawSprite(step, cx, bottom, size * 1.08, frame, { sx, sy, rot, alpha });
    } else if (e.kind === 'ghostGnat') {
      const step = Math.floor(a * 10) % 2 === 0 ? 'ghostGnatA' : 'ghostGnatB';
      this.drawSprite(step, cx, bottom, size * 0.96, frame, { sx, sy, rot, alpha: e.faded ? 0.28 : alpha });
    } else if (e.kind === 'glueSlug') {
      const step = Math.floor(a * 5) % 2 === 0 ? 'glueSlugA' : 'glueSlugB';
      this.drawSprite(step, cx, bottom, size * 1.04, frame, { sx, sy, rot, alpha });
    } else if (e.kind === 'ramRhino') {
      if (e.eating) rot += Math.sin(a * 12) * 0.06;
      const step = Math.floor(a * 7) % 2 === 0 ? 'ramRhinoA' : 'ramRhinoB';
      this.drawSprite(step, cx, bottom, size * 1.1, frame, { sx, sy, rot, alpha });
    } else if (e.kind === 'bugKing') {
      if (e.eating) rot += Math.sin(a * 8) * 0.04;
      const cracked = e.crownCracked;
      const step = Math.floor(a * 5) % 2 === 0 ? (cracked ? 'bugKingCrackA' : 'bugKingA') : cracked ? 'bugKingCrackB' : 'bugKingB';
      this.drawSprite(step, cx, bottom, size * 1.48, frame, { sx, sy, rot, alpha });
    } else if (e.kind === 'termite') {
      if (e.eating) rot += Math.sin(a * 14) * 0.08;
      const step = Math.floor(a * 8) % 2 === 0 ? 'termiteA' : 'termiteB';
      this.drawSprite(step, cx, bottom, size * 1.02, frame, { sx, sy, rot, alpha });
    } else if (e.kind === 'smokeBug') {
      const step = Math.floor(a * 6) % 2 === 0 ? 'smokeBugA' : 'smokeBugB';
      this.drawSprite(step, cx, bottom, size * 1.04, frame, { sx, sy, rot, alpha });
    } else if (e.kind === 'balloonBug') {
      const flap = Math.floor(a * 8) % 2 === 0;
      if (!e.grounded) {
        const want = size * 0.16 + Math.sin(a * 5) * size * 0.03;
        const room = Math.max(0, ground - L.lawn.y - size * 0.98);
        lift = Math.min(want, room);
        bottom = ground - lift;
      }
      this.drawSprite(flap ? 'balloonBugA' : 'balloonBugB', cx, bottom, size * 1.02, frame, { sx, sy, rot, alpha });
    } else if (e.kind === 'bombBeetle') {
      const step = Math.floor(a * 6) % 2 === 0 ? 'bombBeetleA' : 'bombBeetleB';
      this.drawSprite(step, cx, bottom, size * 1.06, frame, { sx, sy, rot, alpha });
    } else if (e.kind === 'dizzyDragonfly') {
      const step = Math.floor(a * 10) % 2 === 0 ? 'dizzyDragonflyA' : 'dizzyDragonflyB';
      this.drawSprite(step, cx, bottom, size * 1.04, frame, { sx, sy, rot, alpha });
    } else if (e.kind === 'shellSnail') {
      const step = Math.floor(a * 4) % 2 === 0 ? 'shellSnailA' : 'shellSnailB';
      this.drawSprite(step, cx, bottom, size * 1.06, frame, { sx: e.hideT > 0 ? 0.92 : sx, sy: e.hideT > 0 ? 0.88 : sy, rot, alpha });
    } else if (e.kind === 'glowWorm') {
      const step = Math.floor(a * 6) % 2 === 0 ? 'glowWormA' : 'glowWormB';
      this.drawSprite(step, cx, bottom, size * 1.02, frame, { sx, sy, rot, alpha: e.chillT > 0 ? alpha * 0.7 : alpha });
    } else {
      const spinR = size * 0.22;
      const spin = lift > 0 ? -e.hopT * 18 : (cx - L.lawn.x) / spinR;
      if (!e.eating && lift === 0) {
        this.ctx.save();
        this.ctx.globalAlpha = 0.35 * alpha;
        line(this.ctx, [{ x: cx + size * 0.45, y: bottom - size * 0.1 }, { x: cx + size * 0.75, y: bottom - size * 0.1 }], mulberry32(e.id + frame), 2);
        line(this.ctx, [{ x: cx + size * 0.4, y: bottom - size * 0.3 }, { x: cx + size * 0.62, y: bottom - size * 0.3 }], mulberry32(e.id + frame + 1), 2);
        this.ctx.restore();
      }
      const bob = e.eating ? Math.sin(a * 14) * 2 : Math.sin(a * 20) * 1.2;
      this.drawRoller(cx, bottom + (lift > 0 ? 0 : bob), size * 0.9, frame, spin, alpha, rot);
    }
    const barH =
      e.kind === 'blob'
        ? 0.72
        : e.kind === 'beetle'
          ? 0.8
          : e.kind === 'pogo'
            ? 0.96
            : e.kind === 'moth' || e.kind === 'flyingAnt' || e.kind === 'bumble'
              ? 0.95
              : e.kind === 'crab' || e.kind === 'leech' || e.kind === 'stink'
                ? 0.78
          : e.kind === 'flea'
            ? 0.7
            : e.kind === 'kingCrab' || e.kind === 'magmaQueen' || e.kind === 'skyHornet' || e.kind === 'bugKing'
              ? 1.18
              : e.kind === 'sapBeetle'
                ? 0.82
                : e.kind === 'ironHornet'
                  ? 0.95
                  : e.kind === 'shellTank'
                    ? 0.88
                    : e.kind === 'miniMite'
                      ? 0.62
                      : e.kind === 'metalAnt'
                        ? 0.9
                        : e.kind === 'lakeLice'
                          ? 0.8
                          : 0.78;
    if (e.hp < e.maxHp) this.hpBar(cx, bottom - size * barH, size * 0.5, e.hp / e.maxHp);
    this.drawPowerCue(e, g, cx, bottom, size);
    if (g.duo) this.ctx.restore();
  }

  /** Persistent comic labels so powers read even in a still frame. */
  private drawPowerCue(e: Enemy, g: Game, cx: number, bottom: number, size: number) {
    const powers = g.level.powers;
    if (e.hopT > 0) {
      this.comicTag(
        e.kind === 'pogo' || e.kind === 'flea' ? 'BOING!' : 'HOP!',
        cx,
        bottom - size * 1.02,
        e.kind === 'pogo' || e.kind === 'flea' ? '#ffc2a1' : '#fde99a',
        20,
      );
      return;
    }
    if (e.reviveT > 0) {
      this.comicTag('AGAIN!', cx, bottom - size * 0.95, '#c8ec9f', 22);
      return;
    }
    if ((e.kind === 'moth' || e.kind === 'flyingAnt' || e.kind === 'bumble' || e.kind === 'ironHornet') && e.eating) {
      this.comicTag('SNAG!', cx, bottom - size * 0.95, '#f4a19a', 18);
      return;
    }
    if (e.kind === 'bumble' && e.buzzT > 0) {
      this.comicTag('BUZZ!', cx, bottom - size * 0.95, '#f2c43a', 18);
      return;
    }
    if (e.kind === 'blob' && powers.blobRevives && !e.revived && e.x <= COLS - 0.85) {
      this.comicTag('EXTRA!', cx + size * 0.28, bottom - size * 0.78, '#9fd46c', 15);
    }
    if (e.kind === 'beetle' && powers.beetleGlueImmune && this.standingOnTrap(e, g)) {
      this.comicTag('NOPE!', cx, bottom - size * 0.95, '#f8d55a', 20);
      return;
    }
    if (ENEMIES[e.kind].shell && !e.eating) {
      this.comicTag('SHELL', cx, bottom - size * (e.kind === 'moth' ? 1.05 : 0.92), '#d5dde6', 16);
    }
    if (ENEMIES[e.kind].lava) {
      this.comicTag('LAVA', cx, bottom - size * 0.95, '#ffb15a', 16);
    }
    if (ENEMIES[e.kind].water) {
      this.comicTag('WATER', cx, bottom - size * 0.95, '#8eecf4', 16);
    }
    if (ENEMIES[e.kind].metal) {
      this.comicTag('METAL', cx, bottom - size * 0.95, '#e4ebf0', 16);
    }
    if (e.kind === 'skyHornet' && e.swoopT > 0) {
      this.comicTag('SWOOP!', cx, bottom - size * 1.05, '#f2c43a', 18);
    }
    if (e.kind === 'sapBeetle' && e.eating) {
      this.comicTag('ZAP!', cx, bottom - size * 0.95, '#cbb8f0', 16);
    }
    if (isBossKind(e.kind)) {
      this.comicTag('BOSS', cx, bottom - size * 1.18, '#f4a19a', 14);
    }
    if (e.kind === 'ghostGnat' && e.faded) {
      const fadeY = Math.max(this.L.lawn.y + 36, Math.min(this.L.lawn.y + this.L.lawn.h - 18, bottom - size * 0.28));
      this.comicTag('FADE!', cx + size * 0.55, fadeY, '#d8d0f0', 16);
    }
    if (e.kind === 'glueSlug' && e.healing) {
      this.comicTag('HEAL!', cx, bottom - size * 0.95, '#c8f08a', 16);
    }
    if (e.kind === 'ramRhino' && e.charging) {
      this.comicTag('CHARGE!', cx, bottom - size * 0.98, '#ffd08a', 16);
    }
    if (e.kind === 'bugKing' && !e.crownCracked) {
      this.comicTag('CROWN', cx, bottom - size * 1.28, '#ffe27a', 15);
    }
    if (e.kind === 'bugKing' && e.crownCracked) {
      this.comicTag('CRACK!', cx, bottom - size * 1.28, '#ffb15a', 16);
    }
    if (e.kind === 'shellSnail' && e.hideT > 0) {
      this.comicTag('HIDE!', cx + size * 0.42, bottom - size * 0.72, '#e8b49a', 15);
    }
  }

  private drawSmokeRow(g: Game, r: number, size: number, t: number) {
    if ((g.smokeRow[r] ?? 0) <= 0) return;
    const L = this.L;
    const ctx = this.ctx;
    const y = L.lawn.y + r * L.cellH;
    const fade = Math.min(1, (g.smokeRow[r] ?? 0) / 0.35);
    ctx.save();
    ctx.beginPath();
    ctx.rect(L.lawn.x + 1, y + 1, L.lawn.w - 2, L.cellH - 2);
    ctx.clip();
    ctx.globalAlpha = 0.48 * fade;
    for (let i = 0; i < 9; i++) {
      const drift = Math.sin(t * 1.4 + i * 0.9) * size * 0.08;
      const bob = Math.cos(t * 1.1 + i * 0.7) * size * 0.05;
      const cx = L.lawn.x + (0.55 + i * 0.95) * L.cellW + drift;
      const cy = y + L.cellH * (0.42 + (i % 2) * 0.12) + bob;
      const rng = mulberry32(900 + r * 10 + i);
      ctx.fillStyle = i % 2 === 0 ? 'rgba(214, 218, 224, 0.92)' : 'rgba(196, 202, 210, 0.88)';
      ctx.beginPath();
      const puff = ellipsePts(cx, cy, size * 0.46, size * 0.28, 16, rng, 0.16);
      ctx.moveTo(puff[0].x, puff[0].y);
      for (let p = 1; p < puff.length; p++) ctx.lineTo(puff[p].x, puff[p].y);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = 'rgba(236, 239, 242, 0.55)';
      ctx.beginPath();
      ctx.ellipse(cx - size * 0.12, cy - size * 0.08, size * 0.16, size * 0.1, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  private drawLaserBeam(tw: Tower, _size: number) {
    const L = this.L;
    const ctx = this.ctx;
    const x0 = L.lawn.x + (tw.col + 0.7) * L.cellW;
    const x1 = L.lawn.x + L.lawn.w;
    const y = L.lawn.y + (tw.row + 0.48) * L.cellH;
    ctx.save();
    ctx.globalAlpha = Math.min(1, tw.beamT / 0.18);
    ctx.strokeStyle = '#9aeff8';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(x0, y);
    ctx.lineTo(x1, y);
    ctx.stroke();
    ctx.strokeStyle = '#fffdf7';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(x0, y);
    ctx.lineTo(x1, y);
    ctx.stroke();
    ctx.restore();
  }

  private drawRepairSpark(tw: Tower, size: number) {
    const L = this.L;
    const cx = L.lawn.x + (tw.col + 0.5) * L.cellW;
    const cy = L.lawn.y + (tw.row + 0.38) * L.cellH;
    this.comicTag('FIX!', cx, cy - size * 0.15, '#b6e08a', 14);
  }

  /** Fog wisps and night skitters fade while they are still inside the veil. */
  private hiddenAlpha(e: Enemy, g: Game) {
    const veil = g.level.veil;
    if (!veil || e.x < veil.fromCol) return 1;
    if (veil.kind === 'fog') {
      if (!veil.rows?.includes(e.row)) return 1;
      return e.kind === 'wisp' ? 0.2 : 0.4;
    }
    return e.kind === 'skitter' ? 0.22 : 0.45;
  }

  private standingOnTrap(e: Enemy, g: Game) {
    const col = Math.floor(e.x);
    if (col < 0 || col >= COLS) return false;
    const t = g.grid[e.row][col];
    return (t?.kind === 'trap' || t?.kind === 'permafrost' || t?.kind === 'razorgoo' || t?.kind === 'staticglue' || t?.kind === 'acidpuddle') && Math.abs(e.x - (col + 0.5)) < 0.45;
  }

  private comicTag(text: string, x: number, y: number, fill: string, size: number) {
    const ctx = this.ctx;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(-0.06);
    const rng = mulberry32(text.length * 97 + Math.round(x + y));
    shape(ctx, starburstPts(0, 0, size * 1.7, size * 1.15, 11, rng, 0.62), rng, { fill, lw: 2, sketch: false });
    inkText(ctx, text, 0, 0, { size, fill: '#fffdf7', lw: Math.max(3, size * 0.16) });
    ctx.restore();
  }

  private hpBar(cx: number, y: number, w: number, ratio: number) {
    const ctx = this.ctx;
    const h = 7;
    ctx.save();
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.roundRect(cx - w / 2 - 2, y - 2, w + 4, h + 4, 5);
    ctx.fill();
    ctx.fillStyle = '#fffdf7';
    ctx.fillRect(cx - w / 2, y, w, h);
    ctx.fillStyle = ratio > 0.6 ? '#7fd05b' : ratio > 0.3 ? '#f5c745' : '#ee6358';
    ctx.fillRect(cx - w / 2, y, w * Math.max(0, ratio), h);
    ctx.restore();
  }

  private drawRiftArrows(t: number, theme: Theme) {
    const ctx = this.ctx;
    const L = this.L;
    const color = fieldColors(theme).arrow;
    for (let r = 0; r < ROWS; r++) {
      const y = L.lawn.y + (r + 0.5) * L.cellH;
      const wob = Math.sin(t * 3 + r * 1.3) * 5;
      const tail = L.rift.x + L.rift.w * (L.portrait ? 0.95 : 0.6);
      const head = L.rift.x - (L.portrait ? 8 : 16) + wob;
      const rng = mulberry32(900 + r);
      const pts: Pt[] = [
        { x: tail, y: y + 3 },
        { x: (tail + head) / 2, y: y - 1 },
        { x: head + 10, y },
      ];
      line(ctx, pts, rng, 9, INK, 1);
      line(ctx, pts, rng, 4.5, color, 0.8);
      shape(
        ctx,
        [
          { x: head, y },
          { x: head + 18, y: y - 10 },
          { x: head + 15, y },
          { x: head + 18, y: y + 10 },
        ],
        rng,
        { fill: color, lw: 2.6, sketch: false, step: 6 },
      );
    }
  }

  // ---------- static art ----------

  private drawBanner(ctx: CanvasRenderingContext2D, b: Rect, rng: Rng) {
    const iconSize = b.h * 0.78;
    const stripX = b.x + iconSize * 0.95;
    const strip: Rect = { x: stripX, y: b.y + b.h * 0.5, w: b.x + b.w - stripX, h: b.h * 0.44 };
    shape(ctx, rectPts(strip.x + 5, strip.y + 5, strip.w, strip.h, 4), rng, { fill: INK, stroke: 'none' });
    shape(ctx, rectPts(strip.x, strip.y, strip.w, strip.h, 3), rng, { fill: PAL.red, lw: 3.4 });
    ctx.save();
    ctx.globalAlpha = 0.75;
    const rows = 2;
    const rh = strip.h / rows;
    line(ctx, [{ x: strip.x + 3, y: strip.y + rh }, { x: strip.x + strip.w - 3, y: strip.y + rh }], rng, 2);
    const bw = strip.h * 1.05;
    for (let r = 0; r < rows; r++) {
      for (let x = strip.x + (r % 2 ? bw / 2 : bw); x < strip.x + strip.w - 4; x += bw) {
        line(ctx, [{ x, y: strip.y + r * rh + 2 }, { x, y: strip.y + (r + 1) * rh - 2 }], rng, 2);
      }
    }
    ctx.restore();
    const icon = sprite('brickIcon', this.px(iconSize), 0);
    ctx.drawImage(icon, b.x, b.y + b.h * 0.14, iconSize, iconSize);
    for (const [x1, y1, x2, y2] of [
      [b.x + iconSize * 0.2, b.y + b.h * 0.18, b.x + iconSize * 0.05, b.y + b.h * 0.05],
      [b.x + iconSize * 0.5, b.y + b.h * 0.12, b.x + iconSize * 0.5, b.y - b.h * 0.02],
      [b.x + b.w - 20, b.y + b.h * 0.2, b.x + b.w - 4, b.y + b.h * 0.06],
      [b.x + b.w - 10, b.y + b.h * 0.34, b.x + b.w + 8, b.y + b.h * 0.3],
    ]) {
      line(ctx, [{ x: x1, y: y1 }, { x: x2, y: y2 }], rng, 3);
    }
    inkText(ctx, GAME_TITLE, strip.x + strip.w / 2, b.y + b.h * 0.5, {
      size: b.h * 0.6,
      fill: '#fffdf7',
      lw: b.h * 0.1,
      maxWidth: strip.w * 0.96,
    });
  }

  // ---------- HUD ----------

  private pill(r: Rect, seed: number, fill = DARK_PILL) {
    const ctx = this.ctx;
    const rng = mulberry32(seed);
    shape(ctx, rectPts(r.x + 4, r.y + 5, r.w, r.h, 16), rng, { fill: 'rgba(42,38,34,0.35)', stroke: 'none' });
    shape(ctx, rectPts(r.x, r.y, r.w, r.h, 16), rng, { fill, lw: 3.6 });
    ctx.save();
    ctx.globalAlpha = 0.25;
    shape(ctx, rectPts(r.x + 6, r.y + 6, r.w - 12, r.h - 12, 11), rng, { stroke: '#fff', lw: 1.6, sketch: false });
    ctx.restore();
  }

  private drawHud(v: ViewState) {
    const L = this.L;
    const g = v.game;
    const frame = this.boil(v.time);

    this.pill(L.livesPill, 101);
    const hs = Math.min(L.livesPill.h * 0.62, (L.livesPill.w - 20) / 3);
    for (let i = 0; i < 3; i++) {
      const name: SpriteName = i < g.lives ? 'heart' : 'heartEmpty';
      const img = sprite(name, this.px(hs), frame);
      const x = L.livesPill.x + L.livesPill.w / 2 + (i - 1) * hs * 1.1 - hs / 2;
      this.ctx.drawImage(img, x, L.livesPill.y + (L.livesPill.h - hs) / 2, hs, hs);
    }

    const bp = L.bricksPill;
    this.pill(bp, 102);
    const is = bp.h * 0.8;
    this.ctx.drawImage(sprite('brickIcon', this.px(is), 0), bp.x + 8, bp.y + (bp.h - is) / 2, is, is);
    inkText(this.ctx, String(g.bricks), bp.x + is + 8 + (bp.w - is - 16) / 2, bp.y + bp.h / 2, {
      size: bp.h * 0.6,
      fill: '#fffdf7',
      shadow: false,
      lw: 0,
      outline: 'none',
    });

    const wp = L.wavePill;
    this.pill(wp, 103);
    const shown = g.waveIndex + 1;
    const hot = g.endless && endlessScalingActive(g.waveIndex);
    inkText(this.ctx, g.endless ? (hot ? 'ENDLESS · HOT' : 'ENDLESS') : `L${g.levelId} WAVE`, wp.x + 16, wp.y + wp.h * 0.32, {
      size: wp.h * (hot ? 0.26 : 0.3),
      fill: '#fffdf7',
      align: 'left',
      shadow: false,
      outline: 'none',
    });
    inkText(this.ctx, g.endless ? `WAVE ${shown}` : `${shown} OF ${g.totalWaves}`, wp.x + 16, wp.y + wp.h * 0.68, {
      size: wp.h * 0.34,
      fill: '#fffdf7',
      align: 'left',
      shadow: false,
      outline: 'none',
    });
    const fs = wp.h * 0.78;
    this.ctx.drawImage(sprite('flag', this.px(fs), frame), wp.x + wp.w - fs - 6, wp.y + (wp.h - fs) / 2, fs, fs);

    const pb = L.pauseBtn;
    const lift = v.hoverUi === 'pause' ? -2 : 0;
    this.pill({ ...pb, y: pb.y + lift }, 104);
    const ctx = this.ctx;
    const cx = pb.x + pb.w / 2;
    const cy = pb.y + pb.h / 2 + lift;
    const bh = pb.h * 0.42;
    if (v.paused) {
      shape(
        ctx,
        [
          { x: cx - bh * 0.35, y: cy - bh / 2 },
          { x: cx + bh * 0.5, y: cy },
          { x: cx - bh * 0.35, y: cy + bh / 2 },
        ],
        mulberry32(5),
        { fill: '#fffdf7', stroke: '#fffdf7', lw: 3, sketch: false, step: 8 },
      );
    } else {
      for (const dx of [-bh * 0.28, bh * 0.28]) {
        shape(ctx, rectPts(cx + dx - bh * 0.12, cy - bh / 2, bh * 0.24, bh, 3), mulberry32(6), {
          fill: '#fffdf7',
          stroke: '#fffdf7',
          lw: 2,
          sketch: false,
        });
      }
    }

    const boss = g.livingBoss();
    if (boss && isBossKind(boss.kind)) this.drawBossBar(boss, L);
  }

  private drawBossBar(boss: { kind: EnemyKind; hp: number; maxHp: number }, L: Layout) {
    const ctx = this.ctx;
    const w = L.portrait ? 420 : 520;
    const h = L.portrait ? 28 : 24;
    const x = (L.W - w) / 2;
    const y = L.portrait ? L.lawn.y - 34 : L.lawn.y + 4;
    const name = isBossKind(boss.kind) ? BOSS_LABEL[boss.kind as keyof typeof BOSS_LABEL] : 'Boss';
    const rng = mulberry32(808);
    shape(ctx, rectPts(x + 3, y + 3, w, h, 10), rng, { fill: 'rgba(42,38,34,0.35)', stroke: 'none' });
    shape(ctx, rectPts(x, y, w, h, 10), rng, { fill: '#3a3835', lw: 3 });
    const ratio = Math.max(0, boss.hp / boss.maxHp);
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(x + 6, y + 6, (w - 12) * ratio, h - 12, 6);
    ctx.fillStyle = ratio > 0.5 ? '#ee6358' : '#f5c745';
    ctx.fill();
    ctx.restore();
    inkText(ctx, `${name}  ${Math.ceil(boss.hp)}/${Math.ceil(boss.maxHp)}`, x + w / 2, y + h / 2, {
      size: L.portrait ? 16 : 15,
      fill: '#fffdf7',
      maxWidth: w - 20,
    });
  }

  private button(
    r: Rect,
    color: string,
    seed: number,
    o: { lift?: number; selected?: boolean; disabled?: boolean; radius?: number } = {},
  ) {
    const ctx = this.ctx;
    const rng = mulberry32(seed);
    const y = r.y - (o.lift ?? 0);
    const rad = o.radius ?? 18;
    shape(ctx, rectPts(r.x + 3, r.y + 7, r.w, r.h, rad), rng, { fill: INK, stroke: 'none' });
    if (o.selected) {
      shape(ctx, rectPts(r.x - 7, y - 7, r.w + 14, r.h + 14, rad + 6), rng, { fill: '#fffdf7', lw: 3.4 });
    }
    shape(ctx, rectPts(r.x, y, r.w, r.h, rad), rng, { fill: color, lw: 4.2 });
    ctx.save();
    ctx.globalAlpha = 0.45;
    shape(ctx, rectPts(r.x + 7, y + 7, r.w - 14, r.h - 14, rad - 6), rng, { stroke: '#fffdf7', lw: 2, sketch: false });
    ctx.restore();
    hatch(ctx, rectPts(r.x + 4, y + r.h * 0.72, r.w - 8, r.h * 0.26, 10), rng, INK, 6, 1.2, 0.18);
    return y;
  }

  private drawToolbar(v: ViewState) {
    const L = this.L;
    const g = v.game;
    const frame = this.boil(v.time);
    const colors: Record<TowerKind, string> = {
      wall: PAL.red,
      shooter: PAL.blue,
      trap: PAL.yellow,
      bastion: '#ef8f62',
      missiler: PAL.orange,
      sticky: PAL.yellow,
      twin: PAL.blue,
      spike: PAL.red,
      lobber: PAL.orange,
      smacker: PAL.red,
      ice: PAL.ice,
      haillobber: PAL.ice,
      frostfist: PAL.ice,
      crashlobber: PAL.orange,
      glacier: PAL.ice,
      skybastion: PAL.orange,
      fortfist: PAL.red,
      frostrepeater: PAL.ice,
      skyrepeater: PAL.blue,
      brawler: PAL.red,
      permafrost: PAL.ice,
      goolobber: PAL.yellow,
      stickyslammer: PAL.yellow,
      blizzard: PAL.ice,
      twinlobber: PAL.orange,
      megasmacker: PAL.red,
      spikebrick: PAL.steel,
      thornfort: PAL.steel,
      quillshooter: PAL.steel,
      burrlobber: PAL.steel,
      spikedfist: PAL.crimson,
      iciclespike: PAL.ice,
      razorgoo: PAL.yellow,
      megaspikes: PAL.steelDark,
      gatherer: PAL.gold,
      blaster: PAL.crimson,
      spring: PAL.spring,
      vaultwall: PAL.gold,
      coinshooter: PAL.gold,
      skyharvester: PAL.gold,
      goldknuckle: PAL.gold,
      frostbank: PAL.ice,
      spikemint: PAL.gold,
      stickymint: PAL.gold,
      turbogatherer: PAL.goldDark,
      jackpotmine: PAL.gold,
      skybank: PAL.gold,
      blastwall: PAL.red,
      boomshooter: PAL.crimson,
      mortarlobber: PAL.bomb,
      boomfist: PAL.crimson,
      cryomine: PAL.ice,
      shrapnelmine: PAL.steel,
      stickybomb: PAL.yellow,
      megablaster: PAL.bomb,
      flakspring: PAL.crimson,
      bouncerfort: PAL.spring,
      antiairturret: PAL.blue,
      springlobber: PAL.orange,
      doublepuncher: PAL.red,
      frostspring: PAL.ice,
      spikespring: PAL.steel,
      snarespring: PAL.yellow,
      superspring: PAL.spring,
      tingling: PAL.zap,
      corroding: PAL.acid,
      shockwall: PAL.zapBlue,
      sparkrepeater: PAL.zapBlue,
      stormlobber: PAL.zapBlue,
      thunderfist: PAL.zap,
      frostvolt: PAL.ice,
      voltspikes: PAL.zap,
      staticglue: PAL.yellow,
      sparkbank: PAL.gold,
      empmine: PAL.zapBlue,
      zapspring: PAL.zapBlue,
      acidwall: PAL.acid,
      venomrepeater: PAL.acid,
      acidmortar: PAL.acid,
      meltknuckle: PAL.acid,
      slushacid: PAL.ice,
      acidspikes: PAL.acid,
      acidpuddle: PAL.acid,
      acidmint: PAL.gold,
      meltbomb: PAL.acidDeep,
      acidspring: PAL.acid,
      acidzapper: PAL.acid,
      voltcannon: PAL.zap,
      acidblaster: PAL.acidDeep,
      missilefort: PAL.orange,
      tripleshot: PAL.blue,
      megafortress: PAL.red,
      elementcannon: PAL.zapBlue,
      frostmortar: PAL.ice,
      spikedbruiser: PAL.red,
      coinbastion: PAL.gold,
      hazardfloor: PAL.yellow,
      stormsky: PAL.zapBlue,
      meltcrusher: PAL.acid,
      megagatherer: PAL.gold,
      frozenrazor: PAL.ice,
      boomerangstorm: PAL.boom,
      supermagnet: PAL.magnet,
      prismlaser: PAL.laser,
      meltdownlaser: PAL.acid,
      lasercastle: PAL.red,
      starblaster: PAL.blue,
      spikepit: PAL.steel,
      surpriseparty: PAL.trick,
      fixitfactory: PAL.gold,
      skysweeper: PAL.orange,
      iceknight: PAL.ice,
      thundertrick: PAL.zapBlue,
      bricktrick: PAL.trick,
      trickwall: PAL.trick,
      trickshot: PAL.blue,
      tricklob: PAL.orange,
      trickpunch: PAL.red,
      frosttrick: PAL.ice,
      spiketrick: PAL.steel,
      gluetrick: PAL.yellow,
      trickbank: PAL.gold,
      trickbomb: PAL.bomb,
      trickspring: PAL.spring,
      zaptrick: PAL.zapBlue,
      melttrick: PAL.acid,
      doubletrick: PAL.trick,
      boomerang: PAL.boom,
      magnet: PAL.magnet,
      boomerangfort: PAL.red,
      boomerangshooter: PAL.blue,
      skyboomerang: PAL.orange,
      boomerangfist: PAL.red,
      frostboomerang: PAL.ice,
      spikyboomerang: PAL.steel,
      stickyboomerang: PAL.yellow,
      boomerangbank: PAL.gold,
      boomboomerang: PAL.bomb,
      springboomerang: PAL.spring,
      zapboomerang: PAL.zapBlue,
      acidboomerang: PAL.acid,
      trickboomerang: PAL.trick,
      twinboomerang: PAL.boom,
      magnetwall: PAL.red,
      magnetshooter: PAL.blue,
      magnetlobber: PAL.orange,
      magnetfist: PAL.red,
      frostmagnet: PAL.ice,
      spikymagnet: PAL.steel,
      stickymagnet: PAL.yellow,
      magnetbank: PAL.gold,
      magnetmine: PAL.bomb,
      magnetspring: PAL.spring,
      zapmagnet: PAL.zapBlue,
      acidmagnet: PAL.acid,
      trickmagnet: PAL.trick,
      megamagnet: PAL.magnet,
      magnetboomerang: PAL.boom,
      laser: PAL.laser,
      repair: PAL.repair,
      laserfort: PAL.red,
      lasershooter: PAL.blue,
      skylaser: PAL.orange,
      laserfist: PAL.red,
      frostlaser: PAL.ice,
      spikylaser: PAL.steel,
      stickylaser: PAL.yellow,
      laserbank: PAL.gold,
      lasermine: PAL.bomb,
      springlaser: PAL.spring,
      zaplaser: PAL.zapBlue,
      acidlaser: PAL.acid,
      tricklaser: PAL.trick,
      laserboomerang: PAL.boom,
      lasermagnet: PAL.magnet,
      repairfort: PAL.red,
      repairshooter: PAL.blue,
      repairlobber: PAL.orange,
      repairfist: PAL.red,
      frostrepair: PAL.ice,
      spikyrepair: PAL.steel,
      stickyrepair: PAL.yellow,
      repairbank: PAL.gold,
      repairmine: PAL.bomb,
      springrepair: PAL.spring,
      zaprepair: PAL.zapBlue,
      acidrepair: PAL.acid,
      trickrepair: PAL.trick,
      repairboomerang: PAL.boom,
      repairmagnet: PAL.magnet,
      repairlaser: PAL.laser,
    };
    toolsOnPage(v.toolPage).forEach((kind, i) => {
      const r = toolRect(L, kind, v.toolPage) ?? L.tools[kind];
      const stats = TOWERS[kind];
      const selected = v.selected === kind;
      const affordable = g.bricks >= stats.cost;
      const lift = selected ? 8 : v.hoverUi === kind ? 3 : 0;
      let dx = 0;
      if (v.denyTool?.kind === kind) dx = Math.sin(v.denyTool.t * 50) * 6 * (v.denyTool.t / 0.4);
      const rr = { ...r, x: r.x + dx };
      const y = this.button(rr, colors[kind], 200 + i, { lift, selected });
      const labelSize = L.portrait ? 13 : 15;
      inkText(this.ctx, stats.label, rr.x + rr.w / 2, y + (L.portrait ? 26 : 22), {
        size: labelSize,
        fill: '#fffdf7',
        maxWidth: rr.w - 10,
      });
      const icon = L.portrait ? 56 : 54;
      const bounce = selected ? Math.abs(Math.sin(v.time * 5)) * 5 : 0;
      const iconBottom = y + rr.h - (L.portrait ? 28 : 8) - bounce;
      const iconX = rr.x + rr.w / 2 - (L.portrait ? 0 : 8);
      this.drawTowerSprite(kind, iconX, iconBottom, icon, frame, 1);
      const tagW = L.portrait ? 62 : 64;
      const tag: Rect = L.portrait
        ? { x: rr.x + rr.w / 2 - tagW / 2, y: y + rr.h - 22, w: tagW, h: 28 }
        : { x: rr.x + rr.w - tagW - 6, y: y + rr.h - 38, w: tagW, h: 30 };
      shape(this.ctx, rectPts(tag.x, tag.y, tag.w, tag.h, 12), mulberry32(300 + i), { fill: '#fffdf7', lw: 3 });
      const bi = L.portrait ? 24 : 28;
      this.ctx.drawImage(sprite('brickIcon', this.px(bi), 0), tag.x + 4, tag.y + 2, bi, bi);
      inkText(this.ctx, String(stats.cost), tag.x + tag.w * 0.62, tag.y + tag.h / 2, {
        size: L.portrait ? 18 : 22,
        fill: affordable ? INK : '#d9453b',
        shadow: false,
        outline: 'none',
      });
      if (!affordable) {
        this.ctx.save();
        this.ctx.globalAlpha = 0.38;
        shape(this.ctx, rectPts(rr.x, y, rr.w, rr.h, 18), mulberry32(400 + i), { fill: '#6e6a64', stroke: 'none' });
        this.ctx.restore();
      }
    });

    const flip = L.pageFlip;
    const fy = this.button(flip, PAL.yellow, 480, {
      lift: v.hoverUi === 'page' ? 3 : 0,
      radius: 16,
    });
    inkText(this.ctx, `${v.toolPage + 1}/4`, flip.x + flip.w / 2, fy + flip.h * 0.38, {
      size: L.portrait ? 22 : 26,
      fill: INK,
      outline: 'none',
      shadow: false,
    });
    inkText(this.ctx, 'FLIP', flip.x + flip.w / 2, fy + flip.h * 0.68, {
      size: L.portrait ? 14 : 16,
      fill: INK,
      outline: 'none',
      shadow: false,
    });

    const sb = L.startBtn;
    const phase = g.phase;
    const ready = phase === 'ready' || phase === 'intermission';
    const pulse = ready ? Math.abs(Math.sin(v.time * 3)) * 4 : 0;
    const y = this.button(sb, ready ? GREEN_BTN : '#c9c3b6', 500, {
      lift: (v.hoverUi === 'start' && ready ? 3 : 0) + pulse,
      radius: 20,
    });
    const cx = sb.x + sb.w / 2;
    let top = '';
    let bottom = '';
    const n = g.waveIndex + 1;
    if (phase === 'ready') {
      top = 'Start';
      bottom = `Wave ${n} ▶`;
    } else if (phase === 'intermission') {
      top = `Wave ${n}`;
      bottom = `in ${Math.ceil(g.intermissionT)}s ▶`;
    } else {
      top = 'Critters';
      bottom = `left: ${g.remaining}`;
    }
    if (L.portrait) {
      inkText(this.ctx, `${top} ${bottom}`, cx, y + sb.h / 2, { size: 40, fill: '#fffdf7', maxWidth: sb.w - 30 });
    } else {
      inkText(this.ctx, top, cx, y + sb.h * 0.33, { size: 28, fill: '#fffdf7', maxWidth: sb.w - 20 });
      inkText(this.ctx, bottom, cx, y + sb.h * 0.67, { size: 28, fill: '#fffdf7', maxWidth: sb.w - 20 });
    }

    if (g.endless) {
      const sell = L.sellBtn;
      const pct = Math.round(g.sellRate * 100);
      const sy = this.button(sell, g.sellMode ? PAL.orange : PAL.red, 510, {
        lift: v.hoverUi === 'sell' ? 2 : 0,
        selected: g.sellMode,
        radius: 14,
      });
      inkText(this.ctx, g.sellMode ? `SELL ${pct}%` : `SELL ${pct}%`, sell.x + sell.w / 2, sy + sell.h / 2, {
        size: L.portrait ? 22 : 16,
        fill: '#fffdf7',
        maxWidth: sell.w - 12,
      });
    }

    const hint = this.hintText(v);
    if (hint) {
      const ctx = this.ctx;
      ctx.font = `24px ${HAND_FONT}`;
      const maxHint = g.endless && !L.portrait ? Math.min(L.hint.w, 820) : L.hint.w;
      const w = Math.min(maxHint, ctx.measureText(hint).width + 36);
      const hx = g.endless && !L.portrait ? Math.min(L.hint.x, 560) : L.hint.x;
      const hr: Rect = { x: hx - w / 2, y: L.hint.y - 17, w, h: 34 };
      shape(ctx, rectPts(hr.x, hr.y, hr.w, hr.h, 6), mulberry32(600), { fill: '#fffdf7', lw: 2.6 });
      inkText(ctx, hint, hx, L.hint.y + 1, {
        size: 24,
        font: 'hand',
        fill: INK,
        outline: 'none',
        maxWidth: w - 20,
      });
    }
  }

  private hintText(v: ViewState): string {
    const g = v.game;
    if (g.phase === 'won' || g.phase === 'lost') return '';
    if (g.awaitingPerk) return '';
    if (g.sellMode) return `Sell mode: tap a tower for ${Math.round(g.sellRate * 100)}% bricks. Esc cancels.`;
    const teachBastion = g.endless || g.levelId === 3;
    const teachMissile = g.levelId === 6;
    if (v.selected && v.hover) {
      if (g.scorched[v.hover.row]?.[v.hover.col] && !g.grid[v.hover.row][v.hover.col]) {
        return 'SCORCHED! Wait until the wave ends to build here.';
      }
      const tile = g.grid[v.hover.row]?.[v.hover.col];
      const into = tile ? mergeInto(v.selected, tile.kind, g.level.extraMerges) : null;
      if (into) {
        const cost = TOWERS[v.selected].cost;
        const label = TOWERS[into].label;
        if (g.bricks < cost) return `That ${label} merge costs ${cost}. You have ${g.bricks} bricks.`;
        return `Merges into a ${label}. You pay ${cost} for this ${TOWERS[v.selected].label}.`;
      }
    }
    if (v.selected) {
      const s = TOWERS[v.selected];
      if (g.bricks < s.cost) return `${s.label} costs ${s.cost} bricks. Beat critters to earn more!`;
      if (teachBastion && (v.selected === 'wall' || v.selected === 'shooter')) {
        const other = v.selected === 'wall' ? 'Shooter' : 'Wall';
        return `Place a ${s.label} for ${s.cost}, or drop it on a ${other} to merge.`;
      }
      if (teachMissile && (v.selected === 'trap' || v.selected === 'shooter')) {
        const other = v.selected === 'trap' ? 'Shooter' : 'Trap';
        return `Place a ${s.label} for ${s.cost}, or drop it on a ${other} to make a Missiler.`;
      }
      if (teachMissile && v.selected === 'wall') {
        return `Place a Wall for ${s.cost}, or stack it toward the rift to snag moths.`;
      }
      if (v.selected === 'lobber') return `Place a Lobber for ${s.cost}. It lobs studs at flyers and bugs.`;
      if (v.selected === 'smacker') return `Place a Smacker for ${s.cost}. It punches close bugs and cracks shells.`;
      if (v.selected === 'ice') return `Place Ice Shock for ${s.cost}. Icy studs chill bugs and cool Lava Leeches.`;
      return `Tap an empty square to place a ${s.label}. ${s.blurb}.`;
    }
    if (g.phase === 'ready' && g.endless) return 'Endless Quarry. Full critter roster. Ice Shock cools Lava Leeches.';
    if (g.phase === 'ready' && g.level.teach) return g.level.teach;
    if (g.phase === 'ready') {
      if (g.towers().length === 0) return g.level.intro;
      return 'Ready? Hit Start when your bricks are in place.';
    }
    if (g.phase === 'intermission') return 'Wave cleared! Spend your bricks before the next wave.';
    return '';
  }

  private drawToast(v: ViewState) {
    if (!v.toast) return;
    const L = this.L;
    const { text, t, dur } = v.toast;
    const a = Math.min(1, t * 8, (dur - t) * 4);
    const ctx = this.ctx;
    ctx.save();
    ctx.globalAlpha = Math.max(0, a);
    ctx.font = `28px ${HAND_FONT}`;
    const w = ctx.measureText(text).width + 48;
    const cx = L.lawn.x + L.lawn.w / 2;
    const cy = v.duo ? L.lawn.y + L.lawn.h - 28 : L.lawn.y + 40;
    const rng = mulberry32(700);
    const pts = rectPts(cx - w / 2, cy - 26, w, 52, 22);
    shape(ctx, pts, rng, { fill: '#fffdf7', lw: 3.4 });
    inkText(ctx, text, cx, cy + 1, { size: 28, font: 'hand', fill: '#c8392f', outline: 'none' });
    ctx.restore();
  }

  // ---------- effects ----------

  private drawEffects(v: ViewState, ui: boolean) {
    const ctx = this.ctx;
    for (const fx of v.effects) {
      const isUi = fx.kind === 'float' || fx.kind === 'word';
      if (isUi !== ui) continue;
      const p = fx.t / fx.dur;
      const rng = mulberry32(Math.floor(fx.x * 13 + fx.y * 7));
      ctx.save();
      if (fx.kind === 'pop') {
        const s = (fx.size ?? 16) * (0.6 + p * 0.8);
        ctx.globalAlpha = 1 - p;
        shape(ctx, starburstPts(fx.x, fx.y, s, s * 0.45, 7, rng), rng, {
          fill: fx.gray ? '#d6d3cc' : '#fffbe0',
          lw: 2.2,
          sketch: false,
        });
      } else if (fx.kind === 'puff') {
        ctx.globalAlpha = 1 - p;
        for (let i = 0; i < 5; i++) {
          const a = (i / 5) * Math.PI * 2 + 0.4;
          const d = (fx.size ?? 30) * (0.4 + p);
          const r = (fx.size ?? 30) * 0.22 * (1 - p * 0.5);
          shape(ctx, ellipsePts(fx.x + Math.cos(a) * d, fx.y + Math.sin(a) * d * 0.4, r, r * 0.8, 10), rng, {
            fill: '#f1ebdd',
            lw: 2,
            sketch: false,
          });
        }
      } else if (fx.kind === 'float') {
        ctx.globalAlpha = Math.min(1, (1 - p) * 2);
        const y = fx.y - p * 40;
        const size = fx.size ?? 26;
        inkText(ctx, fx.text ?? '', fx.x + size * 0.45, y, { size, fill: fx.color ?? '#fffdf7' });
        const bi = size * 1.2;
        ctx.drawImage(sprite('brickIcon', this.px(bi), 0), fx.x - size * 0.45 - bi, y - bi / 2 - 2, bi, bi);
      } else if (fx.kind === 'word') {
        const size = fx.size ?? 34;
        const grow = p < 0.15 ? 0.5 + (p / 0.15) * 0.7 : p < 0.25 ? 1.2 - ((p - 0.15) / 0.1) * 0.2 : 1;
        ctx.globalAlpha = p > 0.75 ? (1 - p) / 0.25 : 1;
        ctx.translate(fx.x, fx.y - p * 12);
        ctx.rotate(fx.rot ?? 0);
        ctx.scale(grow, grow);
        ctx.font = `${size}px "Luckiest Guy"`;
        const tw = ctx.measureText(fx.text ?? '').width;
        const rx = tw * 0.5 + size * 0.7;
        shape(ctx, starburstPts(0, 0, rx, rx * 0.72, 13, rng, Math.min(1, (size * 1.25) / rx)), rng, {
          fill: fx.color ?? '#fff3a6',
          lw: 3,
          sketch: false,
        });
        inkText(ctx, fx.text ?? '', 0, 0, { size, fill: '#fffdf7' });
      }
      ctx.restore();
    }
  }

  private drawStars(cx: number, y: number, filled: number, total: number) {
    const size = 34;
    const gap = 48;
    const start = cx - ((total - 1) * gap) / 2;
    for (let i = 0; i < total; i++) {
      const on = i < filled;
      shape(this.ctx, starburstPts(start + i * gap, y, size * 0.55, size * 0.24, 5, mulberry32(920 + i)), mulberry32(930 + i), {
        fill: on ? PAL.yellow : '#e6dfd2',
        stroke: INK,
        lw: 3,
        sketch: false,
      });
    }
  }

  // ---------- overlays ----------

  private drawPerkOverlay(v: ViewState) {
    const L = this.L;
    const g = v.game;
    const ctx = this.ctx;
    ctx.save();
    ctx.fillStyle = 'rgba(42,38,34,0.45)';
    ctx.fillRect(0, 0, L.W, L.H);
    ctx.restore();
    const { panel, cards } = perkCardLayout(L);
    const rng = mulberry32(909);
    shape(ctx, rectPts(panel.x + 6, panel.y + 8, panel.w, panel.h, 22), rng, { fill: 'rgba(42,38,34,0.35)', stroke: 'none' });
    shape(ctx, rectPts(panel.x, panel.y, panel.w, panel.h, 22), rng, { fill: '#fff6e4', lw: 4 });
    inkText(ctx, 'PICK A PERK', panel.x + panel.w / 2, panel.y + (L.portrait ? 48 : 40), {
      size: L.portrait ? 42 : 40,
      fill: INK,
    });
    inkText(ctx, 'Tap a card, or press 1  2  3', panel.x + panel.w / 2, panel.y + (L.portrait ? 86 : 72), {
      size: L.portrait ? 22 : 20,
      font: 'hand',
      fill: '#6b655c',
      outline: 'none',
    });
    const colors = [PAL.ice, PAL.orange, PAL.yellow];
    g.perkChoices.forEach((id, i) => {
      const card = cards[i];
      if (!card) return;
      const def = PERKS[id];
      const hover = v.hoverUi === `perk${i}`;
      this.button(card, colors[i] ?? PAL.green, 920 + i, { lift: hover ? 4 : 0, radius: 18 });
      inkText(ctx, `${i + 1}`, card.x + 22, card.y + 24, { size: 22, fill: '#fffdf7' });
      inkText(ctx, def.name, card.x + card.w / 2, card.y + (L.portrait ? 78 : 64), {
        size: L.portrait ? 26 : 24,
        fill: '#fffdf7',
        maxWidth: card.w - 20,
      });
      const words = def.blurb.split(' ');
      const lines: string[] = [];
      let cur = '';
      for (const word of words) {
        const next = cur ? `${cur} ${word}` : word;
        if (next.length > (L.portrait ? 16 : 18) && cur) {
          lines.push(cur);
          cur = word;
        } else cur = next;
      }
      if (cur) lines.push(cur);
      const cardColor = colors[i] ?? PAL.green;
      const blurbFill = cardColor === PAL.yellow ? INK : '#fffdf7';
      lines.slice(0, 4).forEach((lineText, li) => {
        inkText(ctx, lineText, card.x + card.w / 2, card.y + (L.portrait ? 130 : 112) + li * 26, {
          size: L.portrait ? 20 : 18,
          font: 'hand',
          fill: blurbFill,
          outline: 'none',
          maxWidth: card.w - 24,
        });
      });
    });
  }

  private drawOverlay(v: ViewState, kind: 'pause' | 'won' | 'lost') {
    const ctx = this.ctx;
    const L = this.L;
    const g = v.game;
    const { panel, buttons } = overlayLayout(L, kind, overlayExtra(g));
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = 'rgba(42,38,34,0.55)';
    ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    ctx.restore();

    const rng = mulberry32(800);
    ctx.save();
    ctx.translate(panel.x + panel.w / 2, panel.y + panel.h / 2);
    ctx.rotate(-0.012);
    ctx.translate(-(panel.x + panel.w / 2), -(panel.y + panel.h / 2));
    shape(ctx, rectPts(panel.x + 8, panel.y + 12, panel.w, panel.h, 10), rng, { fill: INK, stroke: 'none' });
    shape(ctx, rectPts(panel.x, panel.y, panel.w, panel.h, 10), rng, { fill: '#fffdf7', lw: 6 });
    ctx.save();
    ctx.globalAlpha = 0.6;
    shape(ctx, rectPts(panel.x + 12, panel.y + 12, panel.w - 24, panel.h - 24, 6), rng, { lw: 2, sketch: false });
    ctx.restore();

    const cx = panel.x + panel.w / 2;
    const frame = this.boil(v.time);
    const title = kind === 'pause' ? 'Paused' : kind === 'won' ? 'Fort Saved!' : 'Oh No!';
    const burstColor = kind === 'won' ? PAL.yellow : kind === 'lost' ? '#f4a19a' : PAL.blueTop;
    shape(ctx, starburstPts(cx, panel.y + 78, 240, 150, 16, mulberry32(801), 0.36), mulberry32(802), {
      fill: burstColor,
      lw: 3,
      sketch: false,
    });
    inkText(ctx, title, cx, panel.y + 80, { size: 64, fill: '#fffdf7', lw: 10 });

    let sub = '';
    let sub2 = '';
    const nextId = nextLevelId(g.levelId);
    const outcome = v.outcome;
    const revealed = outcome?.revealed;
    const brought = nextId ? (v.records.carry?.[nextId] ?? 0) : 0;
    if (kind === 'pause') {
      sub = 'Take a breather. The critters will wait.';
      sub2 = g.endless
        ? `Endless Quarry · wave ${g.waveIndex + 1}`
        : `Level ${g.levelId} · ${g.level.name}  ·  wave ${Math.min(g.waveIndex + 1, g.totalWaves)} of ${g.totalWaves}`;
    } else if (kind === 'won') {
      sub = nextId ? `Level ${g.levelId} clear. ${g.level.name} is safe!` : `You beat every level of ${GAME_TITLE}!`;
      const carryNote = nextId && brought > 0 ? ` Carry +${brought} bricks.` : '';
      if (revealed) {
        sub2 = nextId
          ? `New critter: ${ENEMIES[revealed].label}!${carryNote || ` Next: Level ${nextId}.`}`
          : `New critter: ${ENEMIES[revealed].label}!`;
      } else {
        sub2 = nextId
          ? brought > 0
            ? `Next: Level ${nextId} · ${LEVELS[nextId].name}.${carryNote}`
            : `Next up: Level ${nextId} · ${LEVELS[nextId].name}.`
          : `Lives left: ${g.lives}  ·  Bricks saved: ${g.bricks}`;
      }
    } else if (g.endless) {
      sub = 'The quarry kept coming.';
      sub2 = `You reached wave ${g.waveIndex + 1}.`;
    } else {
      sub = `Level ${g.levelId} got through. Three critters reached the fort.`;
      sub2 =
        g.levelId === 1
          ? `You reached wave ${Math.min(g.waveIndex + 1, g.totalWaves)} of ${g.totalWaves}. Try a new plan!`
          : g.level.intro;
    }
    inkText(ctx, sub, cx, panel.y + 158, { size: 28, font: 'hand', fill: INK, outline: 'none', maxWidth: panel.w - 60 });
    inkText(ctx, sub2, cx, panel.y + 192, { size: 24, font: 'hand', fill: '#6b655c', outline: 'none', maxWidth: panel.w - 60 });

    const showScore = !!outcome && (kind === 'won' || g.endless);
    if (showScore && outcome) {
      if (kind === 'won') this.drawStars(cx, panel.y + 242, outcome.stars, 3);
      inkText(ctx, `Score ${formatScore(outcome.score)}`, cx, panel.y + (kind === 'won' ? 286 : 248), {
        size: 36,
        fill: INK,
        outline: 'none',
        shadow: false,
      });
      const bestLine = g.endless
        ? `Best: wave ${outcome.bestWave} · ${formatScore(outcome.bestScore)}`
        : `Best: ${formatScore(outcome.bestScore)} · ${outcome.bestStars} ${outcome.bestStars === 1 ? 'star' : 'stars'}`;
      inkText(ctx, bestLine, cx, panel.y + (kind === 'won' ? 326 : 288), {
        size: 26,
        font: 'hand',
        fill: '#6b655c',
        outline: 'none',
      });
      if (outcome.newScore || outcome.newWave) {
        inkText(ctx, 'New Best!', cx, panel.y + (kind === 'won' ? 368 : 332), {
          size: 32,
          fill: '#c8392f',
          lw: 6,
        });
      }
    }

    const rowY = Math.min(...buttons.map((b) => b.rect.y)) - 8;
    const s = showScore ? (L.portrait ? 84 : 72) : L.portrait ? 110 : 92;
    const bob = Math.sin(v.time * 4) * 3;
    if (kind === 'won' && revealed) {
      this.drawCritter(revealed, cx, rowY - bob, s, frame, v.time);
      this.comicTag('NEW!', cx + s * 0.42, rowY - s * 0.85, PAL.yellow, 18);
    } else if (kind === 'lost' && g.levelId === 10) {
      this.drawSprite('ironHornetA', cx - 150, rowY - bob, s, frame);
      this.drawSprite('spring', cx, rowY + bob, s, frame);
      this.drawSprite('shellTank', cx + 150, rowY + bob, s, frame);
    } else if (kind === 'lost' && g.levelId === 9) {
      this.drawSprite('bumbleA', cx - 150, rowY - bob, s, frame);
      this.drawSprite('spikebrick', cx, rowY + bob, s, frame);
      this.drawSprite('fleaA', cx + 150, rowY + bob, s * 0.86, frame);
    } else if (kind === 'lost' && g.levelId === 8) {
      this.drawSprite('leechA', cx - 150, rowY + bob, s, frame);
      this.drawSprite('ice', cx, rowY - bob, s, frame);
      this.drawSprite('flyingAntA', cx + 150, rowY - bob, s, frame);
    } else if (kind === 'lost' && g.levelId === 7) {
      this.drawSprite('flyingAntA', cx - 150, rowY - bob, s, frame);
      this.drawSprite('lobber', cx, rowY + bob, s, frame);
      this.drawSprite('smacker', cx + 150, rowY + bob, s, frame);
    } else if (kind === 'lost' && g.levelId === 6) {
      this.drawSprite('moth', cx - 150, rowY - bob, s, frame);
      this.drawSprite('missiler', cx, rowY + bob, s, frame);
      this.drawSprite('spike0', cx + 150, rowY + bob, s, frame);
    } else if (kind === 'lost' && g.levelId === 5) {
      this.drawSprite('skitter', cx - 150, rowY + bob, s * 0.9, frame);
      this.drawSprite('shooter', cx, rowY - bob, s, frame);
      this.drawSprite('skitter', cx + 150, rowY + bob, s * 0.9, frame);
    } else if (kind === 'lost' && g.levelId === 4) {
      this.drawSprite('wisp', cx - 150, rowY + bob, s, frame);
      this.drawSprite('trap', cx, rowY - bob + s * 0.06, s, frame);
      this.drawSprite('wisp', cx + 150, rowY + bob, s, frame);
    } else if (kind === 'lost' && (g.levelId === 3 || g.endless)) {
      this.drawSprite('pogoA', cx - 160, rowY + bob, s, frame);
      this.drawSprite('crabChomp', cx, rowY - bob, s * 1.02, frame);
      this.drawSprite('bastion0', cx + 160, rowY + bob, s, frame);
    } else if (kind === 'lost') {
      this.drawSprite('blob', cx - 160, rowY + bob, s * 0.86, frame);
      this.drawSprite('beetleA', cx, rowY - bob, s, frame);
      this.drawRoller(cx + 160, rowY + bob, s * 0.9, frame, v.time * -4);
    } else if (g.levelId === 10) {
      this.drawSprite('gatherer', cx - 160, rowY + bob, s, frame);
      this.drawSprite('blaster', cx, rowY + s * 0.06, s, frame);
      this.drawSprite('spring', cx + 160, rowY - bob, s, frame);
    } else if (g.levelId === 9) {
      this.drawSprite('spikebrick', cx - 160, rowY + bob, s, frame);
      this.drawSprite('bumbleA', cx, rowY - bob, s, frame);
      this.drawSprite('stink', cx + 160, rowY + bob, s, frame);
    } else if (g.levelId === 8) {
      this.drawSprite('ice', cx - 160, rowY + bob, s, frame);
      this.drawSprite('leechA', cx, rowY - bob, s, frame);
      this.drawSprite('haillobber', cx + 160, rowY + bob, s, frame);
    } else if (g.levelId === 7) {
      this.drawSprite('lobber', cx - 160, rowY + bob, s, frame);
      this.drawSprite('smacker', cx, rowY - bob, s, frame);
      this.drawSprite('flyingAntA', cx + 160, rowY - bob, s, frame);
    } else if (g.levelId === 6) {
      this.drawSprite('spike0', cx - 160, rowY + bob, s, frame);
      this.drawSprite('missiler', cx, rowY - bob, s, frame);
      this.drawSprite('moth', cx + 160, rowY - bob, s, frame);
    } else if (g.levelId === 3) {
      this.drawSprite('wall0', cx - 160, rowY + bob, s, frame);
      this.drawSprite('bastion0', cx, rowY - bob, s, frame);
      this.drawSprite('shooter', cx + 160, rowY + bob, s, frame);
    } else {
      this.drawSprite('wall0', cx - 160, rowY + bob, s, frame);
      this.drawSprite('shooter', cx, rowY - bob, s, frame);
      this.drawSprite('trap', cx + 160, rowY + s * 0.06, s, frame);
    }
    ctx.restore();

    buttons.forEach((b, i) => {
      const y = this.button(b.rect, b.color, 850 + i, { lift: v.hoverUi === b.id ? 3 : 0 });
      inkText(ctx, b.label, b.rect.x + b.rect.w / 2, y + b.rect.h / 2, { size: 40, fill: '#fffdf7' });
    });
  }

  // ---------- title ----------

  private drawModes(v: ViewState) {
    const ctx = this.ctx;
    const L = this.L;
    const M = modeLayout(L);
    this.drawBanner(ctx, M.banner, mulberry32(41));
    inkText(ctx, 'Pick a game. One player builds Legos. Two players share this screen.', M.subtitle.x, M.subtitle.y, {
      size: L.portrait ? 24 : 26,
      font: 'hand',
      fill: INK,
      outline: 'none',
      maxWidth: L.W - 48,
    });
    const frame = this.boil(v.time);
    this.drawSprite('shooter', M.single.x + M.single.w * 0.22, M.single.y + M.single.h - 18, L.portrait ? 78 : 92, frame);
    this.drawCritter('blob', M.duo.x + M.duo.w * 0.78, M.duo.y + M.duo.h - 16, L.portrait ? 70 : 84, frame, v.time);
    const sy = this.button(M.single, GREEN_BTN, 1601, { lift: v.hoverUi === 'single' ? 4 : 0, radius: 22 });
    inkText(ctx, 'Single Player', M.single.x + M.single.w / 2, sy + M.single.h * 0.38, {
      size: L.portrait ? 36 : 40,
      fill: '#fffdf7',
    });
    inkText(ctx, 'The normal game. Pick a level.', M.single.x + M.single.w / 2, sy + M.single.h * 0.68, {
      size: L.portrait ? 20 : 22,
      font: 'hand',
      fill: INK,
      outline: 'none',
    });
    const dy = this.button(M.duo, PAL.orange, 1602, { lift: v.hoverUi === 'double' ? 4 : 0, radius: 22 });
    inkText(ctx, 'Double Player', M.duo.x + M.duo.w / 2, dy + M.duo.h * 0.38, {
      size: L.portrait ? 36 : 40,
      fill: '#fffdf7',
    });
    inkText(ctx, 'One plays Legos. One plays bugs.', M.duo.x + M.duo.w / 2, dy + M.duo.h * 0.68, {
      size: L.portrait ? 20 : 22,
      font: 'hand',
      fill: INK,
      outline: 'none',
    });
  }

  private drawHowto(v: ViewState) {
    const ctx = this.ctx;
    const L = this.L;
    const H = howtoLayout(L);
    const rng = mulberry32(1701);
    shape(ctx, rectPts(H.panel.x + 5, H.panel.y + 7, H.panel.w, H.panel.h, 22), rng, { fill: 'rgba(42,38,34,0.28)', stroke: 'none' });
    shape(ctx, rectPts(H.panel.x, H.panel.y, H.panel.w, H.panel.h, 22), rng, { fill: '#fffdf7', lw: 4.4 });
    inkText(ctx, 'How to play Double Player', L.W / 2, H.panel.y + 42, {
      size: L.portrait ? 32 : 40,
      fill: INK,
      outline: 'none',
    });
    const frame = this.boil(v.time);
    this.drawSprite('shooter', H.panel.x + 70, H.panel.y + 150, 72, frame);
    this.drawCritter('beetle', H.panel.x + H.panel.w - 70, H.panel.y + 150, 72, frame, v.time);
    const lines = [
      'Player 1 plays the Legos on the left.',
      'Pick a Lego, then tap the lawn to snap it down.',
      'Shots that reach the bug house hurt it.',
      'Break the bug house, and Player 1 wins!',
      '',
      'Player 2 plays the bugs on the right.',
      'Pick a bug, then tap that row, or the bug house on that row.',
      'Bugs cost slime. Slime fills back up.',
      'If a bug reaches the fort, Player 2 wins!',
    ];
    lines.forEach((line, i) => {
      if (!line) return;
      inkText(ctx, line, L.W / 2, H.panel.y + 188 + i * (L.portrait ? 34 : 32), {
        size: L.portrait ? 22 : 24,
        font: 'hand',
        fill: INK,
        outline: 'none',
        maxWidth: H.panel.w - 48,
      });
    });
    const py = this.button(H.play, GREEN_BTN, 1702, { lift: v.hoverUi === 'howto-play' ? 4 : 0, radius: 18 });
    inkText(ctx, "Let's Play", H.play.x + H.play.w / 2, py + H.play.h / 2, { size: 32, fill: '#fffdf7' });
    const by = this.button(H.back, PAL.yellow, 1703, { lift: v.hoverUi === 'howto-back' ? 4 : 0, radius: 18 });
    inkText(ctx, 'Back', H.back.x + H.back.w / 2, by + H.back.h / 2, { size: 32, fill: INK, outline: 'none' });
  }

  private drawHouseHealth(v: ViewState) {
    const L = this.L;
    const bar = L.houseBar;
    if (!bar) return;
    const g = v.game;
    const ctx = this.ctx;
    const rng = mulberry32(1810);
    const ratio = Math.max(0, g.houseHp / Math.max(1, g.houseMax));
    if (v.mockup === 'battle') {
      this.pill(bar, 1810);
      const icon = Math.min(bar.h - 8, 40);
      ctx.save();
      ctx.beginPath();
      ctx.rect(bar.x + 6, bar.y + (bar.h - icon) / 2, icon, icon);
      ctx.clip();
      ctx.translate(bar.x + 6 + icon / 2, bar.y + bar.h / 2 + icon * 0.18);
      ctx.scale(icon / 78, icon / 78);
      drawBugHouse(ctx, { ...L, rift: { x: -48, y: -70, w: 96, h: 120 } }, mulberry32(1811));
      ctx.restore();
      inkText(ctx, 'BUG HOUSE', bar.x + icon + 14, bar.y + bar.h * 0.32, {
        size: 13,
        fill: '#fffdf7',
        shadow: false,
        outline: 'none',
        maxWidth: bar.w - icon - 22,
      });
      const meterX = bar.x + icon + 12;
      const meterW = bar.w - icon - 20;
      const meterY = bar.y + bar.h * 0.52;
      const meterH = bar.h * 0.36;
      shape(ctx, rectPts(meterX, meterY, meterW, meterH, 8), rng, { fill: '#3a3835', lw: 2.4 });
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(meterX + 3, meterY + 3, Math.max(0, (meterW - 6) * ratio), meterH - 6, 5);
      ctx.fillStyle = ratio > 0.45 ? '#ee6358' : '#f5c745';
      ctx.fill();
      ctx.restore();
      inkText(ctx, `${Math.ceil(g.houseHp)}`, meterX + meterW / 2, meterY + meterH / 2, {
        size: 14,
        fill: '#fffdf7',
        maxWidth: meterW - 8,
      });
      return;
    }
    shape(ctx, rectPts(bar.x + 2, bar.y + 3, bar.w, bar.h, 10), rng, { fill: 'rgba(42,38,34,0.3)', stroke: 'none' });
    shape(ctx, rectPts(bar.x, bar.y, bar.w, bar.h, 10), rng, { fill: '#3a3835', lw: 3 });
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(bar.x + 5, bar.y + 5, Math.max(0, (bar.w - 10) * ratio), bar.h - 10, 6);
    ctx.fillStyle = ratio > 0.45 ? '#ee6358' : '#f5c745';
    ctx.fill();
    ctx.restore();
    inkText(ctx, `${Math.ceil(g.houseHp)}`, bar.x + bar.w / 2, bar.y + bar.h / 2, {
      size: L.portrait ? 14 : 16,
      fill: '#fffdf7',
      maxWidth: bar.w - 12,
    });
  }

  private drawDuoHud(v: ViewState) {
    const L = this.L;
    const g = v.game;
    this.pill(L.bricksPill, 102);
    const bp = L.bricksPill;
    const is = bp.h * 0.8;
    this.ctx.drawImage(sprite('brickIcon', this.px(is), 0), bp.x + 8, bp.y + (bp.h - is) / 2, is, is);
    inkText(this.ctx, String(g.bricks), bp.x + is + 8 + (bp.w - is - 16) / 2, bp.y + bp.h / 2, {
      size: bp.h * 0.55,
      fill: '#fffdf7',
      shadow: false,
      lw: 0,
      outline: 'none',
    });
    this.pill(L.livesPill, 101);
    inkText(this.ctx, 'PLAYER 1', L.livesPill.x + L.livesPill.w / 2, L.livesPill.y + L.livesPill.h * 0.36, {
      size: 18,
      fill: '#9ec5ff',
      shadow: false,
      outline: 'none',
    });
    inkText(this.ctx, 'LEGOS', L.livesPill.x + L.livesPill.w / 2, L.livesPill.y + L.livesPill.h * 0.72, {
      size: 16,
      fill: '#fffdf7',
      shadow: false,
      outline: 'none',
    });
    const pb = L.pauseBtn;
    const lift = v.hoverUi === 'pause' ? -2 : 0;
    this.pill({ ...pb, y: pb.y + lift }, 104);
    const ctx = this.ctx;
    const cx = pb.x + pb.w / 2;
    const cy = pb.y + pb.h / 2 + lift;
    const bh = pb.h * 0.42;
    if (v.paused) {
      shape(
        ctx,
        [
          { x: cx - bh * 0.35, y: cy - bh / 2 },
          { x: cx + bh * 0.5, y: cy },
          { x: cx - bh * 0.35, y: cy + bh / 2 },
        ],
        mulberry32(5),
        { fill: '#fffdf7', stroke: '#fffdf7', lw: 3, sketch: false, step: 8 },
      );
    } else {
      for (const dx of [-bh * 0.28, bh * 0.28]) {
        shape(ctx, rectPts(cx + dx - bh * 0.12, cy - bh / 2, bh * 0.24, bh, 3), mulberry32(6), {
          fill: '#fffdf7',
          stroke: '#fffdf7',
          lw: 2,
          sketch: false,
        });
      }
    }
  }

  private drawDuoToolbar(v: ViewState) {
    const L = this.L;
    const g = v.game;
    const frame = this.boil(v.time);
    toolsOnPage(v.toolPage).forEach((kind, i) => {
      const r = toolRect(L, kind, v.toolPage) ?? L.tools[kind];
      const stats = TOWERS[kind];
      const selected = v.selected === kind;
      const affordable = g.bricks >= stats.cost;
      const lift = selected ? 6 : v.hoverUi === kind ? 3 : 0;
      const fills: Partial<Record<TowerKind, string>> = {
        wall: PAL.red,
        shooter: PAL.blue,
        lobber: PAL.orange,
        smacker: PAL.red,
        ice: PAL.ice,
        spikebrick: PAL.steel,
        trap: PAL.yellow,
        gatherer: PAL.gold,
        blaster: PAL.crimson,
        spring: PAL.spring,
        tingling: PAL.zap,
        corroding: PAL.acid,
        bricktrick: PAL.trick,
        boomerang: PAL.boom,
        magnet: PAL.magnet,
        laser: PAL.laser,
        repair: PAL.repair,
      };
      const y = this.button(r, affordable ? (fills[kind] ?? PAL.blue) : '#9aa3ad', 2100 + i, { lift, selected, radius: 16 });
      inkText(this.ctx, stats.label, r.x + r.w / 2, y + 16, {
        size: 13,
        fill: '#fffdf7',
        maxWidth: r.w - 10,
      });
      this.drawTowerSprite(kind, r.x + r.w / 2 - 10, y + r.h - 8, 46, frame, 1);
      inkText(this.ctx, String(stats.cost), r.x + r.w - 20, y + r.h - 18, {
        size: 16,
        fill: affordable ? '#fffdf7' : '#ffd0cc',
        outline: 'none',
        shadow: false,
      });
    });
    const flip = L.pageFlip;
    const fy = this.button(flip, PAL.yellow, 2180, { lift: v.hoverUi === 'page' ? 3 : 0, radius: 16 });
    inkText(this.ctx, `${v.toolPage + 1}/4  FLIP`, flip.x + flip.w / 2, fy + flip.h / 2, {
      size: 18,
      fill: INK,
      outline: 'none',
      shadow: false,
    });

    const slime = L.slimeBar;
    if (slime) {
      this.pill(slime, 2201, '#3d5a32');
      const compact = slime.h < 80;
      inkText(this.ctx, 'PLAYER 2', slime.x + slime.w / 2, slime.y + (compact ? 16 : 18), {
        size: compact ? 16 : 18,
        fill: '#ffd0a8',
        shadow: false,
        outline: 'none',
      });
      if (!compact) {
        inkText(this.ctx, 'SLIME', slime.x + slime.w / 2, slime.y + 38, {
          size: 14,
          fill: '#fffdf7',
          shadow: false,
          outline: 'none',
        });
      }
      const ratio = Math.max(0, Math.min(1, g.slime / DUO_SLIME_MAX));
      const ctx = this.ctx;
      const barY = slime.y + (compact ? 30 : 50);
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(slime.x + 12, barY, (slime.w - 24) * ratio, 16, 8);
      ctx.fillStyle = '#8fd15a';
      ctx.fill();
      ctx.restore();
      inkText(this.ctx, `${Math.floor(g.slime)}`, slime.x + slime.w / 2, slime.y + (compact ? 54 : 74), {
        size: 16,
        fill: '#fffdf7',
        shadow: false,
        outline: 'none',
      });
    }

    const bugs = duoBugsOnPage(v.bugPage);
    (L.bugSlots ?? []).forEach((r, i) => {
      const kind = bugs[i];
      if (!kind) return;
      const cost = duoBugCost(kind);
      const selected = v.selectedBug === kind;
      const affordable = g.slime >= cost;
      const lift = selected ? 6 : v.hoverUi === `bug-${kind}` ? 3 : 0;
      const y = this.button(r, selected ? '#f0c43a' : affordable ? '#c984d6' : '#9aa3ad', 2300 + i, { lift: selected ? 8 : lift, selected, radius: 16 });
      this.drawCritter(kind, r.x + r.w / 2, y + r.h - 28, Math.min(74, r.h - 52), frame, v.time);
      inkText(this.ctx, ENEMIES[kind].label, r.x + r.w / 2, y + 18, {
        size: 18,
        fill: selected ? INK : '#fffdf7',
        outline: selected ? 'none' : INK,
        maxWidth: r.w - 16,
      });
      inkText(this.ctx, selected ? `PICKED  ${cost}` : `${cost} slime`, r.x + r.w / 2, y + r.h - 16, {
        size: 16,
        fill: selected ? INK : affordable ? '#fffdf7' : '#ffd0cc',
        outline: 'none',
        shadow: false,
      });
    });
    const bugFlip = L.bugPageFlip;
    if (bugFlip) {
      const y = this.button(bugFlip, PAL.yellow, 2380, { lift: v.hoverUi === 'bug-page' ? 3 : 0, radius: 16 });
      inkText(this.ctx, `BUGS ${v.bugPage + 1}/${DUO_BUG_PAGES}`, bugFlip.x + bugFlip.w / 2, y + bugFlip.h / 2, {
        size: 18,
        fill: INK,
        outline: 'none',
        shadow: false,
      });
    }
    if (v.selectedBug) {
      (L.rowBtns ?? []).forEach((r, i) => {
        const ctx = this.ctx;
        ctx.save();
        ctx.globalAlpha = 0.16;
        ctx.fillStyle = '#f0c43a';
        ctx.fillRect(L.lawn.x, L.lawn.y + i * L.cellH, L.lawn.w, L.cellH);
        ctx.globalAlpha = 0.55;
        ctx.fillRect(r.x, r.y + 6, r.w, r.h - 12);
        ctx.restore();
      });
    }
  }

  private drawDuoTrophy(v: ViewState, winner: 1 | 2) {
    const ctx = this.ctx;
    const L = this.L;
    const T = duoTrophyLayout(L);
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = 'rgba(42,38,34,0.55)';
    ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    ctx.restore();
    const rng = mulberry32(2501);
    shape(ctx, rectPts(T.panel.x + 6, T.panel.y + 8, T.panel.w, T.panel.h, 24), rng, { fill: 'rgba(42,38,34,0.3)', stroke: 'none' });
    shape(ctx, rectPts(T.panel.x, T.panel.y, T.panel.w, T.panel.h, 24), rng, { fill: '#fff6d8', lw: 4.6 });
    const trophyBottom = T.trophy.y + T.trophy.h;
    drawTrophy(ctx, T.trophy.x + T.trophy.w / 2, trophyBottom, Math.min(T.trophy.w, T.trophy.h), mulberry32(2502), v.time);
    const plateW = 220;
    const plateH = 42;
    const plateX = L.W / 2 - plateW / 2;
    const plateY = trophyBottom + 6;
    shape(ctx, rectPts(plateX, plateY, plateW, plateH, 10), mulberry32(2505), {
      fill: winner === 1 ? '#2f6fbf' : '#e07a32',
      lw: 3.4,
    });
    inkText(ctx, winner === 1 ? 'PLAYER ONE' : 'PLAYER TWO', L.W / 2, plateY + plateH / 2, {
      size: 26,
      fill: '#fffdf7',
    });
    inkText(ctx, winner === 1 ? 'Player One wins!' : 'Player Two wins!', L.W / 2, T.panel.y + T.panel.h * 0.62, {
      size: L.portrait ? 36 : 48,
      fill: winner === 1 ? '#2f6fbf' : '#c45a2a',
    });
    const ay = this.button(T.again, PAL.blue, 2503, { lift: v.hoverUi === 'duo-again' ? 4 : 0, radius: 18 });
    inkText(ctx, 'Play Again', T.again.x + T.again.w / 2, ay + T.again.h / 2, { size: 30, fill: '#fffdf7' });
    const hy = this.button(T.home, PAL.yellow, 2504, { lift: v.hoverUi === 'duo-home' ? 4 : 0, radius: 18 });
    inkText(ctx, 'Home', T.home.x + T.home.w / 2, hy + T.home.h / 2, { size: 30, fill: INK, outline: 'none' });
  }

  private drawTitle(v: ViewState) {
    const ctx = this.ctx;
    const L = this.L;
    const T = titleLayout(L);
    const frame = this.boil(v.time);
    this.drawBanner(ctx, T.banner, mulberry32(41));
    inkText(ctx, 'Pick a level. Snap towers down. Stop the critters before they reach your fort!', T.subtitle.x, T.subtitle.y, {
      size: L.portrait ? 24 : 26,
      font: 'hand',
      fill: INK,
      outline: 'none',
      maxWidth: L.W - 48,
    });

    const cards: { name: SpriteName; title: string; blurb: string; cost: number }[] = [
      { name: 'wall0', title: 'Brick Wall', blurb: 'Blocks the path.', cost: TOWERS.wall.cost },
      { name: 'shooter', title: 'Stud Shooter', blurb: 'Fires down the lane.', cost: TOWERS.shooter.cost },
      { name: 'lobber', title: 'Stud Lobber', blurb: 'Lobs at flyers.', cost: TOWERS.lobber.cost },
      { name: 'smacker', title: 'Stud Smacker', blurb: 'Punches shells.', cost: TOWERS.smacker.cost },
      { name: 'ice', title: 'Ice Shock', blurb: 'Cools lava bugs.', cost: TOWERS.ice.cost },
      { name: 'spikebrick', title: 'Spike Brick', blurb: 'Pokes walkers.', cost: TOWERS.spikebrick.cost },
      { name: 'trap', title: 'Glue Trap', blurb: 'Slows critters.', cost: TOWERS.trap.cost },
      { name: 'gatherer', title: 'Gatherer', blurb: 'Catches bricks.', cost: TOWERS.gatherer.cost },
      { name: 'blaster', title: 'Blaster', blurb: 'Bombs walkers.', cost: TOWERS.blaster.cost },
      { name: 'spring', title: 'Spring', blurb: 'Hits flyers.', cost: TOWERS.spring.cost },
      { name: 'tingling', title: 'Tingling', blurb: 'Zaps wet bugs.', cost: TOWERS.tingling.cost },
      { name: 'corroding', title: 'Corroding', blurb: 'Melts metal.', cost: TOWERS.corroding.cost },
      { name: 'bricktrick', title: 'Brick Trick', blurb: 'Tricks bugs.', cost: TOWERS.bricktrick.cost },
      { name: 'boomerang', title: 'Boomerang', blurb: 'Hits twice.', cost: TOWERS.boomerang.cost },
      { name: 'magnet', title: 'Magnet Brick', blurb: 'Yanks bugs.', cost: TOWERS.magnet.cost },
      { name: 'laser', title: 'Laser Brick', blurb: 'Hits the row.', cost: TOWERS.laser.cost },
      { name: 'repair', title: 'Repair Brick', blurb: 'Fixes neighbors.', cost: TOWERS.repair.cost },
    ];
    cards.forEach((c, i) => {
      const r = T.panels[i];
      const rng = mulberry32(1000 + i);
      const compact = r.w < 280;
      shape(ctx, rectPts(r.x + 4, r.y + 5, r.w, r.h, 6), rng, { fill: 'rgba(42,38,34,0.25)', stroke: 'none' });
      shape(ctx, rectPts(r.x, r.y, r.w, r.h, 6), rng, { fill: '#fffdf7', lw: 4 });
      const size = compact ? (L.portrait ? 40 : 42) : L.portrait ? 78 : 86;
      this.drawSprite(c.name, r.x + (compact ? 22 : L.portrait ? 48 : 56), r.y + (compact ? r.h - 8 : r.h - 6), size, frame);
      const tx = r.x + (compact ? 42 : L.portrait ? 96 : 112);
      inkText(ctx, c.title.toUpperCase(), tx, r.y + (compact ? 16 : L.portrait ? 36 : 32), {
        size: compact ? (L.portrait ? 11 : 13) : L.portrait ? 22 : 24,
        fill: INK,
        align: 'left',
        outline: 'none',
        shadow: false,
        maxWidth: r.w - (compact ? 50 : L.portrait ? 108 : 124),
      });
      inkText(ctx, c.blurb, tx, r.y + (compact ? 32 : L.portrait ? 62 : 56), {
        size: compact ? 12 : 20,
        font: 'hand',
        fill: '#5d574e',
        align: 'left',
        outline: 'none',
        maxWidth: r.w - (compact ? 50 : L.portrait ? 108 : 130),
      });
      const tagW = compact ? 58 : 80;
      const tagH = compact ? 20 : 30;
      const tagX = r.x + r.w - tagW - 6;
      const tagY = r.y + r.h - tagH - 4;
      shape(ctx, rectPts(tagX, tagY, tagW, tagH, 10), rng, { fill: PAL.yellowHi, lw: 2.4 });
      const bi = compact ? 20 : 26;
      ctx.drawImage(sprite('brickIcon', this.px(bi), 0), tagX + 3, tagY + 3, bi, bi);
      inkText(ctx, String(c.cost), tagX + tagW * 0.64, tagY + tagH / 2, {
        size: compact ? 16 : 20,
        fill: INK,
        outline: 'none',
        shadow: false,
      });
    });

    T.levels.forEach((rect, i) => {
      const lv = LEVELS[LEVEL_IDS[i]];
      const id = `level${lv.id}`;
      const open = isLevelUnlocked(v.records, lv.id);
      const pulse = open && i === 0 ? Math.abs(Math.sin(v.time * 3)) * 3 : 0;
      const y = this.button(rect, open ? LEVEL_COLORS[i] : '#c9c3b6', 1100 + i, {
        lift: pulse + (open && v.hoverUi === id ? 4 : 0),
        radius: 18,
      });
      const best = v.records.levels[lv.id];
      const bestLine = !open
        ? `Beat Level ${lv.id - 1}`
        : best
          ? `Best: ${formatScore(best.score)} · ${best.stars}★`
          : 'Best: —';
      const titleSize = Math.round(Math.min(36, Math.max(24, rect.h * 0.22)));
      const lineSize = Math.round(Math.min(26, Math.max(18, rect.h * 0.16)));
      inkText(ctx, `Level ${lv.id}`, rect.x + rect.w / 2, y + rect.h * 0.26, {
        size: titleSize,
        fill: '#fffdf7',
      });
      inkText(ctx, lv.name, rect.x + rect.w / 2, y + rect.h * 0.52, {
        size: lineSize,
        font: 'hand',
        fill: open ? INK : '#5c574f',
        outline: 'none',
        maxWidth: rect.w - 18,
      });
      inkText(ctx, bestLine, rect.x + rect.w / 2, y + rect.h * 0.78, {
        size: lineSize,
        font: 'hand',
        fill: open ? INK : '#5c574f',
        outline: 'none',
        maxWidth: rect.w - 16,
      });
    });

    const endlessBest = v.records.endless;
    const endlessLabel = endlessBest ? `Best: wave ${endlessBest.wave} · ${formatScore(endlessBest.score)}` : 'Best: —';
    const ey = this.button(T.endless, PAL.purple, 1200, { lift: v.hoverUi === 'endless' ? 4 : 0, radius: 22 });
    inkText(ctx, 'Endless', T.endless.x + T.endless.w / 2, ey + T.endless.h * 0.36, {
      size: L.portrait ? 36 : 34,
      fill: '#fffdf7',
    });
    inkText(ctx, endlessLabel, T.endless.x + T.endless.w / 2, ey + T.endless.h * 0.72, {
      size: 22,
      font: 'hand',
      fill: '#fffdf7',
      outline: 'none',
      maxWidth: T.endless.w - 28,
    });

    inkText(ctx, 'Tap a level or Endless. Keys 1–9 pick a level. 0 starts Endless.', T.footer.x, T.footer.y, {
      size: L.portrait ? 22 : 20,
      font: 'hand',
      fill: '#8a8378',
      outline: 'none',
      maxWidth: L.W - 48,
    });
  }

  private drawLegoButton(v: ViewState, screen: 'title' | 'play') {
    if (v.almanacOpen) return;
    if (screen === 'play') {
      const phase = v.game.phase;
      if (phase === 'won' || phase === 'lost' || v.game.awaitingPerk) return;
      if (v.duo) return;
    }
    const L = this.L;
    const r = legoButtonRect(L, screen);
    const hover = v.hoverUi === 'lego';
    const y = this.button(r, PAL.yellow, 1301, { lift: hover ? 4 : 0, radius: 16 });
    const brick = Math.min(r.h * 0.52, 36);
    this.ctx.drawImage(sprite('brickIcon', this.px(brick), 0), r.x + 10, y + (r.h - brick) / 2, brick, brick);
    inkText(this.ctx, 'LEGO', r.x + r.w * 0.62, y + r.h / 2, {
      size: L.portrait ? 22 : 26,
      fill: INK,
      outline: 'none',
      shadow: false,
    });
    if (canAffordUpgrade(v.wallet)) {
      const badge = Math.min(28, r.h * 0.38);
      const bx = r.x + r.w - badge - 4;
      const by = y - 4;
      shape(this.ctx, rectPts(bx, by, badge, badge, 8), mulberry32(1308), { fill: '#f0c43a', lw: 2.4 });
      inkText(this.ctx, '$', bx + badge / 2, by + badge / 2, {
        size: Math.max(14, badge * 0.62),
        fill: INK,
        outline: 'none',
        shadow: false,
      });
    }
  }

  private drawAlmanac(v: ViewState) {
    const ctx = this.ctx;
    const L = this.L;
    const tab = v.almanacTab;
    const pages = pageCount(L, tab);
    const page = Math.max(0, Math.min(v.almanacPage, pages - 1));
    const A = almanacLayout(L, tab, page);
    const frame = this.boil(v.time);

    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = 'rgba(42,38,34,0.55)';
    ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    ctx.restore();

    const rng = mulberry32(1401);
    shape(ctx, rectPts(A.book.x + 8, A.book.y + 12, A.book.w, A.book.h, 14), rng, { fill: INK, stroke: 'none' });
    shape(ctx, rectPts(A.book.x, A.book.y, A.book.w, A.book.h, 14), rng, { fill: '#fff6e4', lw: 5.2 });
    ctx.save();
    ctx.globalAlpha = 0.55;
    shape(ctx, rectPts(A.book.x + 12, A.book.y + 12, A.book.w - 24, A.book.h - 24, 8), rng, { lw: 2, sketch: false });
    ctx.restore();

    if (!L.portrait) {
      inkText(ctx, 'LEGO ALMANAC', A.book.x + 28, A.book.y + 42, {
        size: 32,
        fill: INK,
        align: 'left',
        outline: 'none',
        shadow: false,
      });
    } else {
      inkText(ctx, 'LEGO ALMANAC', A.book.x + A.book.w / 2, A.book.y + 36, {
        size: 30,
        fill: INK,
        outline: 'none',
        shadow: false,
      });
    }

    const tabMeta: { id: AlmanacTab; label: string }[] = [
      { id: 'legos', label: `LEGOS (${tabCount('legos')})` },
      { id: 'merges', label: `MERGES (${tabCount('merges')})` },
      { id: 'triples', label: `TRIPLES (${tabCount('triples')})` },
      { id: 'bugs', label: `BUGS (${tabCount('bugs')})` },
    ];
    for (const t of tabMeta) {
      const rect = A.tabs[t.id];
      const on = tab === t.id;
      const hover = v.hoverUi === `almanac-tab-${t.id}`;
      shape(ctx, rectPts(rect.x, rect.y, rect.w, rect.h, 12), mulberry32(1410 + t.id.length), {
        fill: on ? PAL.yellow : '#fffdf7',
        lw: on ? 4.2 : 3.2,
      });
      if (hover && !on) {
        ctx.save();
        ctx.globalAlpha = 0.18;
        shape(ctx, rectPts(rect.x, rect.y, rect.w, rect.h, 12), mulberry32(1420), { fill: PAL.yellow, stroke: 'none' });
        ctx.restore();
      }
      inkText(ctx, t.label, rect.x + rect.w / 2, rect.y + rect.h / 2, {
        size: L.portrait ? 13 : 15,
        fill: INK,
        outline: 'none',
        shadow: false,
        maxWidth: rect.w - 10,
      });
    }

    shape(ctx, rectPts(A.cashPill.x, A.cashPill.y, A.cashPill.w, A.cashPill.h, 12), mulberry32(1418), {
      fill: '#d7f0a4',
      lw: 3,
    });
    inkText(ctx, `$${Math.max(0, Math.floor(v.wallet.cash))}`, A.cashPill.x + A.cashPill.w / 2, A.cashPill.y + A.cashPill.h / 2, {
      size: L.portrait ? 18 : 20,
      fill: INK,
      outline: 'none',
      shadow: false,
      maxWidth: A.cashPill.w - 10,
    });

    const closeHover = v.hoverUi === 'almanac-close';
    const cy = this.button(A.close, PAL.red, 1430, { lift: closeHover ? 3 : 0, radius: 14 });
    inkText(ctx, 'CLOSE', A.close.x + A.close.w / 2, cy + A.close.h / 2, {
      size: L.portrait ? 20 : 22,
      fill: INK,
      outline: 'none',
      shadow: false,
    });

    shape(ctx, rectPts(A.grid.x, A.grid.y, A.grid.w, A.grid.h, 12), mulberry32(1440), { fill: '#fffdf7', lw: 3.4 });
    shape(ctx, rectPts(A.spotlight.x, A.spotlight.y, A.spotlight.w, A.spotlight.h, 12), mulberry32(1441), {
      fill: '#fffdf7',
      lw: 3.4,
    });

    const start = page * pageSize(L, tab);
    A.tiles.forEach((tile, i) => {
      const index = start + i;
      const selected = index === v.almanacIndex;
      const hover = v.hoverUi === `almanac-tile-${index}`;
      shape(ctx, rectPts(tile.x, tile.y, tile.w, tile.h, 10), mulberry32(1500 + index), {
        fill: selected ? PAL.yellowHi : hover ? '#fff6e4' : '#f7f1e4',
        lw: selected ? 4.4 : 2.8,
      });
      if (selected) {
        shape(ctx, rectPts(tile.x - 3, tile.y - 3, tile.w + 6, tile.h + 6, 12), mulberry32(1600 + index), {
          stroke: INK,
          lw: 3.2,
          fill: undefined,
        });
      }
      const icon = tab === 'triples'
        ? Math.min(tile.w * 0.78, tile.h * 0.72, L.portrait ? 64 : 82)
        : Math.min(tile.w * 0.62, tile.h * 0.58, L.portrait ? 52 : 64);
      const cx = tile.x + tile.w / 2;
      const bottom = tile.y + tile.h - (L.portrait ? 22 : 24);
      this.drawAlmanacIcon(tab, index, cx, bottom, icon, frame, v.time);
      if (tab === 'triples') {
        const kind = ALMANAC_TRIPLES[index]?.into;
        if (kind) this.drawTripleBadge(cx - icon * 0.42, this.tripleBadgeY(bottom, icon, isFloorKind(kind), tile.y + 4));
      }
      inkText(ctx, this.almanacShortName(tab, index), cx, tile.y + tile.h - 12, {
        size: L.portrait ? 12 : 13,
        fill: INK,
        outline: 'none',
        shadow: false,
        maxWidth: tile.w - 8,
      });
      if (tab === 'legos') {
        const kind = ALMANAC_LEGOS[index];
        const level = kind ? legoLevel(v.wallet.levels, kind) : 1;
        if (level > 1) this.drawLevelBadge(tile.x + tile.w - 8, tile.y + 8, level);
      }
    });

    if (A.paged) {
      const prevHover = v.hoverUi === 'almanac-prev';
      const nextHover = v.hoverUi === 'almanac-next';
      const py = this.button(A.prev, PAL.yellow, 1450, { lift: prevHover ? 3 : 0, radius: 12 });
      inkText(ctx, '◀ PREV', A.prev.x + A.prev.w / 2, py + A.prev.h / 2, {
        size: 16,
        fill: INK,
        outline: 'none',
        shadow: false,
      });
      const ny = this.button(A.next, PAL.yellow, 1451, { lift: nextHover ? 3 : 0, radius: 12 });
      inkText(ctx, 'NEXT ▶', A.next.x + A.next.w / 2, ny + A.next.h / 2, {
        size: 16,
        fill: INK,
        outline: 'none',
        shadow: false,
      });
      inkText(ctx, `${page + 1}/${pages}`, A.pageLabel.x, A.pageLabel.y, {
        size: 20,
        fill: INK,
        outline: 'none',
        shadow: false,
      });
    }

    this.drawAlmanacSpotlight(v, A.spotlight, frame);
  }

  private almanacShortName(tab: AlmanacTab, index: number): string {
    if (tab === 'legos') return towerLabel(ALMANAC_LEGOS[index] ?? 'wall');
    if (tab === 'merges') return towerLabel(ALMANAC_MERGES[index]?.into ?? 'bastion');
    if (tab === 'triples') return towerLabel(ALMANAC_TRIPLES[index]?.into ?? 'missilefort');
    return bugLabel(ALMANAC_BUGS[index] ?? 'blob');
  }

  private drawAlmanacIcon(
    tab: AlmanacTab,
    index: number,
    cx: number,
    bottom: number,
    size: number,
    frame: number,
    time: number,
  ) {
    if (tab === 'legos') {
      const kind = ALMANAC_LEGOS[index];
      if (kind) this.drawTowerSprite(kind, cx, bottom, size, frame, 1);
      return;
    }
    if (tab === 'merges') {
      const kind = ALMANAC_MERGES[index]?.into;
      if (kind) this.drawTowerSprite(kind, cx, bottom, size, frame, 1);
      return;
    }
    if (tab === 'triples') {
      const kind = ALMANAC_TRIPLES[index]?.into;
      if (kind) this.drawTowerSprite(kind, cx, bottom, size, frame, 1);
      return;
    }
    const kind = ALMANAC_BUGS[index];
    if (!kind) return;
    if (kind === 'roller') this.drawRoller(cx, bottom, size * 0.9, frame, -time * 5);
    else this.drawCritter(kind, cx, bottom, size, frame, time);
  }

  private drawAlmanacSpotlight(v: ViewState, box: Rect, frame: number) {
    const ctx = this.ctx;
    const L = this.L;
    const tab = v.almanacTab;
    const index = v.almanacIndex;
    const pad = 16;
    const previewH = tab === 'triples' ? (L.portrait ? 112 : 128) : tab === 'legos' ? (L.portrait ? 112 : 132) : L.portrait ? 150 : 188;
    const window: Rect = { x: box.x + pad, y: box.y + pad, w: box.w - pad * 2, h: previewH };
    shape(ctx, rectPts(window.x, window.y, window.w, window.h, 12), mulberry32(1700), { fill: '#f4efe3', lw: 3.2 });

    const icon = tab === 'triples'
      ? Math.min(window.w * 0.72, window.h * 0.86, 168)
      : Math.min(window.w * 0.55, window.h * 0.78, 150);
    const iconBottom = window.y + window.h - 12;
    this.drawAlmanacIcon(tab, index, window.x + window.w / 2, iconBottom, icon, frame, v.time);
    if (tab === 'triples') {
      const kind = ALMANAC_TRIPLES[index]?.into;
      if (kind) {
        this.drawTripleBadge(
          window.x + window.w / 2 - icon * 0.42,
          this.tripleBadgeY(iconBottom, icon, isFloorKind(kind), window.y + 8),
        );
      }
    }

    let name = '';
    let blurb = '';
    const badges: string[] = [];
    if (tab === 'legos') {
      const kind = ALMANAC_LEGOS[index] ?? 'wall';
      const stats = TOWERS[kind];
      name = stats.label;
      blurb = legoBlurb(kind);
      const level = legoLevel(v.wallet.levels, kind);
      badges.push(`LVL ${level} / 5`, `${stats.cost} BRICKS`, hpBadge(scaledHp(kind, v.wallet.levels)), legoRole(kind));
    } else if (tab === 'merges') {
      const recipe = ALMANAC_MERGES[index] ?? ALMANAC_MERGES[0];
      const stats = TOWERS[recipe.into];
      name = stats.label;
      blurb = mergeBlurb(recipe.into);
      badges.push(hpBadge(stats.hp), mergeRole(recipe.into));
    } else if (tab === 'triples') {
      const recipe = ALMANAC_TRIPLES[index] ?? ALMANAC_TRIPLES[0];
      const stats = TOWERS[recipe.into];
      name = stats.label;
      blurb = tripleBlurb(recipe.into);
      badges.push(`${stats.cost} BRICKS`, hpBadge(stats.hp), tripleRole(recipe.into));
    } else {
      const kind = ALMANAC_BUGS[index] ?? 'blob';
      const stats = ENEMIES[kind];
      name = stats.label;
      blurb = bugBlurb(kind);
      badges.push(...bugTraits(kind), hpBadge(stats.hp), speedFeel(stats.speed));
    }

    inkText(ctx, name.toUpperCase(), box.x + box.w / 2, window.y + window.h + 28, {
      size: L.portrait ? 22 : 26,
      fill: INK,
      outline: 'none',
      shadow: false,
      maxWidth: box.w - 24,
    });

    let badgeX = box.x + 16;
    let badgeY = window.y + window.h + 50;
    const badgeH = 26;
    for (const badge of badges) {
      ctx.font = `16px "Luckiest Guy"`;
      const bw = Math.min(box.w - 32, ctx.measureText(badge).width + 18);
      if (badgeX + bw > box.x + box.w - 16) {
        badgeX = box.x + 16;
        badgeY += badgeH + 6;
      }
      shape(ctx, rectPts(badgeX, badgeY, bw, badgeH, 10), mulberry32(1710 + badge.length), {
        fill: PAL.yellowHi,
        lw: 2.4,
      });
      inkText(ctx, badge, badgeX + bw / 2, badgeY + badgeH / 2, {
        size: 14,
        fill: INK,
        outline: 'none',
        shadow: false,
      });
      badgeX += bw + 6;
    }

    let textY = badgeY + badgeH + 22;
    if (tab === 'bugs') {
      const kind = ALMANAC_BUGS[index] ?? 'blob';
      const weak = bugWeakAgainst(kind);
      inkText(ctx, 'WEAK AGAINST', box.x + box.w / 2, textY, {
        size: L.portrait ? 14 : 16,
        fill: INK,
        outline: 'none',
        shadow: false,
      });
      const pillY = textY + 18;
      ctx.font = `15px "Luckiest Guy"`;
      const pw = Math.min(box.w - 28, ctx.measureText(weak).width + 22);
      const px = box.x + (box.w - pw) / 2;
      shape(ctx, rectPts(px, pillY, pw, 28, 12), mulberry32(1722), { fill: '#3a3835', lw: 2.6 });
      inkText(ctx, weak, box.x + box.w / 2, pillY + 14, {
        size: L.portrait ? 13 : 15,
        fill: '#fffdf7',
        outline: 'none',
        shadow: false,
        maxWidth: pw - 12,
      });
      textY = pillY + 40;
    }
    if (tab === 'merges') {
      const recipe = ALMANAC_MERGES[index] ?? ALMANAC_MERGES[0];
      const rowY = textY + 8;
      const mini = L.portrait ? 36 : 44;
      const leftX = box.x + box.w * 0.28;
      const rightX = box.x + box.w * 0.72;
      this.drawTowerSprite(recipe.a, leftX, rowY + mini, mini, frame, 1);
      this.drawTowerSprite(recipe.b, rightX, rowY + mini, mini, frame, 1);
      inkText(ctx, '+', box.x + box.w / 2, rowY + mini * 0.45, {
        size: 28,
        fill: INK,
        outline: 'none',
        shadow: false,
      });
      inkText(ctx, towerLabel(recipe.a), leftX, rowY + mini + 16, {
        size: 13,
        fill: INK,
        outline: 'none',
        shadow: false,
        maxWidth: box.w * 0.36,
      });
      inkText(ctx, towerLabel(recipe.b), rightX, rowY + mini + 16, {
        size: 13,
        fill: INK,
        outline: 'none',
        shadow: false,
        maxWidth: box.w * 0.36,
      });
      textY = rowY + mini + 36;
    }
    if (tab === 'triples') {
      const recipe = ALMANAC_TRIPLES[index] ?? ALMANAC_TRIPLES[0];
      const rowY = textY + 4;
      const mini = L.portrait ? 40 : 48;
      const leftX = box.x + box.w * 0.22;
      const midX = box.x + box.w * 0.5;
      const rightX = box.x + box.w * 0.78;
      this.drawTowerSprite(recipe.a, leftX, rowY + mini, mini, frame, 1);
      this.drawTowerSprite(recipe.b, midX, rowY + mini, mini, frame, 1);
      this.drawTowerSprite(recipe.c, rightX, rowY + mini, mini, frame, 1);
      inkText(ctx, '+', box.x + box.w * 0.35, rowY + mini * 0.45, {
        size: 22,
        fill: INK,
        outline: 'none',
        shadow: false,
      });
      inkText(ctx, '+', box.x + box.w * 0.65, rowY + mini * 0.45, {
        size: 22,
        fill: INK,
        outline: 'none',
        shadow: false,
      });
      const recipeLabel = L.portrait || box.w < 360 ? 10 : 12;
      const drawRecipeName = (label: string, x: number) => {
        const parts = label.split(' ');
        if (parts.length > 1) {
          inkText(ctx, parts[0], x, rowY + mini + 12, {
            size: recipeLabel,
            fill: INK,
            outline: 'none',
            shadow: false,
            maxWidth: box.w * 0.3,
          });
          inkText(ctx, parts.slice(1).join(' '), x, rowY + mini + 24, {
            size: recipeLabel,
            fill: INK,
            outline: 'none',
            shadow: false,
            maxWidth: box.w * 0.3,
          });
          return;
        }
        inkText(ctx, label, x, rowY + mini + 14, {
          size: recipeLabel,
          fill: INK,
          outline: 'none',
          shadow: false,
          maxWidth: box.w * 0.3,
        });
      };
      drawRecipeName(towerLabel(recipe.a), leftX);
      drawRecipeName(towerLabel(recipe.b), midX);
      drawRecipeName(towerLabel(recipe.c), rightX);
      const recipeWrap = [recipe.a, recipe.b, recipe.c].some((kind) => towerLabel(kind).includes(' '));
      textY = rowY + mini + (recipeWrap ? 42 : 32);
    }

    const words = blurb.split(' ');
    const lines: string[] = [];
    let cur = '';
    const blurbSize = L.portrait ? 16 : 18;
    const blurbMax = box.w - 28;
    ctx.font = `${blurbSize}px "Patrick Hand"`;
    for (const word of words) {
      const next = cur ? `${cur} ${word}` : word;
      if (ctx.measureText(next).width > blurbMax && cur) {
        lines.push(cur);
        cur = word;
      } else cur = next;
    }
    if (cur) lines.push(cur);
    const footer = tab === 'legos' ? (L.portrait ? 78 : 86) : 16;
    const lineH = L.portrait ? 18 : 20;
    const room = Math.max(1, Math.floor((box.y + box.h - footer - textY) / lineH));
    const shown = lines.slice(0, room);
    shown.forEach((lineText, i) => {
      inkText(ctx, lineText, box.x + box.w / 2, textY + i * lineH, {
        size: blurbSize,
        font: 'hand',
        fill: INK,
        outline: 'none',
        maxWidth: blurbMax,
      });
    });
    if (tab === 'legos') {
      const kind = ALMANAC_LEGOS[index] ?? 'wall';
      const noteY = textY + shown.length * lineH + 8;
      inkText(ctx, upgradeNote(kind, v.wallet.levels), box.x + box.w / 2, noteY, {
        size: L.portrait ? 15 : 17,
        fill: INK,
        outline: 'none',
        shadow: false,
        maxWidth: box.w - 28,
      });
      this.drawUpgradeButton(v, box);
    }
  }

  private drawUpgradeButton(v: ViewState, box: Rect) {
    const L = this.L;
    const A_h = L.portrait ? 46 : 52;
    const btn: Rect = {
      x: box.x + 14,
      y: box.y + box.h - A_h - 12,
      w: box.w - 28,
      h: A_h,
    };
    const kind = ALMANAC_LEGOS[v.almanacIndex] ?? 'wall';
    const level = legoLevel(v.wallet.levels, kind);
    const ctx = this.ctx;
    if (level >= MAX_LEGO_LEVEL) {
      shape(ctx, rectPts(btn.x, btn.y, btn.w, btn.h, 14), mulberry32(1733), { fill: '#f0c43a', lw: 3.4 });
      inkText(ctx, 'MAX LEVEL', btn.x + btn.w / 2, btn.y + btn.h / 2, {
        size: L.portrait ? 20 : 24,
        fill: INK,
        outline: 'none',
        shadow: false,
      });
      return;
    }
    const cost = upgradeCost(level);
    const afford = v.wallet.cash >= cost;
    const hover = v.hoverUi === 'almanac-upgrade';
    const y = this.button(btn, afford ? '#86d06b' : '#d9d3c6', 1734, { lift: afford && hover ? 3 : 0, radius: 14 });
    inkText(ctx, afford ? `UPGRADE $${cost}` : `NEED $${cost}`, btn.x + btn.w / 2, y + btn.h / 2, {
      size: L.portrait ? 20 : 24,
      fill: INK,
      outline: 'none',
      shadow: false,
      maxWidth: btn.w - 16,
    });
  }

  private drawLevelBadge(x: number, y: number, level: number) {
    const w = 28;
    const h = 18;
    shape(this.ctx, rectPts(x - w, y, w, h, 6), mulberry32(1800 + level), { fill: '#f0c43a', lw: 2.2 });
    inkText(this.ctx, `L${level}`, x - w / 2, y + h / 2, {
      size: 12,
      fill: INK,
      outline: 'none',
      shadow: false,
    });
  }

  private drawCashPops(v: ViewState) {
    const ctx = this.ctx;
    for (const fx of v.effects) {
      if (fx.kind !== 'cash') continue;
      const p = fx.t / fx.dur;
      const rng = mulberry32(Math.floor(fx.x * 13 + fx.y * 7));
      ctx.save();
      const size = fx.size ?? 42;
      const grow = p < 0.15 ? 0.55 + (p / 0.15) * 0.65 : 1;
      ctx.globalAlpha = p > 0.75 ? (1 - p) / 0.25 : 1;
      ctx.translate(fx.x, fx.y - p * 18);
      ctx.rotate(fx.rot ?? -0.04);
      ctx.scale(grow, grow);
      ctx.font = `${size}px "Luckiest Guy"`;
      const tw = ctx.measureText(fx.text ?? '+$50').width;
      const rx = tw * 0.5 + size * 0.7;
      shape(ctx, starburstPts(0, 0, rx, rx * 0.72, 13, rng, Math.min(1, (size * 1.25) / rx)), rng, {
        fill: '#f0c43a',
        lw: 3,
      });
      inkText(ctx, fx.text ?? '+$50', 0, 0, { size, fill: INK, outline: 'none', shadow: false });
      ctx.restore();
    }
  }

  private turnSplitX() {
    return this.L.lawn.x + LEGO_COLS * this.L.cellW;
  }

  private drawHalfWash() {
    const L = this.L;
    const ctx = this.ctx;
    const split = this.turnSplitX();
    ctx.save();
    ctx.globalAlpha = 0.22;
    ctx.fillStyle = PAL.blue;
    ctx.fillRect(L.lawn.x, L.lawn.y, split - L.lawn.x, L.lawn.h);
    ctx.fillStyle = PAL.purple;
    ctx.fillRect(split, L.lawn.y, L.lawn.x + L.lawn.w - split, L.lawn.h);
    ctx.restore();
    line(
      ctx,
      [
        { x: split, y: L.lawn.y + 6 },
        { x: split, y: L.lawn.y + L.lawn.h - 6 },
      ],
      mulberry32(2901),
      6,
      INK,
      1.2,
    );
  }

  private paintCritter(
    ctx: CanvasRenderingContext2D,
    kind: EnemyKind,
    cx: number,
    bottom: number,
    size: number,
    frame: number,
    time: number,
  ) {
    const draw = (name: SpriteName, dx: number, dy: number, s: number, o: { alpha?: number; rot?: number } = {}) => {
      const img = sprite(name, this.px(s), frame);
      ctx.save();
      ctx.translate(dx, dy);
      if (o.rot) ctx.rotate(o.rot);
      if (o.alpha !== undefined) ctx.globalAlpha = o.alpha;
      ctx.drawImage(img, -s / 2, -s * 0.9, s, s);
      ctx.restore();
    };
    if (kind === 'roller') {
      draw('rollerBody', cx, bottom, size * 0.9);
      const wheel = size * 0.4;
      const img = sprite('rollerWheel', this.px(wheel), frame);
      ctx.save();
      ctx.translate(cx + size * 0.1, bottom - size * 0.18);
      ctx.rotate(-time * 5);
      ctx.drawImage(img, -wheel / 2, -wheel / 2, wheel, wheel);
      ctx.restore();
    } else if (kind === 'blob') draw('blob', cx, bottom, size * 0.86);
    else if (kind === 'beetle') draw(Math.floor(time * 6) % 2 ? 'beetleA' : 'beetleB', cx, bottom, size);
    else if (kind === 'pogo') draw(Math.floor(time * 6) % 2 ? 'pogoA' : 'pogoB', cx, bottom, size);
    else if (kind === 'crab') draw(Math.floor(time * 4) % 2 ? 'crabWalk' : 'crabChomp', cx, bottom, size);
    else if (kind === 'wisp') draw('wisp', cx, bottom, size * 0.92, { alpha: 0.9 });
    else if (kind === 'skitter') draw('skitter', cx, bottom, size * 0.88);
    else if (kind === 'flyingAnt') draw(Math.floor(time * 10) % 2 ? 'flyingAntA' : 'flyingAntB', cx, bottom - 8, size * 1.12);
    else if (kind === 'leech') draw(Math.floor(time * 6) % 2 ? 'leechA' : 'leechB', cx, bottom, size * 1.02);
    else if (kind === 'bumble') draw(Math.floor(time * 10) % 2 ? 'bumbleA' : 'bumbleB', cx, bottom - 8, size * 1.08);
    else if (kind === 'stink') draw('stink', cx, bottom, size * 1.02);
    else if (kind === 'flea') draw(Math.floor(time * 8) % 2 ? 'fleaA' : 'fleaB', cx, bottom, size * 0.78);
    else if (kind === 'kingCrab') draw(Math.floor(time * 4) % 2 ? 'kingCrabWalk' : 'kingCrabChomp', cx, bottom, size * 1.28);
    else if (kind === 'skyHornet') draw(Math.floor(time * 10) % 2 ? 'skyHornetA' : 'skyHornetB', cx, bottom - 8, size * 1.32);
    else if (kind === 'magmaQueen') draw(Math.floor(time * 6) % 2 ? 'magmaQueenA' : 'magmaQueenB', cx, bottom, size * 1.28);
    else if (kind === 'sapBeetle') draw(Math.floor(time * 6) % 2 ? 'sapBeetleA' : 'sapBeetleB', cx, bottom, size * 1.02);
    else if (kind === 'ironHornet') draw(Math.floor(time * 10) % 2 ? 'ironHornetA' : 'ironHornetB', cx, bottom - 8, size * 1.16);
    else if (kind === 'shellTank') draw('shellTank', cx, bottom, size * 1.22);
    else if (kind === 'thief') draw('thief', cx, bottom, size * 0.96);
    else if (kind === 'hopper') draw(Math.floor(time * 8) % 2 ? 'hopperA' : 'hopperB', cx, bottom, size * 0.92);
    else if (kind === 'splitMite') draw('splitMite', cx, bottom, size * 1.04);
    else if (kind === 'lakeLice') draw(Math.floor(time * 6) % 2 ? 'lakeLiceA' : 'lakeLiceB', cx, bottom, size * 1.02);
    else if (kind === 'metalAnt') draw(Math.floor(time * 5) % 2 ? 'metalAntA' : 'metalAntB', cx, bottom, size * 1.12);
    else if (kind === 'xray') draw(Math.floor(time * 6) % 2 ? 'xrayA' : 'xrayB', cx, bottom, size * 1.04);
    else if (kind === 'bubbleBug') draw('bubbleBug', cx, bottom, size * 1.02);
    else if (kind === 'tunnelWorm') draw(Math.floor(time * 7) % 2 ? 'tunnelWormA' : 'tunnelWormB', cx, bottom, size * 1.04);
    else if (kind === 'medicMoth') draw(Math.floor(time * 10) % 2 ? 'medicMothA' : 'medicMothB', cx, bottom - 8, size * 1.1);
    else if (kind === 'rocketRoach') draw(Math.floor(time * 8) % 2 ? 'rocketRoachA' : 'rocketRoachB', cx, bottom, size * 1.02);
    else if (kind === 'mirrorBeetle') draw(Math.floor(time * 6) % 2 ? 'mirrorBeetleA' : 'mirrorBeetleB', cx, bottom, size * 1.06);
    else if (kind === 'snowBeetle') draw(Math.floor(time * 6) % 2 ? 'snowBeetleA' : 'snowBeetleB', cx, bottom, size * 1.06);
    else if (kind === 'webSpider') draw(Math.floor(time * 7) % 2 ? 'webSpiderA' : 'webSpiderB', cx, bottom, size * 1.08);
    else if (kind === 'ghostGnat') draw(Math.floor(time * 10) % 2 ? 'ghostGnatA' : 'ghostGnatB', cx, bottom, size * 0.96);
    else if (kind === 'glueSlug') draw(Math.floor(time * 5) % 2 ? 'glueSlugA' : 'glueSlugB', cx, bottom, size * 1.04);
    else if (kind === 'ramRhino') draw(Math.floor(time * 7) % 2 ? 'ramRhinoA' : 'ramRhinoB', cx, bottom, size * 1.1);
    else if (kind === 'bugKing') draw(Math.floor(time * 5) % 2 ? 'bugKingA' : 'bugKingB', cx, bottom, size * 1.38);
    else if (kind === 'termite') draw(Math.floor(time * 8) % 2 ? 'termiteA' : 'termiteB', cx, bottom, size * 1.02);
    else if (kind === 'smokeBug') draw(Math.floor(time * 6) % 2 ? 'smokeBugA' : 'smokeBugB', cx, bottom, size * 1.04);
    else if (kind === 'balloonBug') draw(Math.floor(time * 8) % 2 ? 'balloonBugA' : 'balloonBugB', cx, bottom - 4, size * 1.02);
    else if (kind === 'bombBeetle') draw(Math.floor(time * 6) % 2 ? 'bombBeetleA' : 'bombBeetleB', cx, bottom, size * 1.06);
    else if (kind === 'dizzyDragonfly') draw(Math.floor(time * 10) % 2 ? 'dizzyDragonflyA' : 'dizzyDragonflyB', cx, bottom, size * 1.04);
    else if (kind === 'shellSnail') draw(Math.floor(time * 4) % 2 ? 'shellSnailA' : 'shellSnailB', cx, bottom, size * 1.06);
    else if (kind === 'glowWorm') draw(Math.floor(time * 6) % 2 ? 'glowWormA' : 'glowWormB', cx, bottom, size * 1.02);
    else draw('moth', cx, bottom - 6, size);
  }

  /** One fused creature from the two ingredient sprites. */
  private drawComboCreature(a: EnemyKind, b: EnemyKind, cx: number, bottom: number, size: number, frame: number, time: number) {
    const px = Math.max(24, Math.round(this.px(size * 1.35)));
    const make = (kind: EnemyKind) => {
      const c = document.createElement('canvas');
      c.width = px;
      c.height = px;
      const g = c.getContext('2d')!;
      const scale = px / (size * 1.35);
      g.setTransform(scale, 0, 0, scale, 0, 0);
      this.paintCritter(g, kind, (size * 1.35) / 2, size * 1.22, size, frame, time);
      return c;
    };
    const body = make(a);
    const extra = make(b);
    const out = document.createElement('canvas');
    out.width = px;
    out.height = px;
    const o = out.getContext('2d')!;
    o.drawImage(body, 0, 0);
    // Paint the other bug only inside this silhouette, so the combo stays one creature.
    o.globalCompositeOperation = 'source-atop';
    o.globalAlpha = 0.62;
    const inset = Math.round(px * 0.06);
    o.drawImage(extra, inset, Math.round(px * 0.02), px - inset * 2, px - inset * 2);
    o.globalAlpha = 0.72;
    o.drawImage(extra, Math.round(px * 0.2), Math.round(px * 0.1), Math.round(px * 0.58), Math.round(px * 0.58));
    o.globalCompositeOperation = 'source-over';
    o.globalAlpha = 1;
    const ctx = this.ctx;
    const dw = size * 1.35;
    ctx.drawImage(out, cx - dw / 2, bottom - size * 1.22, dw, dw);
  }

  private drawCurtain(cover: 'lego' | 'bug', sign: string) {
    const L = this.L;
    const ctx = this.ctx;
    const split = this.turnSplitX();
    const x = cover === 'lego' ? L.lawn.x - 8 : split;
    const w = cover === 'lego' ? split - L.lawn.x + 8 : L.lawn.x + L.lawn.w - split + 10;
    const y = L.lawn.y - 18;
    const h = L.lawn.h + 28;
    const rng = mulberry32(cover === 'bug' ? 2910 : 2911);
    const cloth = cover === 'bug' ? '#8a3d68' : '#345f9c';
    const fold = cover === 'bug' ? '#6e2d52' : '#27487a';
    shape(ctx, rectPts(x, y, w, h, 10), rng, { fill: cloth, lw: 3.4 });
    const folds = Math.max(4, Math.round(w / 28));
    for (let i = 1; i < folds; i++) {
      const fx = x + (w * i) / folds;
      line(
        ctx,
        [
          { x: fx, y: y + 16 },
          { x: fx + (i % 2 === 0 ? 4 : -4), y: y + h * 0.5 },
          { x: fx, y: y + h - 10 },
        ],
        mulberry32(2920 + i),
        3.2,
        fold,
        0.8,
      );
    }
    shape(ctx, rectPts(x - 4, y - 8, w + 8, 22, 8), mulberry32(2930), { fill: PAL.gold, lw: 2.6 });
    const signW = Math.min(w - 16, 250);
    const signH = 78;
    const sx = x + (w - signW) / 2;
    const sy = y + h * 0.38;
    shape(ctx, rectPts(sx, sy, signW, signH, 12), mulberry32(2931), { fill: '#fffdf7', lw: 3.2 });
    inkText(ctx, sign, sx + signW / 2, sy + signH / 2, {
      size: 18,
      fill: INK,
      outline: 'none',
      shadow: false,
      maxWidth: signW - 16,
    });
  }

  private drawPointsPill(rect: Rect | undefined, left: number, seed: number, fill: string) {
    if (!rect) return;
    this.pill(rect, seed, fill);
    inkText(this.ctx, 'POINTS', rect.x + rect.w / 2, rect.y + 16, {
      size: 12,
      fill: '#fffdf7',
      shadow: false,
      outline: 'none',
    });
    inkText(this.ctx, `${left}`, rect.x + rect.w / 2, rect.y + 36, {
      size: 20,
      fill: '#fffdf7',
      shadow: false,
      outline: 'none',
    });
  }

  private drawTurnArmy(v: ViewState) {
    const L = this.L;
    const frame = this.boil(v.time);
    const combo = comboById('smokeZoom');
    if (!combo) return;
    const spots: Array<{ row: number; col: number; draw: () => void }> = [
      {
        row: 2,
        col: 6,
        draw: () => {
          const cx = L.lawn.x + (6 + 0.5) * L.cellW;
          const bottom = this.cellBottom(2);
          this.drawComboCreature(combo.base, combo.base === combo.a ? combo.b : combo.a, cx, bottom, this.unitSize() * 0.92, frame, v.time);
        },
      },
      {
        row: 3,
        col: 7,
        draw: () => {
          const cx = L.lawn.x + (7 + 0.5) * L.cellW;
          const bottom = this.cellBottom(3);
          this.drawCritter('bugKing', cx, bottom, this.unitSize() * 1.05, frame, v.time);
        },
      },
    ];
    for (const spot of spots) spot.draw();
  }

  private drawTurnMock(v: ViewState) {
    const L = this.L;
    const ctx = this.ctx;
    const g = v.game;
    const live = g.battle;
    if (!live && (v.mockup === 'bugTurn' || v.mockup === 'fight')) this.drawTurnArmy(v);
    if (live && v.mockup === 'bugTurn') this.drawBattlePlan(v);

    const turn = v.mockup === 'legoTurn' ? 'LEGO TURN' : v.mockup === 'bugTurn' ? 'BUG TURN' : 'BATTLE!';
    this.pill(L.banner, 2940, v.mockup === 'fight' ? '#c45448' : '#3a3835');
    inkText(ctx, turn, L.banner.x + L.banner.w / 2, L.banner.y + L.banner.h / 2, {
      size: v.mockup === 'fight' ? 32 : 26,
      fill: '#fffdf7',
      shadow: false,
      outline: 'none',
    });

    this.drawPointsPill(L.legoPoints, live ? g.bricks : v.mockup === 'legoTurn' ? 60 : 60, 2941, '#2f6fbf');
    this.drawPointsPill(L.bugPoints, live ? g.bugPoints : v.mockup === 'legoTurn' ? BATTLE_BUDGET : 88, 2942, '#5a3d86');
    this.drawPauseGlyph(v);
    if (live && v.mockup === 'fight') this.drawBattleHearts(v);

    if (v.mockup === 'legoTurn') {
      this.drawMockTools(v, L.toolSlots, v.toolPage, live ? g.bricks : 60, v.selected, 2950);
      const fy = this.button(L.pageFlip, PAL.yellow, 2951, { radius: 16 });
      inkText(ctx, `${v.toolPage + 1}/4  FLIP`, L.pageFlip.x + L.pageFlip.w / 2, fy + L.pageFlip.h / 2, {
        size: 16,
        fill: INK,
        outline: 'none',
        shadow: false,
        maxWidth: L.pageFlip.w - 10,
      });
      inkText(ctx, '2-piece merges. No triples.', 360, 78, {
        size: 16,
        font: 'hand',
        fill: INK,
        outline: 'none',
        shadow: false,
      });
    }

    if (v.mockup === 'bugTurn') {
      const picks = live ? battleBugsOnPage(v.bugPage) : battleBugsOnPage(0);
      (L.bugSlots ?? []).forEach((r, i) => {
        const kind = picks[i];
        if (!kind) return;
        const boss = bossCost(kind);
        const mate = comboMate(kind);
        const y = this.button(r, boss ? '#f0c43a' : PAL.purple, 2960 + i, {
          selected: v.selectedBug === kind,
          radius: 14,
        });
        this.drawCritter(kind, r.x + r.w / 2, y + r.h - 22, boss ? 52 : 46, this.boil(v.time), v.time);
        inkText(ctx, ENEMIES[kind].label, r.x + r.w / 2, y + 15, {
          size: 14,
          fill: boss ? INK : '#fffdf7',
          outline: boss ? 'none' : INK,
          maxWidth: r.w - 12,
        });
        inkText(ctx, boss ? `BOSS ${boss}` : `${duoBugCost(kind)}`, r.x + (mate ? r.w * 0.38 : r.w / 2), y + r.h - 13, {
          size: 14,
          fill: boss ? INK : '#fffdf7',
          outline: 'none',
          shadow: false,
        });
        if (mate) {
          inkText(ctx, 'PAIR', r.x + r.w - 24, y + r.h - 13, {
            size: 12,
            fill: '#f0c43a',
            outline: INK,
            shadow: false,
          });
        }
      });
      if (L.bugPageFlip) {
        const y = this.button(L.bugPageFlip, PAL.yellow, 2972, { lift: v.hoverUi === 'bug-page' ? 3 : 0, radius: 16 });
        const page = live ? v.bugPage : 0;
        inkText(ctx, `${page + 1}/${BATTLE_PICK_PAGES}  FLIP`, L.bugPageFlip.x + L.bugPageFlip.w / 2, y + L.bugPageFlip.h / 2, {
          size: 22,
          fill: INK,
          outline: 'none',
          shadow: false,
        });
      }
      const chip = { x: 560, y: 66, w: 300, h: 38 };
      shape(ctx, rectPts(chip.x, chip.y, chip.w, chip.h, 12), mulberry32(2973), { fill: '#fff3b0', lw: 2.6 });
      inkText(ctx, 'Same square makes a COMBO', chip.x + chip.w / 2, chip.y + chip.h / 2, {
        size: 16,
        fill: INK,
        outline: 'none',
        shadow: false,
        maxWidth: chip.w - 12,
      });
      this.drawComboPreview(v);
    }

    if (v.mockup === 'fight' && v.game.phase !== 'won' && v.game.phase !== 'lost') {
      inkText(ctx, 'One round. No second plan.', L.W / 2, 78, {
        size: 18,
        font: 'hand',
        fill: INK,
        outline: 'none',
        shadow: false,
      });
    }

    if (v.mockup === 'legoTurn') this.drawCurtain('bug', 'Bug player: look away!');
    if (v.mockup === 'bugTurn') this.drawCurtain('lego', 'Lego player: look away!');

    if ((v.mockup === 'legoTurn' || v.mockup === 'bugTurn') && L.doneBtn) {
      const y = this.button(L.doneBtn, GREEN_BTN, 2970, { radius: 18 });
      inkText(ctx, 'DONE', L.doneBtn.x + L.doneBtn.w / 2, y + L.doneBtn.h / 2, {
        size: 34,
        fill: '#fffdf7',
      });
    }
  }

  private drawComboSheet(v: ViewState) {
    const ctx = this.ctx;
    const L = this.L;
    const frame = this.boil(v.time);
    inkText(ctx, 'BUG COMBOS', L.W / 2, 36, { size: 34, fill: INK, outline: 'none', shadow: false });
    inkText(ctx, 'Two bugs on one square. Each combo has a counter Lego.', L.W / 2, 68, {
      size: 18,
      font: 'hand',
      fill: INK,
      outline: 'none',
      shadow: false,
    });
    BUG_COMBOS.forEach((combo, i) => {
      const col = i % 4;
      const row = Math.floor(i / 4);
      const x = 28 + col * 312;
      const y = 92 + row * 204;
      shape(ctx, rectPts(x, y, 296, 192, 14), mulberry32(3000 + i), { fill: '#fffdf7', lw: 3.2 });
      this.drawComboCreature(combo.base, combo.base === combo.a ? combo.b : combo.a, x + 78, y + 128, 92, frame, v.time);
      inkText(ctx, combo.name, x + 188, y + 36, {
        size: 18,
        fill: INK,
        outline: 'none',
        shadow: false,
        maxWidth: 190,
      });
      inkText(ctx, `${bugLabel(combo.a)} +`, x + 188, y + 64, {
        size: 14,
        font: 'hand',
        fill: INK,
        outline: 'none',
        shadow: false,
        maxWidth: 190,
      });
      inkText(ctx, bugLabel(combo.b), x + 188, y + 84, {
        size: 14,
        font: 'hand',
        fill: INK,
        outline: 'none',
        shadow: false,
        maxWidth: 190,
      });
      inkText(ctx, `Cost ${combo.cost}`, x + 188, y + 112, {
        size: 16,
        fill: INK,
        outline: 'none',
        shadow: false,
        maxWidth: 190,
      });
      inkText(ctx, combo.counter, x + 188, y + 140, {
        size: 14,
        font: 'hand',
        fill: INK,
        outline: 'none',
        shadow: false,
        maxWidth: 190,
      });
    });
  }

  private drawChooser(v: ViewState) {
    const ctx = this.ctx;
    const L = this.L;
    const C = chooserLayout(L);
    this.drawBanner(ctx, C.banner, mulberry32(41));
    inkText(ctx, 'Two players. Team Up, or a curtain Bug Battle.', C.subtitle.x, C.subtitle.y, {
      size: L.portrait ? 24 : 26,
      font: 'hand',
      fill: INK,
      outline: 'none',
      maxWidth: L.W - 48,
    });
    const frame = this.boil(v.time);
    const ty = this.button(C.team, GREEN_BTN, 2601, { lift: v.hoverUi === 'team-up' ? 4 : 0, radius: 22 });
    inkText(ctx, 'Team Up', C.team.x + C.team.w / 2, ty + C.team.h * 0.36, {
      size: L.portrait ? 36 : 40,
      fill: '#fffdf7',
    });
    inkText(ctx, 'Both guard the fort. Easy, Medium, Boss.', C.team.x + C.team.w / 2, ty + C.team.h * 0.66, {
      size: L.portrait ? 18 : 20,
      font: 'hand',
      fill: INK,
      outline: 'none',
      maxWidth: C.team.w - 36,
    });
    this.drawSprite('shooter', C.team.x + 58, ty + C.team.h - 16, L.portrait ? 64 : 78, frame);
    this.drawSprite('wall0', C.team.x + C.team.w - 58, ty + C.team.h - 14, L.portrait ? 58 : 70, frame);
    const by = this.button(C.battle, PAL.orange, 2602, { lift: v.hoverUi === 'bug-battle' ? 4 : 0, radius: 22 });
    inkText(ctx, 'Bug Battle', C.battle.x + C.battle.w / 2, by + C.battle.h * 0.36, {
      size: L.portrait ? 36 : 40,
      fill: '#fffdf7',
    });
    inkText(ctx, 'Curtain turns. Same points. One battle.', C.battle.x + C.battle.w / 2, by + C.battle.h * 0.66, {
      size: L.portrait ? 18 : 20,
      font: 'hand',
      fill: INK,
      outline: 'none',
      maxWidth: C.battle.w - 36,
    });
    this.drawSprite('shooter', C.battle.x + 58, by + C.battle.h - 16, L.portrait ? 64 : 78, frame);
    this.drawCritter('blob', C.battle.x + C.battle.w - 58, by + C.battle.h - 14, L.portrait ? 58 : 72, frame, v.time);
    const ky = this.button(C.back, PAL.yellow, 2603, { lift: v.hoverUi === 'chooser-back' ? 4 : 0, radius: 18 });
    inkText(ctx, 'Back', C.back.x + C.back.w / 2, ky + C.back.h / 2, { size: 30, fill: INK, outline: 'none' });
  }

  private drawTeamLanes() {
    const L = this.L;
    const ctx = this.ctx;
    const split = L.lawn.y + 3 * L.cellH;
    ctx.save();
    ctx.globalAlpha = 0.34;
    ctx.fillStyle = PAL.blue;
    ctx.fillRect(L.lawn.x, L.lawn.y, L.lawn.w, 3 * L.cellH);
    ctx.fillStyle = PAL.purple;
    ctx.fillRect(L.lawn.x, split, L.lawn.w, 2 * L.cellH);
    ctx.restore();
    line(
      ctx,
      [
        { x: L.lawn.x + 4, y: split },
        { x: L.lawn.x + L.lawn.w - 4, y: split },
      ],
      mulberry32(2610),
      6,
      INK,
      1.2,
    );
  }

  private drawSideWash(zone: Rect | undefined, fill: string, seed: number) {
    if (!zone) return;
    const ctx = this.ctx;
    ctx.save();
    ctx.globalAlpha = 0.42;
    shape(ctx, rectPts(zone.x + 4, zone.y + 4, zone.w - 8, zone.h - 8, 18), mulberry32(seed), {
      fill,
      stroke: 'none',
    });
    ctx.restore();
  }

  private drawBrickPill(r: Rect, amount: number, seed: number) {
    this.pill(r, seed);
    const is = r.h * 0.78;
    this.ctx.drawImage(sprite('brickIcon', this.px(is), 0), r.x + 8, r.y + (r.h - is) / 2, is, is);
    inkText(this.ctx, String(amount), r.x + is + 8 + (r.w - is - 16) / 2, r.y + r.h / 2, {
      size: r.h * 0.52,
      fill: '#fffdf7',
      shadow: false,
      lw: 0,
      outline: 'none',
    });
  }

  private drawPauseGlyph(v: ViewState) {
    const pb = this.L.pauseBtn;
    const lift = v.hoverUi === 'pause' ? -2 : 0;
    this.pill({ ...pb, y: pb.y + lift }, 104);
    const ctx = this.ctx;
    const cx = pb.x + pb.w / 2;
    const cy = pb.y + pb.h / 2 + lift;
    const bh = pb.h * 0.42;
    for (const dx of [-bh * 0.28, bh * 0.28]) {
      shape(ctx, rectPts(cx + dx - bh * 0.12, cy - bh / 2, bh * 0.24, bh, 3), mulberry32(6), {
        fill: '#fffdf7',
        stroke: '#fffdf7',
        lw: 2,
        sketch: false,
      });
    }
  }

  private toolFill(kind: TowerKind): string {
    const fills: Partial<Record<TowerKind, string>> = {
      wall: PAL.red,
      shooter: PAL.blue,
      lobber: PAL.orange,
      smacker: PAL.red,
      ice: PAL.ice,
      spikebrick: PAL.steel,
      trap: PAL.yellow,
      gatherer: PAL.gold,
      blaster: PAL.crimson,
      spring: PAL.spring,
      tingling: PAL.zap,
      corroding: PAL.acid,
      bricktrick: PAL.trick,
      boomerang: PAL.boom,
      magnet: PAL.magnet,
    };
    return fills[kind] ?? PAL.blue;
  }

  private drawMockTools(
    v: ViewState,
    slots: Rect[],
    page: 0 | 1 | 2 | 3,
    bricks: number,
    selected: TowerKind | null,
    seed0: number,
  ) {
    const frame = this.boil(v.time);
    toolsOnPage(page).forEach((kind, i) => {
      const r = slots[i];
      if (!r) return;
      const stats = TOWERS[kind];
      const affordable = bricks >= stats.cost;
      const lift = selected === kind ? 6 : 0;
      const y = this.button(r, affordable ? this.toolFill(kind) : '#9aa3ad', seed0 + i, {
        lift,
        selected: selected === kind,
        radius: 16,
      });
      inkText(this.ctx, stats.label, r.x + r.w / 2, y + 15, {
        size: 13,
        fill: '#fffdf7',
        maxWidth: r.w - 10,
      });
      this.drawTowerSprite(kind, r.x + r.w / 2 - 8, y + r.h - 8, Math.min(44, r.h - 36), frame, 1);
      inkText(this.ctx, String(stats.cost), r.x + r.w - 18, y + r.h - 16, {
        size: 15,
        fill: affordable ? '#fffdf7' : '#ffd0cc',
        outline: 'none',
        shadow: false,
      });
    });
  }

  private drawBattleMockHud(v: ViewState) {
    const L = this.L;
    const g = v.game;
    this.drawSideWash(L.p1Zone, PAL.blue, 2701);
    this.drawSideWash(L.p2Zone, PAL.purple, 2702);
    if (L.p1Tag) {
      this.pill(L.p1Tag, 2703, '#2f6fbf');
      inkText(this.ctx, 'P1', L.p1Tag.x + L.p1Tag.w / 2, L.p1Tag.y + L.p1Tag.h * 0.36, {
        size: 20,
        fill: '#fffdf7',
        shadow: false,
        outline: 'none',
      });
      inkText(this.ctx, 'LEGOS', L.p1Tag.x + L.p1Tag.w / 2, L.p1Tag.y + L.p1Tag.h * 0.72, {
        size: 14,
        fill: '#d6e6ff',
        shadow: false,
        outline: 'none',
      });
    }
    if (L.p1Bricks) this.drawBrickPill(L.p1Bricks, g.bricks, 2704);
    this.drawPauseGlyph(v);
    this.drawMockTools(v, L.toolSlots, v.toolPage, g.bricks, v.selected, 2710);
    const fy = this.button(L.pageFlip, PAL.yellow, 2720, { lift: v.hoverUi === 'page' ? 3 : 0, radius: 16 });
    inkText(this.ctx, `${v.toolPage + 1}/4  FLIP`, L.pageFlip.x + L.pageFlip.w / 2, fy + L.pageFlip.h / 2, {
      size: 16,
      fill: INK,
      outline: 'none',
      shadow: false,
      maxWidth: L.pageFlip.w - 10,
    });

    const slime = L.slimeBar;
    if (slime) {
      this.pill(slime, 2730, '#5a3d86');
      inkText(this.ctx, 'P2', slime.x + slime.w / 2, slime.y + 18, {
        size: 20,
        fill: '#fffdf7',
        shadow: false,
        outline: 'none',
      });
      inkText(this.ctx, 'BUGS', slime.x + slime.w / 2, slime.y + 38, {
        size: 13,
        fill: '#eadcff',
        shadow: false,
        outline: 'none',
      });
      const ratio = Math.max(0, Math.min(1, g.slime / DUO_SLIME_MAX));
      this.ctx.save();
      this.ctx.beginPath();
      this.ctx.roundRect(slime.x + 12, slime.y + 50, (slime.w - 24) * ratio, 16, 8);
      this.ctx.fillStyle = '#8fd15a';
      this.ctx.fill();
      this.ctx.restore();
      inkText(this.ctx, `${Math.floor(g.slime)}`, slime.x + slime.w / 2, slime.y + 74, {
        size: 16,
        fill: '#fffdf7',
        shadow: false,
        outline: 'none',
      });
    }

    const bugs = duoBugsOnPage(v.bugPage);
    (L.bugSlots ?? []).forEach((r, i) => {
      const kind = bugs[i];
      if (!kind) return;
      const cost = duoBugCost(kind);
      const selected = v.selectedBug === kind;
      const affordable = g.slime >= cost;
      const y = this.button(r, selected ? '#f0c43a' : affordable ? PAL.purple : '#9aa3ad', 2740 + i, {
        lift: selected ? 6 : 0,
        selected,
        radius: 16,
      });
      this.drawCritter(kind, r.x + r.w / 2, y + r.h - 26, Math.min(70, r.h - 50), this.boil(v.time), v.time);
      inkText(this.ctx, ENEMIES[kind].label, r.x + r.w / 2, y + 18, {
        size: 18,
        fill: selected ? INK : '#fffdf7',
        outline: selected ? 'none' : INK,
        maxWidth: r.w - 16,
      });
      inkText(this.ctx, selected ? `PICKED  ${cost}` : `${cost} slime`, r.x + r.w / 2, y + r.h - 16, {
        size: 16,
        fill: selected ? INK : affordable ? '#fffdf7' : '#ffd0cc',
        outline: 'none',
        shadow: false,
      });
    });
    const bugFlip = L.bugPageFlip;
    if (bugFlip) {
      const y = this.button(bugFlip, PAL.yellow, 2750, { lift: v.hoverUi === 'bug-page' ? 3 : 0, radius: 16 });
      inkText(this.ctx, `BUGS ${v.bugPage + 1}/${DUO_BUG_PAGES}`, bugFlip.x + bugFlip.w / 2, y + bugFlip.h / 2, {
        size: 18,
        fill: INK,
        outline: 'none',
        shadow: false,
      });
    }
    (L.rowBtns ?? []).forEach((r, i) => {
      const y = this.button(r, v.selectedBug ? PAL.purple : '#cbb8f0', 2760 + i, { radius: 14 });
      const cy = y + r.h / 2;
      const rng = mulberry32(2770 + i);
      const head = r.x + 16;
      const tail = r.x + r.w - 14;
      line(
        this.ctx,
        [
          { x: tail, y: cy },
          { x: head + 10, y: cy },
        ],
        rng,
        5,
        INK,
        0.8,
      );
      shape(
        this.ctx,
        [
          { x: head, y: cy },
          { x: head + 16, y: cy - 10 },
          { x: head + 14, y: cy },
          { x: head + 16, y: cy + 10 },
        ],
        rng,
        { fill: '#fffdf7', lw: 2.4, sketch: false, step: 6 },
      );
    });
  }

  private drawTeamMockHud(v: ViewState) {
    const L = this.L;
    const g = v.game;
    const frame = this.boil(v.time);
    this.drawSideWash(L.p1Zone, PAL.blue, 2801);
    this.drawSideWash(L.p2Zone, PAL.purple, 2802);
    if (L.p1Bricks) this.drawBrickPill(L.p1Bricks, g.team ? g.bricks : v.p1Bricks, 2803);
    if (L.p2Bricks) this.drawBrickPill(L.p2Bricks, g.team ? g.p2Bricks : v.p2Bricks, 2804);
    this.pill(L.livesPill, 101);
    const hs = Math.min(L.livesPill.h * 0.62, (L.livesPill.w - 20) / 3);
    for (let i = 0; i < 3; i++) {
      const name: SpriteName = i < g.lives ? 'heart' : 'heartEmpty';
      const img = sprite(name, this.px(hs), frame);
      const x = L.livesPill.x + L.livesPill.w / 2 + (i - 1) * hs * 1.1 - hs / 2;
      this.ctx.drawImage(img, x, L.livesPill.y + (L.livesPill.h - hs) / 2, hs, hs);
    }
    if (L.teamLevel) {
      this.pill(L.teamLevel, 2805, '#3d5a32');
      inkText(this.ctx, v.teamLevel, L.teamLevel.x + L.teamLevel.w / 2, L.teamLevel.y + L.teamLevel.h / 2, {
        size: 22,
        fill: '#fffdf7',
        shadow: false,
        outline: 'none',
      });
    }
    this.drawPauseGlyph(v);
    if (L.p1Tag) {
      this.pill(L.p1Tag, 2806, '#2f6fbf');
      inkText(this.ctx, 'P1 TOP ROWS', L.p1Tag.x + L.p1Tag.w / 2, L.p1Tag.y + L.p1Tag.h / 2, {
        size: 13,
        fill: '#fffdf7',
        shadow: false,
        outline: 'none',
        maxWidth: L.p1Tag.w - 8,
      });
    }
    if (L.p2Tag) {
      this.pill(L.p2Tag, 2807, '#5a3d86');
      inkText(this.ctx, 'P2 BOTTOM ROWS', L.p2Tag.x + L.p2Tag.w / 2, L.p2Tag.y + L.p2Tag.h / 2, {
        size: 12,
        fill: '#fffdf7',
        shadow: false,
        outline: 'none',
        maxWidth: L.p2Tag.w - 8,
      });
    }
    this.drawMockTools(v, L.toolSlots, v.toolPage, g.team ? g.bricks : v.p1Bricks, v.selected, 2810);
    this.drawMockTools(v, L.toolSlots2, v.toolPageP2, g.team ? g.p2Bricks : v.p2Bricks, v.selectedP2, 2820);
    const fy = this.button(L.pageFlip, PAL.yellow, 2830, { radius: 16 });
    inkText(this.ctx, `${v.toolPage + 1}/4 FLIP`, L.pageFlip.x + L.pageFlip.w / 2, fy + L.pageFlip.h / 2, {
      size: 15,
      fill: INK,
      outline: 'none',
      shadow: false,
      maxWidth: L.pageFlip.w - 8,
    });
    if (L.pageFlipP2) {
      const y2 = this.button(L.pageFlipP2, PAL.yellow, 2831, { radius: 16 });
      inkText(this.ctx, `${v.toolPageP2 + 1}/4 FLIP`, L.pageFlipP2.x + L.pageFlipP2.w / 2, y2 + L.pageFlipP2.h / 2, {
        size: 15,
        fill: INK,
        outline: 'none',
        shadow: false,
        maxWidth: L.pageFlipP2.w - 8,
      });
    }
    if (L.giftP1) {
      const gy = this.button(L.giftP1, PAL.blue, 2840, { radius: 16 });
      inkText(this.ctx, 'Gift 20 bricks', L.giftP1.x + L.giftP1.w / 2, gy + L.giftP1.h / 2, {
        size: 14,
        fill: '#fffdf7',
        maxWidth: L.giftP1.w - 10,
      });
    }
    if (L.giftP2) {
      const gy = this.button(L.giftP2, PAL.purple, 2841, { radius: 16 });
      inkText(this.ctx, 'Gift 20 bricks', L.giftP2.x + L.giftP2.w / 2, gy + L.giftP2.h / 2, {
        size: 14,
        fill: '#fffdf7',
        maxWidth: L.giftP2.w - 10,
      });
    }
    if (v.mockup !== 'trophy' && (g.phase === 'ready' || g.phase === 'intermission' || !g.team)) {
      const start = L.startTeam ?? L.startBtn;
      const sy = this.button(start, GREEN_BTN, 2850, { radius: 18 });
      inkText(this.ctx, g.phase === 'intermission' ? 'Next Wave' : 'Start Wave', start.x + start.w / 2, sy + start.h / 2, {
        size: 26,
        fill: '#fffdf7',
      });
    }
  }

  private drawComboPreview(v: ViewState) {
    const L = this.L;
    const bubble = v.comboPreview ?? (v.comboPop ? { row: v.comboPop.row, col: v.comboPop.col, name: v.comboPop.name } : null);
    if (!bubble) return;
    const cx = L.lawn.x + (bubble.col + 0.5) * L.cellW;
    const cy = L.lawn.y + bubble.row * L.cellH + 8;
    const label = v.comboPop && !v.comboPreview ? `COMBO! ${bubble.name}` : `COMBO! ${bubble.name}`;
    const w = Math.min(220, Math.max(150, label.length * 9));
    const x = Math.max(L.lawn.x + 4, Math.min(cx - w / 2, L.lawn.x + L.lawn.w - w - 4));
    const y = Math.max(L.lawn.y + 4, cy - 36);
    shape(this.ctx, rectPts(x, y, w, 34, 12), mulberry32(2980), { fill: '#fff3b0', lw: 2.8 });
    inkText(this.ctx, label, x + w / 2, y + 17, {
      size: 16,
      fill: INK,
      outline: 'none',
      shadow: false,
      maxWidth: w - 12,
    });
  }

  private drawTeamPick(v: ViewState) {
    const ctx = this.ctx;
    const L = this.L;
    const P = teamPickLayout(L);
    this.drawBanner(ctx, P.banner, mulberry32(41));
    inkText(ctx, 'Pick a Team Up level.', P.subtitle.x, P.subtitle.y, {
      size: 26,
      font: 'hand',
      fill: INK,
      outline: 'none',
    });
    const levels: Array<{ id: string; label: string; blurb: string; color: string; rect: Rect }> = [
      { id: 'team-easy', label: 'EASY', blurb: 'A gentle first fort.', color: GREEN_BTN, rect: P.easy },
      { id: 'team-medium', label: 'MEDIUM', blurb: 'More bugs. Stay sharp.', color: PAL.yellow, rect: P.medium },
      { id: 'team-boss', label: 'BOSS', blurb: 'Both players must build.', color: '#ef8f62', rect: P.boss },
    ];
    for (const level of levels) {
      const y = this.button(level.rect, level.color, 2610, { lift: v.hoverUi === level.id ? 4 : 0, radius: 22 });
      inkText(ctx, level.label, level.rect.x + level.rect.w / 2, y + level.rect.h * 0.42, {
        size: 40,
        fill: '#fffdf7',
      });
      inkText(ctx, level.blurb, level.rect.x + level.rect.w / 2, y + level.rect.h * 0.7, {
        size: 18,
        font: 'hand',
        fill: INK,
        outline: 'none',
        maxWidth: level.rect.w - 24,
      });
    }
    const ky = this.button(P.back, PAL.yellow, 2614, { lift: v.hoverUi === 'team-pick-back' ? 4 : 0, radius: 18 });
    inkText(ctx, 'Back', P.back.x + P.back.w / 2, ky + P.back.h / 2, { size: 30, fill: INK, outline: 'none' });
  }

  private drawBattlePlan(v: ViewState) {
    const L = this.L;
    const size = this.unitSize();
    for (const spot of v.game.plan) {
      const cx = L.lawn.x + (spot.col + 0.5) * L.cellW;
      const bottom = this.cellBottom(spot.row);
      if (spot.combo) {
        const combo = comboById(spot.combo)!;
        const partner = combo.base === combo.a ? combo.b : combo.a;
        this.drawComboCreature(combo.base, partner, cx, bottom, size * 0.92, this.boil(v.time), v.time);
      } else {
        this.drawCritter(spot.kind, cx, bottom, size, this.boil(v.time), v.time);
      }
    }
  }

  private drawBattleHearts(v: ViewState) {
    const frame = this.boil(v.time);
    const hs = 28;
    for (let i = 0; i < 3; i++) {
      const name: SpriteName = i < v.game.lives ? 'heart' : 'heartEmpty';
      const img = sprite(name, this.px(hs), frame);
      this.ctx.drawImage(img, 150 + i * 32, 78, hs, hs);
    }
  }

  private drawTeamTrophy(v: ViewState) {
    const ctx = this.ctx;
    const L = this.L;
    const T = teamTrophyLayout(L);
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = 'rgba(42,38,34,0.55)';
    ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    ctx.restore();
    const rng = mulberry32(2501);
    shape(ctx, rectPts(T.panel.x + 6, T.panel.y + 8, T.panel.w, T.panel.h, 24), rng, { fill: 'rgba(42,38,34,0.3)', stroke: 'none' });
    shape(ctx, rectPts(T.panel.x, T.panel.y, T.panel.w, T.panel.h, 24), rng, { fill: '#fff6d8', lw: 4.6 });
    const trophyBottom = T.trophy.y + T.trophy.h;
    drawTrophy(ctx, T.trophy.x + T.trophy.w / 2, trophyBottom, Math.min(T.trophy.w, T.trophy.h), mulberry32(2502), v.time);
    const plateW = 240;
    const plateH = 42;
    const plateX = L.W / 2 - plateW / 2;
    const plateY = trophyBottom + 6;
    shape(ctx, rectPts(plateX, plateY, plateW, plateH, 10), mulberry32(2505), {
      fill: '#2f8f4a',
      lw: 3.4,
    });
    const battle = v.game.battle;
    const won = v.game.phase === 'won';
    const title = battle ? (won ? 'LEGOS WIN!' : 'BUGS WIN!') : won ? 'TEAM WIN!' : 'BUGS GOT IN!';
    const line2 = battle ? (won ? 'The castle is safe!' : 'The bugs broke through the castle!') : won ? 'The fort is safe!' : 'Try the rows again!';
    inkText(ctx, title, L.W / 2, plateY + plateH / 2, {
      size: 26,
      fill: '#fffdf7',
    });
    inkText(ctx, line2, L.W / 2, T.panel.y + T.panel.h * 0.62, {
      size: battle && !won ? 28 : L.portrait ? 32 : 42,
      fill: won ? '#2f8f4a' : '#a33b32',
      maxWidth: T.panel.w - 48,
    });
    const ay = this.button(T.again, PAL.blue, 2503, { lift: v.hoverUi === 'duo-again' ? 4 : 0, radius: 18 });
    inkText(ctx, 'Play Again', T.again.x + T.again.w / 2, ay + T.again.h / 2, { size: 30, fill: '#fffdf7' });
    const hy = this.button(T.home, PAL.yellow, 2504, { lift: v.hoverUi === 'duo-home' ? 4 : 0, radius: 18 });
    inkText(ctx, 'Home', T.home.x + T.home.w / 2, hy + T.home.h / 2, { size: 30, fill: INK, outline: 'none' });
  }
}

// ---------- static drawing helpers ----------

function drawPaper(ctx: CanvasRenderingContext2D, w: number, h: number, dpr: number, rng: Rng) {
  ctx.fillStyle = PAPER;
  ctx.fillRect(0, 0, w, h);
  const n = Math.floor((w * h) / (900 * dpr * dpr));
  ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) {
    const x = rng() * w;
    const y = rng() * h;
    const len = (8 + rng() * 30) * dpr;
    const a = -0.9 + (rng() - 0.5) * 0.5;
    ctx.strokeStyle = `rgba(110,98,82,${0.04 + rng() * 0.06})`;
    ctx.lineWidth = (0.6 + rng() * 0.8) * dpr;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.cos(a) * len, y + Math.sin(a) * len);
    ctx.stroke();
  }
  const g = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.35, w / 2, h / 2, Math.max(w, h) * 0.75);
  g.addColorStop(0, 'rgba(0,0,0,0)');
  g.addColorStop(1, 'rgba(90,70,40,0.12)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
}

function fieldColors(theme: Theme) {
  if (theme === 'quarry') {
    return {
      tileA: '#e7b48a',
      tileB: '#d39a6e',
      edge: '#a56a42',
      gridInk: '#8a5434',
      dirt: '#c4a27a',
      body: PAL.slate,
      cap: PAL.slateDark,
      merlon: PAL.slateHi,
      flag: PAL.orange,
      wood: '#8d6a45',
      plank: '#b08960',
      riftEdge: '#ffe1b0',
      riftDeep: '#6a2414',
      riftHatch: '#2a0c08',
      streakA: 'rgba(255,170,70,0.85)',
      streakB: 'rgba(255,120,40,0.55)',
      pebble: '#5c4034',
      arrow: '#f08a3c',
      mode: 'clay' as const,
    };
  }
  if (theme === 'fog') {
    return {
      tileA: '#d5e2d6',
      tileB: '#c5d4cc',
      edge: '#93b0b8',
      gridInk: '#6a868e',
      dirt: '#c9c3b4',
      body: '#b7c9d6',
      cap: '#8eacba',
      merlon: '#e4eef4',
      flag: '#f7fbfd',
      wood: '#8d7a66',
      plank: '#cbb89a',
      riftEdge: '#f7fbff',
      riftDeep: '#6d8fa6',
      riftHatch: '#243848',
      streakA: 'rgba(255,255,255,0.75)',
      streakB: 'rgba(190,214,228,0.65)',
      pebble: '#8aa0ae',
      arrow: '#e7f1f6',
      mode: 'mist' as const,
    };
  }
  if (theme === 'night') {
    return {
      tileA: '#44598e',
      tileB: '#3a4e80',
      edge: '#1e2948',
      gridInk: '#d5def5',
      dirt: '#3a4258',
      body: '#2c3b6e',
      cap: '#1b2748',
      merlon: '#8ea0d4',
      flag: '#f8d55a',
      wood: '#5c4a38',
      plank: '#8a7054',
      riftEdge: '#d5def5',
      riftDeep: '#120c28',
      riftHatch: '#070414',
      streakA: 'rgba(180,160,255,0.7)',
      streakB: 'rgba(80,60,140,0.55)',
      pebble: '#6a6490',
      arrow: '#c9b6ff',
      mode: 'night' as const,
    };
  }
  if (theme === 'garden') {
    return {
      tileA: '#b7e07a',
      tileB: '#9fd46c',
      edge: '#6bab48',
      gridInk: '#4f8a32',
      dirt: '#d4b07a',
      body: '#f4c2d4',
      cap: '#e592c0',
      merlon: '#fff3f8',
      flag: '#f8d55a',
      wood: '#c49a5c',
      plank: '#e4c898',
      riftEdge: '#fff6c2',
      riftDeep: '#7a4a28',
      riftHatch: '#3a2414',
      streakA: 'rgba(255,210,90,0.85)',
      streakB: 'rgba(180,220,90,0.55)',
      pebble: '#e8a0b8',
      arrow: '#f2c43a',
      mode: 'garden' as const,
    };
  }
  if (theme === 'finale') {
    return {
      tileA: '#f0d27a',
      tileB: '#e4c05a',
      edge: '#c49a32',
      gridInk: '#8a6a18',
      dirt: '#d4b07a',
      body: '#f4c2d4',
      cap: '#e8b423',
      merlon: '#fff6c2',
      flag: '#ec6f5f',
      wood: '#c49a5c',
      plank: '#e4c898',
      riftEdge: '#fff6c2',
      riftDeep: '#7a4a28',
      riftHatch: '#3a2414',
      streakA: 'rgba(255,210,90,0.85)',
      streakB: 'rgba(232,180,35,0.55)',
      pebble: '#e8a0b8',
      arrow: '#e8b423',
      mode: 'garden' as const,
    };
  }
  if (theme === 'lava') {
    return {
      tileA: '#6a4030',
      tileB: '#5a3428',
      edge: '#3a2218',
      gridInk: '#f0a060',
      dirt: '#4a3024',
      body: '#4a3a34',
      cap: '#2e2420',
      merlon: '#c47a48',
      flag: '#ffb15a',
      wood: '#6a4030',
      plank: '#8a5840',
      riftEdge: '#ffd7a8',
      riftDeep: '#6a1808',
      riftHatch: '#2a0804',
      streakA: 'rgba(255,160,50,0.9)',
      streakB: 'rgba(255,90,30,0.6)',
      pebble: '#3a2a24',
      arrow: '#ff9a3c',
      mode: 'lava' as const,
    };
  }
  if (theme === 'sky') {
    return {
      tileA: '#d7f0fc',
      tileB: '#c5e6f8',
      edge: '#7eb6dc',
      gridInk: '#6aa4cc',
      dirt: '#e7d7b8',
      body: '#f7fbff',
      cap: '#b9d4ea',
      merlon: '#fffdf7',
      flag: '#f7c6de',
      wood: '#c4a574',
      plank: '#e4c898',
      riftEdge: '#fffdf7',
      riftDeep: '#7ec8f0',
      riftHatch: '#2a6ea0',
      streakA: 'rgba(255,255,255,0.9)',
      streakB: 'rgba(255,210,230,0.55)',
      pebble: '#f4d7e6',
      arrow: '#f7c6de',
      mode: 'cloud' as const,
    };
  }
  return {
    tileA: LAWN_A,
    tileB: LAWN_B,
    edge: '#79b84d',
    gridInk: '#4f8a32',
    dirt: '#dcc08f',
    body: PAL.red,
    cap: '#bdb9b1',
    merlon: '#c9c5bd',
    flag: '#5d91e2',
    wood: '#c49a5c',
    plank: '#d4ad70',
    riftEdge: '#fffdf7',
    riftDeep: '#3e2a69',
    riftHatch: '#120b22',
    streakA: 'rgba(122,88,196,0.8)',
    streakB: 'rgba(160,126,228,0.55)',
    pebble: '#8f8b98',
    arrow: '#9a6ee6',
    mode: 'grass' as const,
  };
}

function rock(ctx: CanvasRenderingContext2D, rng: Rng, x: number, y: number, r: number) {
  const pts = ellipsePts(x, y, r, r * 0.72, 12, rng, 0.3);
  shape(ctx, pts, rng, { fill: rng() > 0.5 ? '#bdb9b1' : '#aaa69e', lw: 2.4, sketch: false, amp: 1 });
  hatch(ctx, ellipsePts(x + r * 0.2, y + r * 0.3, r * 0.8, r * 0.4, 10), rng, INK, 3.5, 1, 0.3);
}

function drawLawn(ctx: CanvasRenderingContext2D, L: Layout, rng: Rng, theme: Theme) {
  const look = fieldColors(theme);
  const quarry = look.mode === 'clay';
  const lava = look.mode === 'lava';
  const { x, y, w, h } = L.lawn;
  const { tileA, tileB, edge, gridInk } = look;
  shape(ctx, rectPts(x - 8, y - 8, w + 16, h + 16, 12), rng, { fill: edge, lw: 3, amp: 3 });
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const cx = x + c * L.cellW;
      const cy = y + r * L.cellH;
      ctx.fillStyle = (r + c) % 2 === 0 ? tileA : tileB;
      ctx.fillRect(cx, cy, L.cellW, L.cellH);
      ctx.lineCap = 'round';
      if (look.mode === 'mist' || look.mode === 'night' || look.mode === 'cloud') {
        const n = Math.floor((L.cellW * L.cellH) / 520);
        for (let i = 0; i < n; i++) {
          const bx = cx + 6 + rng() * (L.cellW - 12);
          const by = cy + 6 + rng() * (L.cellH - 12);
          ctx.fillStyle =
            look.mode === 'night' ? 'rgba(255,244,200,0.55)' : look.mode === 'cloud' ? 'rgba(255,255,255,0.7)' : 'rgba(255,255,255,0.55)';
          ctx.beginPath();
          ctx.arc(bx, by, look.mode === 'night' ? 1.1 : 1.4 + rng() * 1.8, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (look.mode === 'garden') {
        const blades = Math.floor((L.cellW * L.cellH) / 190);
        for (let i = 0; i < blades; i++) {
          const bx = cx + 4 + rng() * (L.cellW - 8);
          const by = cy + 6 + rng() * (L.cellH - 8);
          ctx.strokeStyle = rng() > 0.4 ? 'rgba(78,138,48,0.5)' : 'rgba(220,246,170,0.65)';
          ctx.lineWidth = 1.3;
          ctx.beginPath();
          ctx.moveTo(bx, by);
          ctx.lineTo(bx + (rng() - 0.5) * 3, by - 3 - rng() * 5);
          ctx.stroke();
        }
        if (rng() > 0.72) {
          const fx = cx + 10 + rng() * (L.cellW - 20);
          const fy = cy + 10 + rng() * (L.cellH - 20);
          shape(ctx, ellipsePts(fx, fy, 3.4, 3.4, 8), rng, {
            fill: rng() > 0.5 ? '#f4a4c4' : '#f8d55a',
            lw: 1.2,
            sketch: false,
            amp: 0.3,
          });
        }
      } else if (lava) {
        const specks = Math.floor((L.cellW * L.cellH) / 380);
        for (let i = 0; i < specks; i++) {
          const bx = cx + 6 + rng() * (L.cellW - 12);
          const by = cy + 6 + rng() * (L.cellH - 12);
          ctx.fillStyle = rng() > 0.5 ? 'rgba(255,140,40,0.45)' : 'rgba(40,24,18,0.5)';
          ctx.beginPath();
          ctx.arc(bx, by, 1.1 + rng() * 1.8, 0, Math.PI * 2);
          ctx.fill();
        }
        if (rng() > 0.7) {
          const px = cx + 8 + rng() * (L.cellW - 16);
          const py = cy + 8 + rng() * (L.cellH - 16);
          line(
            ctx,
            [
              { x: px, y: py },
              { x: px + 10 + rng() * 16, y: py + (rng() - 0.5) * 10 },
            ],
            rng,
            2.2,
            'rgba(255,170,60,0.9)',
            0.6,
          );
        }
      } else if (quarry) {
        const specks = Math.floor((L.cellW * L.cellH) / 420);
        for (let i = 0; i < specks; i++) {
          const bx = cx + 6 + rng() * (L.cellW - 12);
          const by = cy + 6 + rng() * (L.cellH - 12);
          ctx.fillStyle = rng() > 0.5 ? 'rgba(120,72,40,0.45)' : 'rgba(255,236,210,0.55)';
          ctx.beginPath();
          ctx.arc(bx, by, 1.1 + rng() * 1.6, 0, Math.PI * 2);
          ctx.fill();
        }
        if (rng() > 0.82) {
          const px = cx + 8 + rng() * (L.cellW - 16);
          const py = cy + 8 + rng() * (L.cellH - 16);
          line(
            ctx,
            [
              { x: px, y: py },
              { x: px + 10 + rng() * 14, y: py + (rng() - 0.5) * 8 },
            ],
            rng,
            2,
            'rgba(255,170,60,0.9)',
            0.6,
          );
        }
      } else {
        const blades = Math.floor((L.cellW * L.cellH) / 170);
        for (let i = 0; i < blades; i++) {
          const bx = cx + 4 + rng() * (L.cellW - 8);
          const by = cy + 6 + rng() * (L.cellH - 8);
          const dark = rng() > 0.4;
          ctx.strokeStyle = dark ? 'rgba(78,138,48,0.55)' : 'rgba(200,236,160,0.6)';
          ctx.lineWidth = dark ? 1.4 : 1.2;
          ctx.beginPath();
          ctx.moveTo(bx, by);
          ctx.lineTo(bx + (rng() - 0.5) * 3, by - 3 - rng() * 5);
          ctx.stroke();
        }
      }
      if (rng() > 0.8) {
        const px = cx + 10 + rng() * (L.cellW - 20);
        const py = cy + 10 + rng() * (L.cellH - 20);
        shape(ctx, ellipsePts(px, py, quarry || lava ? 4 : 3.2, quarry || lava ? 3 : 2.4, 8), rng, {
          fill: lava ? (rng() > 0.6 ? '#ff8a2a' : '#3a2a24') : quarry ? (rng() > 0.6 ? '#7ec8c3' : '#c4b4a4') : '#c9c4b8',
          lw: 1.4,
          sketch: false,
          amp: 0.4,
        });
      }
    }
  }
  ctx.save();
  ctx.globalAlpha = 0.55;
  for (let c = 1; c < COLS; c++) {
    line(ctx, [{ x: x + c * L.cellW, y: y + 2 }, { x: x + c * L.cellW, y: y + h - 2 }], rng, 1.6, gridInk, 1.4);
  }
  for (let r = 1; r < ROWS; r++) {
    line(ctx, [{ x: x + 2, y: y + r * L.cellH }, { x: x + w - 2, y: y + r * L.cellH }], rng, 1.6, gridInk, 1.4);
  }
  ctx.restore();
  shape(ctx, rectPts(x, y, w, h, 4), rng, { lw: 4.2, amp: 2 });
  if (look.mode === 'grass') {
    for (let tx = x + 10; tx < x + w - 10; tx += 22 + rng() * 18) {
      for (const [edgeY, dir] of [
        [y, -1],
        [y + h, 1],
      ] as const) {
        const bx = tx + (rng() - 0.5) * 8;
        line(
          ctx,
          [
            { x: bx - 5, y: edgeY + dir * 2 },
            { x: bx - 2, y: edgeY + dir * 9 },
            { x: bx, y: edgeY + dir * 3 },
            { x: bx + 3, y: edgeY + dir * 11 },
            { x: bx + 5, y: edgeY + dir * 2 },
          ],
          rng,
          1.6,
          '#3f7a28',
          0.6,
        );
      }
    }
  } else if (quarry || lava) {
    for (let i = 0; i < 18; i++) {
      rock(ctx, rng, x + 8 + rng() * (w - 16), y - 6 + rng() * 10, 5 + rng() * 4);
      rock(ctx, rng, x + 8 + rng() * (w - 16), y + h - 2 + rng() * 8, 5 + rng() * 4);
    }
  }
}

function drawFortress(ctx: CanvasRenderingContext2D, L: Layout, rng: Rng, theme: Theme) {
  const f = L.fortress;
  if (f.w / f.h < 0.3) {
    drawRampart(ctx, L, rng, theme);
    return;
  }
  const look = fieldColors(theme);
  const dirtFill = look.dirt;
  const bodyFill = look.body;
  const capFill = look.cap;
  const merlonFill = look.merlon;
  const flagFill = look.flag;
  const woodFill = look.wood;
  const plankFill = look.plank;
  const s = Math.min(f.w / 236, f.h / 470);
  ctx.save();
  ctx.translate(f.x, f.y + (f.h - 470 * s) / 2);
  ctx.scale(s, s);

  const dirt: Pt[] = [
    { x: 146, y: 318 },
    { x: 180, y: 300 },
    { x: 214, y: 250 },
    { x: 250, y: 200 },
    { x: 250, y: 470 },
    { x: 120, y: 470 },
    { x: 150, y: 420 },
    { x: 156, y: 360 },
  ];
  shape(ctx, dirt, rng, { fill: dirtFill, lw: 2.4, amp: 3, sketch: false });
  ctx.save();
  ctx.beginPath();
  dirt.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
  ctx.clip();
  ctx.fillStyle = 'rgba(150,115,70,0.45)';
  for (let i = 0; i < 90; i++) {
    const px = 130 + rng() * 110;
    const py = 200 + rng() * 270;
    ctx.beginPath();
    ctx.arc(px, py, 0.8 + rng() * 1.6, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  for (let i = 0; i < 16; i++) rock(ctx, rng, 8 + rng() * 150, 350 + rng() * 90, 10 + rng() * 12);
  for (let yy = 30; yy < 450; yy += 34 + rng() * 20) rock(ctx, rng, 226 + rng() * 10, yy, 7 + rng() * 5);

  const body = rectPts(20, 176, 146, 166);
  shape(ctx, body, rng, { fill: bodyFill, lw: 4 });
  ctx.save();
  ctx.globalAlpha = 0.7;
  const rows = 8;
  const rh = 166 / rows;
  for (let r = 1; r < rows; r++) line(ctx, [{ x: 22, y: 176 + r * rh }, { x: 164, y: 176 + r * rh }], rng, 1.6);
  for (let r = 0; r < rows; r++) {
    for (let bx = 20 + (r % 2 ? 18 : 36); bx < 164; bx += 36) {
      line(ctx, [{ x: bx, y: 176 + r * rh + 1 }, { x: bx, y: 176 + (r + 1) * rh - 1 }], rng, 1.6);
    }
  }
  ctx.restore();
  hatch(ctx, rectPts(130, 176, 36, 166), rng, INK, 5, 1.2, 0.3);

  shape(ctx, rectPts(10, 148, 166, 32), rng, { fill: capFill, lw: 3.6 });
  for (let i = 0; i < 4; i++) {
    shape(ctx, rectPts(10 + i * 46, 118, 28, 32), rng, { fill: merlonFill, lw: 3.4 });
    hatch(ctx, rectPts(28 + i * 46, 118, 10, 32), rng, INK, 4, 1, 0.3);
  }
  line(ctx, [{ x: 40, y: 164 }, { x: 40, y: 180 }], rng, 1.6);
  line(ctx, [{ x: 100, y: 148 }, { x: 100, y: 164 }], rng, 1.6);
  line(ctx, [{ x: 140, y: 164 }, { x: 140, y: 180 }], rng, 1.6);

  const arch = (x: number, y: number, w: number, h: number): Pt[] => {
    const pts: Pt[] = [{ x, y: y + h }];
    for (let i = 0; i <= 10; i++) {
      const a = Math.PI + (i / 10) * Math.PI;
      pts.push({ x: x + w / 2 + Math.cos(a) * (w / 2), y: y + w / 2 + Math.sin(a) * (w / 2) });
    }
    pts.push({ x: x + w, y: y + h });
    return pts;
  };
  shape(ctx, arch(38, 204, 34, 46), rng, { fill: '#3b2f29', lw: 3.4 });
  shape(ctx, arch(96, 262, 54, 80), rng, { fill: '#b9b5ad', lw: 3.6 });
  shape(ctx, arch(104, 272, 38, 70), rng, { fill: '#2f2622', lw: 3 });

  line(ctx, [{ x: 92, y: 120 }, { x: 92, y: 26 }], rng, 5, INK, 0.6);
  line(ctx, [{ x: 92, y: 120 }, { x: 92, y: 26 }], rng, 2.4, '#d8d4cc', 0.4);
  shape(ctx, ellipsePts(92, 24, 5, 5, 10), rng, { fill: PAL.yellow, lw: 2.4, sketch: false });
  const flag: Pt[] = [
    { x: 94, y: 30 },
    { x: 124, y: 22 },
    { x: 156, y: 32 },
    { x: 142, y: 48 },
    { x: 160, y: 66 },
    { x: 126, y: 60 },
    { x: 94, y: 70 },
  ];
  shape(ctx, flag, rng, { fill: flagFill, lw: 3.4, step: 8 });
  const star: Pt[] = [];
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i / 10) * Math.PI * 2;
    const rr = i % 2 ? 5 : 11;
    star.push({ x: 122 + Math.cos(a) * rr, y: 46 + Math.sin(a) * rr });
  }
  shape(ctx, star, rng, { fill: '#fffdf7', lw: 1.8, sketch: false, step: 4 });

  for (const [px, py] of [
    [58, 392],
    [104, 404],
  ]) {
    shape(ctx, rectPts(px, py, 13, 44, 3), rng, { fill: woodFill, lw: 2.6 });
  }
  shape(ctx, rectPts(50, 408, 76, 9, 2), rng, { fill: plankFill, lw: 2.4 });
  ctx.restore();
}

function drawRampart(ctx: CanvasRenderingContext2D, L: Layout, rng: Rng, theme: Theme) {
  const f = L.fortress;
  const look = fieldColors(theme);
  const top = L.lawn.y - 10;
  const bottom = L.lawn.y + L.lawn.h + 10;
  const w = f.w * 0.62;
  shape(ctx, rectPts(f.x - 6, top, w + 6, bottom - top), rng, { fill: look.body, lw: 3.4 });
  ctx.save();
  ctx.globalAlpha = 0.7;
  for (let yy = top + 16, r = 0; yy < bottom; yy += 16, r++) {
    line(ctx, [{ x: f.x, y: yy }, { x: f.x + w - 2, y: yy }], rng, 1.4);
    const bx = f.x + (r % 2 ? w * 0.3 : w * 0.7);
    line(ctx, [{ x: bx, y: yy - 15 }, { x: bx, y: yy - 1 }], rng, 1.4);
  }
  ctx.restore();
  for (let yy = top + 8; yy < bottom - 20; yy += 44) {
    shape(ctx, rectPts(f.x + w - 2, yy, f.w - w - 2, 24), rng, { fill: look.merlon, lw: 2.6, sketch: false });
  }
  line(ctx, [{ x: f.x + w * 0.5, y: top }, { x: f.x + w * 0.5, y: top - 34 }], rng, 3.4);
  shape(
    ctx,
    [
      { x: f.x + w * 0.5 + 1, y: top - 34 },
      { x: f.x + w * 0.5 + 28, y: top - 28 },
      { x: f.x + w * 0.5 + 1, y: top - 18 },
    ],
    rng,
    { fill: look.flag, lw: 2.4, sketch: false, step: 6 },
  );
  for (let i = 0; i < 4; i++) rock(ctx, rng, f.x + 8 + rng() * (f.w - 12), bottom + 4 + rng() * 10, 7 + rng() * 4);
}

function drawBugHouse(ctx: CanvasRenderingContext2D, L: Layout, rng: Rng) {
  const { x, w } = L.rift;
  const y = L.rift.y + 52;
  const h = L.rift.h - 52;
  const mound: Pt[] = [
    { x: x + 4, y: y + h },
    { x: x + 10, y: y + h * 0.72 },
    { x: x + w * 0.18, y: y + h * 0.28 },
    { x: x + w * 0.5, y: y + 8 },
    { x: x + w * 0.86, y: y + h * 0.3 },
    { x: x + w + 10, y: y + h * 0.7 },
    { x: x + w + 16, y: y + h },
  ];
  shape(ctx, mound, rng, { fill: '#8a5a32', lw: 4, amp: 2.4, step: 16 });
  hatch(ctx, mound, rng, INK, 6, 1.2, 0.28);
  const body = ellipsePts(x + w * 0.52, y + h * 0.52, w * 0.42, h * 0.34, 22, rng, 0.12);
  shape(ctx, body, rng, { fill: '#c9844a', lw: 3.8, amp: 2 });
  hatch(ctx, body, rng, '#5a3218', 5, 1.1, 0.25);
  const mouth = ellipsePts(x + w * 0.42, y + h * 0.58, w * 0.2, h * 0.16, 16, rng, 0.1);
  shape(ctx, mouth, rng, { fill: '#2a1c16', lw: 3.2 });
  shape(ctx, ellipsePts(x + w * 0.34, y + h * 0.5, 7, 9, 10), rng, { fill: '#f4efe3', lw: 2.2, sketch: false });
  shape(ctx, ellipsePts(x + w * 0.5, y + h * 0.5, 7, 9, 10), rng, { fill: '#f4efe3', lw: 2.2, sketch: false });
  shape(ctx, ellipsePts(x + w * 0.35, y + h * 0.51, 3, 4, 8), rng, { fill: INK, lw: 1.4, sketch: false });
  shape(ctx, ellipsePts(x + w * 0.51, y + h * 0.51, 3, 4, 8), rng, { fill: INK, lw: 1.4, sketch: false });
  line(ctx, [{ x: x + w * 0.38, y: y + h * 0.28 }, { x: x + w * 0.28, y: y + h * 0.08 }], rng, 3.2);
  line(ctx, [{ x: x + w * 0.62, y: y + h * 0.26 }, { x: x + w * 0.74, y: y + h * 0.06 }], rng, 3.2);
  shape(ctx, ellipsePts(x + w * 0.27, y + h * 0.07, 7, 7, 10), rng, { fill: '#d6f08a', lw: 2.2, sketch: false });
  shape(ctx, ellipsePts(x + w * 0.75, y + h * 0.05, 7, 7, 10), rng, { fill: '#d6f08a', lw: 2.2, sketch: false });
  for (let i = 0; i < 5; i++) {
    const sx = x + 10 + rng() * (w - 16);
    const sy = y + h * 0.72 + rng() * h * 0.18;
    shape(ctx, ellipsePts(sx, sy, 5 + rng() * 4, 8 + rng() * 5, 10, rng, 0.3), rng, {
      fill: '#8fd15a',
      lw: 2,
      sketch: false,
    });
  }
  ctx.save();
  ctx.globalAlpha = 0.35;
  shape(ctx, ellipsePts(x + w * 0.62, y + h * 0.4, w * 0.12, h * 0.06, 12), rng, { fill: '#fff6d8', stroke: 'none' });
  ctx.restore();
}

function drawTrophy(
  ctx: CanvasRenderingContext2D,
  cx: number,
  bottom: number,
  size: number,
  rng: Rng,
  time: number,
) {
  const bob = Math.sin(time * 3) * 4;
  const s = size / 180;
  ctx.save();
  ctx.translate(cx, bottom - bob);
  ctx.scale(s, s);
  const cup: Pt[] = [
    { x: -48, y: -150 },
    { x: 48, y: -150 },
    { x: 40, y: -78 },
    { x: 18, y: -58 },
    { x: -18, y: -58 },
    { x: -40, y: -78 },
  ];
  shape(ctx, cup, rng, { fill: '#f0c43a', lw: 4, amp: 1.8 });
  hatch(ctx, cup, rng, '#8a6410', 6, 1.2, 0.28);
  const leftHandle = ellipsePts(-58, -112, 18, 28, 14, rng, 0.08);
  const rightHandle = ellipsePts(58, -112, 18, 28, 14, rng, 0.08);
  shape(ctx, leftHandle, rng, { fill: '#e8b423', lw: 3.4 });
  shape(ctx, rightHandle, rng, { fill: '#e8b423', lw: 3.4 });
  shape(ctx, ellipsePts(-58, -112, 9, 16, 12), rng, { fill: '#fff6d8', lw: 2.2, sketch: false });
  shape(ctx, ellipsePts(58, -112, 9, 16, 12), rng, { fill: '#fff6d8', lw: 2.2, sketch: false });
  shape(ctx, rectPts(-10, -58, 20, 28, 4), rng, { fill: '#e0b03a', lw: 3 });
  shape(ctx, rectPts(-36, -32, 72, 16, 4), rng, { fill: '#f0c43a', lw: 3.2 });
  shape(ctx, rectPts(-48, -16, 96, 16, 4), rng, { fill: '#d4a017', lw: 3.2 });
  const star: Pt[] = [];
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i / 10) * Math.PI * 2;
    const rr = i % 2 ? 8 : 18;
    star.push({ x: Math.cos(a) * rr, y: -112 + Math.sin(a) * rr });
  }
  shape(ctx, star, rng, { fill: '#fffdf7', lw: 2.2, sketch: false, step: 4 });
  ctx.save();
  ctx.globalAlpha = 0.4;
  shape(ctx, ellipsePts(-16, -128, 14, 8, 10), rng, { fill: '#fffdf7', stroke: 'none' });
  ctx.restore();
  ctx.restore();
}

export function modeLayout(L: Layout) {
  if (L.portrait) {
    return {
      banner: { x: 40, y: 24, w: 640, h: 80 },
      subtitle: { x: 360, y: 130 },
      single: { x: 70, y: 220, w: 580, h: 180 },
      duo: { x: 70, y: 440, w: 580, h: 180 },
    };
  }
  return {
    banner: { x: 290, y: 36, w: 700, h: 72 },
    subtitle: { x: 640, y: 140 },
    single: { x: 140, y: 230, w: 460, h: 280 },
    duo: { x: 680, y: 230, w: 460, h: 280 },
  };
}

export function howtoLayout(L: Layout) {
  const pw = Math.min(L.portrait ? 680 : 860, L.W - 36);
  const ph = Math.min(L.portrait ? 980 : 620, L.H - 28);
  const panel: Rect = { x: (L.W - pw) / 2, y: Math.max(12, (L.H - ph) / 2), w: pw, h: ph };
  const bw = Math.min(240, (pw - 72) / 2);
  const bh = 72;
  const by = panel.y + ph - bh - 22;
  return {
    panel,
    play: { x: panel.x + pw / 2 + 10, y: by, w: bw, h: bh },
    back: { x: panel.x + pw / 2 - bw - 10, y: by, w: bw, h: bh },
  };
}

export function teamPickLayout(L: Layout) {
  if (L.portrait) {
    return {
      banner: { x: 40, y: 24, w: 640, h: 80 },
      subtitle: { x: 360, y: 130 },
      easy: { x: 70, y: 170, w: 580, h: 140 },
      medium: { x: 70, y: 326, w: 580, h: 140 },
      boss: { x: 70, y: 482, w: 580, h: 140 },
      back: { x: 220, y: 640, w: 280, h: 72 },
    };
  }
  return {
    banner: { x: 290, y: 28, w: 700, h: 72 },
    subtitle: { x: 640, y: 128 },
    easy: { x: 70, y: 180, w: 360, h: 280 },
    medium: { x: 460, y: 180, w: 360, h: 280 },
    boss: { x: 850, y: 180, w: 360, h: 280 },
    back: { x: 500, y: 520, w: 280, h: 88 },
  };
}

export function chooserLayout(L: Layout) {
  if (L.portrait) {
    return {
      banner: { x: 40, y: 24, w: 640, h: 80 },
      subtitle: { x: 360, y: 130 },
      team: { x: 70, y: 180, w: 580, h: 200 },
      battle: { x: 70, y: 400, w: 580, h: 200 },
      back: { x: 220, y: 620, w: 280, h: 84 },
    };
  }
  return {
    banner: { x: 290, y: 28, w: 700, h: 72 },
    subtitle: { x: 640, y: 128 },
    team: { x: 140, y: 176, w: 460, h: 300 },
    battle: { x: 680, y: 176, w: 460, h: 300 },
    back: { x: 500, y: 520, w: 280, h: 88 },
  };
}

export function teamTrophyLayout(L: Layout) {
  const base = duoTrophyLayout(L);
  const bh = 88;
  const by = base.panel.y + base.panel.h - bh - 22;
  return {
    ...base,
    again: { ...base.again, y: by, h: bh },
    home: { ...base.home, y: by, h: bh },
  };
}

export function duoTrophyLayout(L: Layout) {
  const pw = Math.min(L.portrait ? 660 : 760, L.W - 32);
  const ph = Math.min(L.portrait ? 860 : 560, L.H - 24);
  const panel: Rect = { x: (L.W - pw) / 2, y: Math.max(10, (L.H - ph) / 2), w: pw, h: ph };
  const bw = Math.min(240, (pw - 72) / 2);
  const bh = 74;
  const by = panel.y + ph - bh - 22;
  return {
    panel,
    trophy: { x: panel.x + pw / 2 - 90, y: panel.y + 24, w: 180, h: 200 },
    again: { x: panel.x + pw / 2 - bw - 12, y: by, w: bw, h: bh },
    home: { x: panel.x + pw / 2 + 12, y: by, w: bw, h: bh },
  };
}

function drawRift(ctx: CanvasRenderingContext2D, L: Layout, rng: Rng, theme: Theme) {
  const look = fieldColors(theme);
  const { x, y, w, h } = L.rift;
  const edgeFill = look.riftEdge;
  const deep = look.riftDeep;
  const hatchInk = look.riftHatch;
  const streakA = look.streakA;
  const streakB = look.streakB;
  const pebble = look.pebble;
  const build = (inset: number, tipX: number, valleyX: number, spikes: number): Pt[] => {
    const pts: Pt[] = [];
    const topY = y + inset;
    const botY = y + h - inset;
    const right = x + w + 30;
    pts.push({ x: right, y: topY });
    for (let i = 0; i <= 5; i++) {
      const px = right - ((right - (x + valleyX)) * i) / 5;
      pts.push({ x: px, y: topY + (i % 2 ? inset * 0.9 + 6 : 0) });
    }
    for (let i = 0; i <= spikes * 2; i++) {
      const py = topY + ((botY - topY) * i) / (spikes * 2);
      const px = i % 2 ? x + tipX + (rng() - 0.5) * 6 : x + valleyX + (rng() - 0.5) * w * 0.12;
      pts.push({ x: px, y: py });
    }
    for (let i = 0; i <= 5; i++) {
      const px = x + valleyX + ((right - (x + valleyX)) * i) / 5;
      pts.push({ x: px, y: botY - (i % 2 ? inset * 0.9 + 6 : 0) });
    }
    pts.push({ x: right, y: botY });
    return pts;
  };
  const spikes = Math.round(h / 44);
  const inset = Math.min(16, w * 0.3);
  const outer = build(0, L.portrait ? -4 : 2, w * 0.3, spikes);
  shape(ctx, outer, rng, { fill: edgeFill, lw: 4, step: 30, amp: 1 });
  const inner = build(inset, L.portrait ? 8 : 20, w * 0.44, spikes + 1);
  shape(ctx, inner, rng, { fill: deep, lw: 3.4, step: 30, amp: 1 });
  ctx.save();
  ctx.beginPath();
  inner.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
  ctx.closePath();
  ctx.clip();
  ctx.lineCap = 'round';
  for (let i = 0; i < (w * h) / 220; i++) {
    const sx = x + rng() * w;
    const sy = y + rng() * h;
    const len = 8 + rng() * 26;
    const a = -1.1 + (rng() - 0.5) * 0.8;
    ctx.strokeStyle = rng() > 0.5 ? streakA : streakB;
    ctx.lineWidth = 1.5 + rng() * 2.5;
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.lineTo(sx + Math.cos(a) * len, sy + Math.sin(a) * len);
    ctx.stroke();
  }
  for (let i = 0; i < (w * h) / 1400; i++) {
    const rx = x + rng() * w;
    const ry = y + rng() * h;
    const r = 2.5 + rng() * 5;
    shape(ctx, ellipsePts(rx, ry, r, r * 0.8, 6, rng, 0.5), rng, { fill: pebble, lw: 1.6, sketch: false, amp: 0.6 });
  }
  ctx.restore();
  hatch(ctx, inner, rng, hatchInk, 5, 1.2, 0.35);
}

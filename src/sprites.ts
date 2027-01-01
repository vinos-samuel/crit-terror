import { ellipsePts, hatch, INK, line, mulberry32, rectPts, shape, type Pt, type Rng } from './ink';

export const PAL = {
  red: '#ec6f5f',
  redTop: '#f59a8b',
  redSide: '#c9564a',
  blue: '#6e9ce8',
  blueTop: '#a3c2f5',
  blueSide: '#4d78c6',
  yellow: '#f8d55a',
  yellowHi: '#fde99a',
  green: '#9fd46c',
  greenDark: '#6bab48',
  purple: '#a68bdb',
  purpleDark: '#7b5fc0',
  purpleHi: '#cbb8f0',
  gray: '#a2a09b',
  grayDark: '#66635f',
  white: '#fffdf7',
  pink: '#f4a4a4',
  mouth: '#b8434a',
  orange: '#f4a05a',
  orangeDark: '#d4783a',
  orangeHi: '#ffd7a8',
  crab: '#ef7d6a',
  crabDark: '#c45448',
  crabHi: '#ffc3b6',
  mist: '#d5e4f2',
  mistDark: '#8eafc9',
  nightBug: '#6d7ec4',
  wing: '#f7c6de',
  wingDeep: '#e592c0',
  ant: '#c46a32',
  antHi: '#e3924e',
  antWing: '#e8f7ff',
  antWingDeep: '#7eb4cc',
  glove: '#e85a4f',
  gloveHi: '#f59a8b',
  slate: '#8e9aab',
  slateDark: '#5e6b7c',
  slateHi: '#d5dde6',
  ice: '#7ed4f0',
  iceTop: '#c8f2ff',
  iceSide: '#4aa8cc',
  iceDeep: '#2f7ea0',
  lava: '#ff8a2a',
  lavaHi: '#ffd36a',
  lavaDeep: '#c44a12',
  crust: '#3a322e',
  crustHi: '#5a4a42',
  crustDark: '#241e1c',
  steel: '#8b939c',
  steelHi: '#c5ced6',
  steelDark: '#5c656e',
  crimson: '#c4453c',
  bee: '#f2c43a',
  beeHi: '#ffe27a',
  beeDark: '#2a241c',
  stink: '#7dbe4a',
  stinkDark: '#5a8a32',
  stinkPurp: '#8a62c4',
  flea: '#b85a3a',
  fleaHi: '#d98462',
  fleaDark: '#7a3424',
  gold: '#e8b423',
  goldHi: '#ffe27a',
  goldDark: '#b8860b',
  bomb: '#3f3a36',
  bombHi: '#6a635c',
  spring: '#7dbe4a',
  springHi: '#b6e08a',
  iron: '#c5ced6',
  ironDeep: '#6d7680',
  tank: '#6b7a4a',
  tankHi: '#93a56a',
  thief: '#5a4a6a',
  thiefHi: '#8a74a0',
  hopper: '#6fbf4a',
  hopperHi: '#a6e07a',
  mite: '#8a62c4',
  miteHi: '#cbb8f0',
  zap: '#f8d55a',
  zapHi: '#fff3a0',
  zapDeep: '#3d7ad6',
  zapBlue: '#5aa0f0',
  acid: '#7dbe4a',
  acidHi: '#c8f08a',
  acidDeep: '#3f7a28',
  water: '#3cb8c8',
  waterHi: '#8eecf4',
  waterDeep: '#1e7a88',
  metal: '#b7c0c8',
  metalHi: '#e4ebf0',
  metalDeep: '#6a7380',
  trick: '#c984d6',
  trickHi: '#e8b8f0',
  trickDeep: '#8a4ea0',
  xray: '#5ec8c0',
  xrayHi: '#b6f0ea',
  xrayDeep: '#2a7f7a',
  boom: '#f0a04a',
  boomHi: '#ffd08a',
  boomDeep: '#c46a22',
  magnet: '#d45b6a',
  magnetHi: '#f0a0aa',
  magnetDeep: '#8a3040',
  laser: '#3ec6d8',
  laserHi: '#9aeff8',
  laserDeep: '#1a7a88',
  repair: '#7dbe4a',
  repairHi: '#b6e08a',
  repairDeep: '#4a7a28',
  termite: '#d4a05a',
  termiteHi: '#f0d09a',
  termiteDeep: '#8a5a28',
  smoke: '#8a9098',
  smokeHi: '#c8ced4',
  smokeDeep: '#4a5058',
  balloon: '#f07aa0',
  balloonHi: '#ffc0d4',
  balloonDeep: '#b04468',
  bombBug: '#5a6a38',
  bombBugHi: '#8aaa58',
  bombBugDeep: '#2e3a1c',
  dragon: '#6ec4e8',
  dragonHi: '#b8e8f8',
  dragonDeep: '#2a7aa0',
  snail: '#c9846a',
  snailHi: '#e8b49a',
  snailDeep: '#8a4a38',
  glow: '#d8f06a',
  glowHi: '#f4ffb0',
  glowDeep: '#8aaa28',
  bubble: '#8ed4f0',
  bubbleHi: '#d8f4ff',
  bubbleDeep: '#3a8aaa',
  worm: '#c9846a',
  wormHi: '#e8b49a',
  wormDeep: '#8a4a38',
  medic: '#f2a0c4',
  medicHi: '#ffd0e4',
  medicDeep: '#c45a88',
  rocket: '#e8783a',
  rocketHi: '#ffb06a',
  rocketDeep: '#a04418',
  mirror: '#c5d4e0',
  mirrorHi: '#eef6fb',
  mirrorDeep: '#6a7c8c',
  snow: '#9ad8f0',
  snowHi: '#e4f7ff',
  snowDeep: '#3d86a8',
  web: '#6b5a78',
  webHi: '#cbb8d8',
  webDeep: '#3d3148',
  gnat: '#d8d0f0',
  gnatHi: '#f4f0ff',
  gnatDeep: '#7a70a8',
  slug: '#c6d46a',
  slugHi: '#e8f09a',
  slugDeep: '#7a8a32',
  rhino: '#c47a4a',
  rhinoHi: '#e8b07a',
  rhinoDeep: '#7a4424',
  kingBug: '#d4543c',
  kingBugHi: '#f09078',
  kingBugDeep: '#8a2c22',
};

export type SpriteName =
  | 'wall0'
  | 'wall1'
  | 'wall2'
  | 'shooter'
  | 'trap'
  | 'blob'
  | 'beetleA'
  | 'beetleB'
  | 'rollerBody'
  | 'rollerWheel'
  | 'bastion0'
  | 'bastion1'
  | 'bastion2'
  | 'pogoA'
  | 'pogoB'
  | 'crabWalk'
  | 'crabChomp'
  | 'missiler'
  | 'sticky'
  | 'twin'
  | 'spike0'
  | 'spike1'
  | 'spike2'
  | 'wisp'
  | 'skitter'
  | 'moth'
  | 'flyingAntA'
  | 'flyingAntB'
  | 'lobber'
  | 'smacker'
  | 'smackerPunch'
  | 'ice'
  | 'haillobber'
  | 'frostfist'
  | 'frostfistPunch'
  | 'crashlobber'
  | 'glacier'
  | 'skybastion'
  | 'fortfist'
  | 'fortfistPunch'
  | 'frostrepeater'
  | 'skyrepeater'
  | 'brawler'
  | 'brawlerPunch'
  | 'permafrost'
  | 'goolobber'
  | 'stickyslammer'
  | 'stickyslammerPunch'
  | 'blizzard'
  | 'twinlobber'
  | 'megasmacker'
  | 'megasmackerPunch'
  | 'leechA'
  | 'leechB'
  | 'spikebrick'
  | 'thornfort'
  | 'quillshooter'
  | 'burrlobber'
  | 'spikedfist'
  | 'spikedfistPunch'
  | 'iciclespike'
  | 'razorgoo'
  | 'megaspikes'
  | 'bumbleA'
  | 'bumbleB'
  | 'stink'
  | 'fleaA'
  | 'fleaB'
  | 'quillStud'
  | 'burrStud'
  | 'missile'
  | 'brickIcon'
  | 'heart'
  | 'heartEmpty'
  | 'flag'
  | 'stud'
  | 'iceStud'
  | 'kingCrabWalk'
  | 'kingCrabChomp'
  | 'skyHornetA'
  | 'skyHornetB'
  | 'magmaQueenA'
  | 'magmaQueenB'
  | 'sapBeetleA'
  | 'sapBeetleB'
  | 'gatherer'
  | 'blaster'
  | 'spring'
  | 'springPunch'
  | 'vaultwall'
  | 'coinshooter'
  | 'skyharvester'
  | 'goldknuckle'
  | 'goldknucklePunch'
  | 'frostbank'
  | 'spikemint'
  | 'stickymint'
  | 'turbogatherer'
  | 'jackpotmine'
  | 'skybank'
  | 'skybankPunch'
  | 'blastwall'
  | 'boomshooter'
  | 'mortarlobber'
  | 'boomfist'
  | 'boomfistPunch'
  | 'cryomine'
  | 'shrapnelmine'
  | 'stickybomb'
  | 'megablaster'
  | 'flakspring'
  | 'flakspringPunch'
  | 'bouncerfort'
  | 'antiairturret'
  | 'springlobber'
  | 'doublepuncher'
  | 'doublepuncherPunch'
  | 'frostspring'
  | 'spikespring'
  | 'spikespringPunch'
  | 'snarespring'
  | 'superspring'
  | 'superspringPunch'
  | 'ironHornetA'
  | 'ironHornetB'
  | 'shellTank'
  | 'thief'
  | 'hopperA'
  | 'hopperB'
  | 'splitMite'
  | 'miniMite'
  | 'tingling'
  | 'corroding'
  | 'shockwall'
  | 'sparkrepeater'
  | 'stormlobber'
  | 'thunderfist'
  | 'thunderfistPunch'
  | 'frostvolt'
  | 'voltspikes'
  | 'staticglue'
  | 'sparkbank'
  | 'empmine'
  | 'zapspring'
  | 'zapspringPunch'
  | 'acidwall'
  | 'venomrepeater'
  | 'acidmortar'
  | 'meltknuckle'
  | 'meltknucklePunch'
  | 'slushacid'
  | 'acidspikes'
  | 'acidpuddle'
  | 'acidmint'
  | 'meltbomb'
  | 'acidspring'
  | 'acidspringPunch'
  | 'acidzapper'
  | 'voltcannon'
  | 'acidblaster'
  | 'zapStud'
  | 'acidStud'
  | 'lakeLiceA'
  | 'lakeLiceB'
  | 'metalAntA'
  | 'metalAntB'
  | 'missilefort'
  | 'tripleshot'
  | 'megafortress'
  | 'elementcannon'
  | 'frostmortar'
  | 'spikedbruiser'
  | 'coinbastion'
  | 'hazardfloor'
  | 'stormsky'
  | 'meltcrusher'
  | 'megagatherer'
  | 'frozenrazor'
  | 'bricktrick'
  | 'bricktrickOpen'
  | 'trickwall'
  | 'trickshot'
  | 'tricklob'
  | 'trickpunch'
  | 'frosttrick'
  | 'spiketrick'
  | 'gluetrick'
  | 'trickbank'
  | 'trickbomb'
  | 'trickspring'
  | 'zaptrick'
  | 'melttrick'
  | 'doubletrick'
  | 'xrayA'
  | 'xrayB'
  | 'boomerang'
  | 'magnet'
  | 'boomerangStud'
  | 'boomerangfort'
  | 'boomerangshooter'
  | 'skyboomerang'
  | 'boomerangfist'
  | 'frostboomerang'
  | 'spikyboomerang'
  | 'stickyboomerang'
  | 'boomerangbank'
  | 'boomboomerang'
  | 'springboomerang'
  | 'zapboomerang'
  | 'acidboomerang'
  | 'trickboomerang'
  | 'twinboomerang'
  | 'magnetwall'
  | 'magnetshooter'
  | 'magnetlobber'
  | 'magnetfist'
  | 'frostmagnet'
  | 'spikymagnet'
  | 'stickymagnet'
  | 'magnetbank'
  | 'magnetmine'
  | 'magnetspring'
  | 'zapmagnet'
  | 'acidmagnet'
  | 'trickmagnet'
  | 'megamagnet'
  | 'magnetboomerang'
  | 'bubbleBug'
  | 'tunnelWormA'
  | 'tunnelWormB'
  | 'medicMothA'
  | 'medicMothB'
  | 'rocketRoachA'
  | 'rocketRoachB'
  | 'mirrorBeetleA'
  | 'mirrorBeetleB'
  | 'snowBeetleA'
  | 'snowBeetleB'
  | 'webSpiderA'
  | 'webSpiderB'
  | 'ghostGnatA'
  | 'ghostGnatB'
  | 'glueSlugA'
  | 'glueSlugB'
  | 'ramRhinoA'
  | 'ramRhinoB'
  | 'bugKingA'
  | 'bugKingB'
  | 'bugKingCrackA'
  | 'bugKingCrackB'
  | 'laser'
  | 'repair'
  | 'laserfort'
  | 'lasershooter'
  | 'skylaser'
  | 'laserfist'
  | 'frostlaser'
  | 'spikylaser'
  | 'stickylaser'
  | 'laserbank'
  | 'lasermine'
  | 'springlaser'
  | 'zaplaser'
  | 'acidlaser'
  | 'tricklaser'
  | 'laserboomerang'
  | 'lasermagnet'
  | 'repairfort'
  | 'repairshooter'
  | 'repairlobber'
  | 'repairfist'
  | 'frostrepair'
  | 'spikyrepair'
  | 'stickyrepair'
  | 'repairbank'
  | 'repairmine'
  | 'springrepair'
  | 'zaprepair'
  | 'acidrepair'
  | 'trickrepair'
  | 'repairboomerang'
  | 'repairmagnet'
  | 'repairlaser'
  | 'boomerangstorm'
  | 'supermagnet'
  | 'prismlaser'
  | 'meltdownlaser'
  | 'lasercastle'
  | 'starblaster'
  | 'spikepit'
  | 'surpriseparty'
  | 'fixitfactory'
  | 'skysweeper'
  | 'iceknight'
  | 'thundertrick'
  | 'termiteA'
  | 'termiteB'
  | 'smokeBugA'
  | 'smokeBugB'
  | 'balloonBugA'
  | 'balloonBugB'
  | 'bombBeetleA'
  | 'bombBeetleB'
  | 'dizzyDragonflyA'
  | 'dizzyDragonflyB'
  | 'shellSnailA'
  | 'shellSnailB'
  | 'glowWormA'
  | 'glowWormB';

export const BOIL_FRAMES = 3;

type Drawer = (ctx: CanvasRenderingContext2D, rng: Rng) => void;

const cache = new Map<string, HTMLCanvasElement>();

export function clearSpriteCache() {
  cache.clear();
}

/** Returns a cached bitmap of a sprite rendered at `px` device pixels square. */
export function sprite(name: SpriteName, px: number, frame = 0): HTMLCanvasElement {
  const size = Math.max(8, Math.round(px));
  const key = `${name}:${frame}:${size}`;
  let c = cache.get(key);
  if (!c) {
    c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const ctx = c.getContext('2d')!;
    ctx.scale(size / 100, size / 100);
    DRAWERS[name](ctx, mulberry32(hash(name) + frame * 7919));
    cache.set(key, c);
  }
  return c;
}

function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

function eye(ctx: CanvasRenderingContext2D, rng: Rng, x: number, y: number, r: number, lookX = 0, lookY = 0, pupil = 0.5) {
  shape(ctx, ellipsePts(x, y, r, r * 1.1, 14), rng, { fill: PAL.white, lw: 2.4, amp: 0.8, sketch: false });
  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.arc(x + lookX * r * 0.4, y + lookY * r * 0.4, r * pupil, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = PAL.white;
  ctx.beginPath();
  ctx.arc(x + lookX * r * 0.4 - r * 0.18, y + lookY * r * 0.4 - r * 0.2, r * 0.16, 0, Math.PI * 2);
  ctx.fill();
}

function stud(ctx: CanvasRenderingContext2D, rng: Rng, cx: number, cy: number, rx: number, top: string, side: string) {
  const h = rx * 0.55;
  const body: Pt[] = [
    { x: cx - rx, y: cy },
    { x: cx - rx, y: cy + h },
    ...ellipsePts(cx, cy + h, rx, rx * 0.42, 12).filter((p) => p.y >= cy + h - 0.01).sort((a, b) => a.x - b.x),
    { x: cx + rx, y: cy + h },
    { x: cx + rx, y: cy },
  ];
  shape(ctx, body, rng, { fill: side, lw: 2, amp: 0.6, sketch: false, step: 6 });
  shape(ctx, ellipsePts(cx, cy, rx, rx * 0.42, 12), rng, { fill: top, lw: 2, amp: 0.6, sketch: false, step: 6 });
}

function brickBlock(
  ctx: CanvasRenderingContext2D,
  rng: Rng,
  x: number,
  y: number,
  w: number,
  h: number,
  depth: number,
  colors: { front: string; top: string; side: string },
  studs: number,
) {
  const d = depth;
  const top: Pt[] = [
    { x, y },
    { x: x + d, y: y - d * 0.8 },
    { x: x + w + d, y: y - d * 0.8 },
    { x: x + w, y },
  ];
  const side: Pt[] = [
    { x: x + w, y },
    { x: x + w + d, y: y - d * 0.8 },
    { x: x + w + d, y: y + h - d * 0.8 },
    { x: x + w, y: y + h },
  ];
  const front = rectPts(x, y, w, h);
  shape(ctx, side, rng, { fill: colors.side, lw: 2.6, sketch: false });
  hatch(ctx, side, rng, INK, 4, 1, 0.3);
  shape(ctx, top, rng, { fill: colors.top, lw: 2.6, sketch: false });
  shape(ctx, front, rng, { fill: colors.front, lw: 3.2 });
  if (studs > 0) {
    const spacing = w / studs;
    for (let i = 0; i < studs; i++) {
      const sx = x + spacing * (i + 0.5) + d * 0.5;
      stud(ctx, rng, sx, y - d * 0.4 - 3, Math.min(spacing * 0.32, 6), colors.top, colors.front);
    }
  }
}

function mortar(ctx: CanvasRenderingContext2D, rng: Rng, x: number, y: number, w: number, h: number, rows: number) {
  const rh = h / rows;
  ctx.save();
  ctx.globalAlpha = 0.7;
  for (let r = 1; r < rows; r++) {
    line(ctx, [{ x: x + 2, y: y + r * rh }, { x: x + w - 2, y: y + r * rh }], rng, 1.6);
  }
  for (let r = 0; r < rows; r++) {
    const off = r % 2 === 0 ? w / 3 : w / 6;
    for (let bx = x + off; bx < x + w - 3; bx += w / 3) {
      line(ctx, [{ x: bx, y: y + r * rh + 1 }, { x: bx, y: y + (r + 1) * rh - 1 }], rng, 1.6);
    }
  }
  ctx.restore();
}

function crack(ctx: CanvasRenderingContext2D, rng: Rng, x: number, y: number, len: number) {
  const pts: Pt[] = [{ x, y }];
  let cx = x;
  let cy = y;
  for (let i = 0; i < 4; i++) {
    cx += (rng() - 0.3) * len * 0.4;
    cy += len * 0.25;
    pts.push({ x: cx, y: cy });
  }
  line(ctx, pts, rng, 1.8, INK, 0.6);
}

function drawWall(damage: number): Drawer {
  return (ctx, rng) => {
    ground(ctx, rng, 50, 88, 40);
    const x = 10,
      y = 34,
      w = 74,
      h = 52;
    brickBlock(ctx, rng, x, y, w, h, 9, { front: PAL.red, top: PAL.redTop, side: PAL.redSide }, 4);
    mortar(ctx, rng, x, y, w, h, 3);
    if (damage >= 1) {
      crack(ctx, rng, 22, 36, 30);
      crack(ctx, rng, 70, 56, 26);
    }
    if (damage >= 2) {
      crack(ctx, rng, 46, 36, 44);
      crack(ctx, rng, 14, 64, 20);
    }
    const worried = damage >= 2;
    eye(ctx, rng, 36, 56, 8, -0.4, worried ? -0.5 : 0, worried ? 0.35 : 0.5);
    eye(ctx, rng, 58, 56, 8, -0.4, worried ? -0.5 : 0, worried ? 0.35 : 0.5);
    if (worried) {
      line(ctx, [{ x: 28, y: 44 }, { x: 42, y: 47 }], rng, 2.4);
      line(ctx, [{ x: 66, y: 44 }, { x: 52, y: 47 }], rng, 2.4);
    }
  };
}

function ground(ctx: CanvasRenderingContext2D, _rng: Rng, cx: number, cy: number, rx: number) {
  ctx.fillStyle = 'rgba(40,50,30,0.22)';
  ctx.beginPath();
  ctx.ellipse(cx, cy, rx, rx * 0.16, 0, 0, Math.PI * 2);
  ctx.fill();
}

const drawShooter: Drawer = (ctx, rng) => {
  ground(ctx, rng, 48, 89, 40);
  brickBlock(ctx, rng, 10, 58, 64, 30, 8, { front: PAL.blue, top: PAL.blueTop, side: PAL.blueSide }, 4);
  // barrel sits behind the upper block so the muzzle reads clearly
  const barrel = rectPts(52, 36, 34, 16, 3);
  shape(ctx, barrel, rng, { fill: PAL.gray, lw: 3 });
  hatch(ctx, rectPts(52, 45, 34, 7), rng, INK, 4, 1, 0.35);
  shape(ctx, rectPts(80, 33, 10, 22, 3), rng, { fill: PAL.grayDark, lw: 3 });
  shape(ctx, ellipsePts(90, 44, 3.5, 8, 12), rng, { fill: INK, lw: 2, sketch: false });
  brickBlock(ctx, rng, 20, 30, 36, 28, 7, { front: PAL.blue, top: PAL.blueTop, side: PAL.blueSide }, 2);
  line(ctx, [{ x: 22, y: 44 }, { x: 54, y: 44 }], rng, 1.4, INK);
  ctx.save();
  ctx.globalAlpha = 0.7;
  line(ctx, [{ x: 30, y: 73 }, { x: 72, y: 73 }], rng, 1.4, INK);
  ctx.restore();
  eye(ctx, rng, 31, 49, 4.6, 0.6, 0, 0.55);
  eye(ctx, rng, 44, 49, 4.6, 0.6, 0, 0.55);
};

const drawTrap: Drawer = (ctx, rng) => {
  const splat = ellipsePts(50, 72, 44, 20, 26, rng, 0.35);
  shape(ctx, splat, rng, { fill: PAL.yellow, lw: 3 });
  ctx.save();
  const inner = ellipsePts(50, 73, 30, 11, 20);
  ctx.beginPath();
  inner.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
  ctx.closePath();
  ctx.clip();
  ctx.fillStyle = INK;
  for (let x = 6; x < 100; x += 16) {
    ctx.beginPath();
    ctx.moveTo(x, 90);
    ctx.lineTo(x + 8, 90);
    ctx.lineTo(x + 26, 56);
    ctx.lineTo(x + 18, 56);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
  shape(ctx, inner, rng, { stroke: INK, lw: 2, sketch: false });
  shape(ctx, ellipsePts(34, 62, 8, 3, 10), rng, { fill: PAL.yellowHi, stroke: 'none' });
  for (const [dx, dy, r] of [
    [8, 58, 4],
    [94, 64, 3.5],
    [88, 86, 3],
    [14, 88, 3],
    [60, 50, 3],
  ]) {
    shape(ctx, ellipsePts(dx, dy, r, r * 0.8, 10), rng, { fill: PAL.yellow, lw: 2, sketch: false, amp: 0.6 });
  }
};

const drawBlob: Drawer = (ctx, rng) => {
  ground(ctx, rng, 50, 90, 36);
  const pts: Pt[] = [];
  for (let i = 0; i <= 16; i++) {
    const a = Math.PI + (i / 16) * Math.PI;
    pts.push({ x: 50 + Math.cos(a) * 40, y: 80 + Math.sin(a) * 52 * (0.95 + rng() * 0.1) });
  }
  pts.push({ x: 92, y: 86 }, { x: 78, y: 90 }, { x: 64, y: 86 }, { x: 50, y: 90 }, { x: 36, y: 86 }, { x: 22, y: 90 }, { x: 8, y: 86 });
  shape(ctx, pts, rng, { fill: PAL.green, lw: 3.4 });
  hatch(ctx, pts.filter((p) => p.x > 60), rng, PAL.greenDark, 5, 1.4, 0.5);
  for (const [sx, sy, r] of [
    [24, 58, 5],
    [70, 44, 6],
    [78, 66, 4.5],
    [40, 34, 4],
    [58, 76, 4],
    [20, 76, 3.5],
  ]) {
    shape(ctx, ellipsePts(sx, sy, r, r * 0.85, 10, rng, 0.3), rng, { fill: PAL.greenDark, lw: 1.4, sketch: false, amp: 0.5 });
  }
  shape(ctx, ellipsePts(34, 42, 7, 4, 10), rng, { fill: 'rgba(255,255,255,0.6)', stroke: 'none' });
  eye(ctx, rng, 38, 54, 7.5, -0.5, 0, 0.5);
  eye(ctx, rng, 58, 54, 7.5, -0.5, 0, 0.5);
  const mouth: Pt[] = [
    { x: 38, y: 66 },
    { x: 58, y: 66 },
    { x: 55, y: 74 },
    { x: 48, y: 77 },
    { x: 41, y: 74 },
  ];
  shape(ctx, mouth, rng, { fill: PAL.mouth, lw: 2.4, sketch: false, step: 6 });
  shape(ctx, ellipsePts(48, 74, 5, 2.4, 10), rng, { fill: PAL.pink, stroke: 'none' });
  ctx.fillStyle = 'rgba(244,120,120,0.5)';
  ctx.beginPath();
  ctx.ellipse(26, 64, 5, 3, 0, 0, Math.PI * 2);
  ctx.ellipse(70, 64, 5, 3, 0, 0, Math.PI * 2);
  ctx.fill();
};

function drawBeetle(step: number): Drawer {
  return (ctx, rng) => {
    ground(ctx, rng, 52, 90, 40);
    const legX = [36, 54, 72];
    legX.forEach((lx, i) => {
      const swing = (i % 2 === step ? 1 : -1) * 5;
      line(
        ctx,
        [
          { x: lx, y: 66 },
          { x: lx - 4 + swing * 0.5, y: 78 },
          { x: lx - 8 + swing, y: 88 },
        ],
        rng,
        3.4,
        INK,
      );
      line(
        ctx,
        [
          { x: lx - 8 + swing, y: 88 },
          { x: lx - 13 + swing, y: 89 },
        ],
        rng,
        3,
        INK,
      );
    });
    const body = ellipsePts(58, 56, 34, 22, 26);
    shape(ctx, body, rng, { fill: PAL.purple, lw: 3.4 });
    hatch(ctx, ellipsePts(58, 66, 32, 12, 20), rng, INK, 4.5, 1.1, 0.3);
    for (const sx of [44, 58, 72]) {
      line(
        ctx,
        [
          { x: sx - 3, y: 36 },
          { x: sx + 2, y: 56 },
          { x: sx - 2, y: 76 },
        ],
        rng,
        2.4,
        INK,
      );
    }
    line(ctx, [{ x: 28, y: 52 }, { x: 58, y: 50 }, { x: 90, y: 54 }], rng, 2.2, INK);
    shape(ctx, ellipsePts(52, 42, 10, 4, 12), rng, { fill: PAL.purpleHi, stroke: 'none' });
    const horn: Pt[] = [
      { x: 22, y: 50 },
      { x: 12, y: 40 },
      { x: 8, y: 26 },
      { x: 16, y: 36 },
      { x: 28, y: 46 },
    ];
    shape(ctx, horn, rng, { fill: PAL.purpleHi, lw: 2.6, sketch: false, step: 6 });
    const head = ellipsePts(24, 62, 14, 13, 18);
    shape(ctx, head, rng, { fill: PAL.purpleDark, lw: 3.2 });
    eye(ctx, rng, 20, 59, 5.4, -0.6, 0.2, 0.55);
    line(ctx, [{ x: 13, y: 51 }, { x: 27, y: 55 }], rng, 3);
    line(ctx, [{ x: 12, y: 70 }, { x: 4, y: 76 }], rng, 2.6);
    line(ctx, [{ x: 18, y: 73 }, { x: 12, y: 82 }], rng, 2.6);
  };
}

const drawRollerBody: Drawer = (ctx, rng) => {
  for (const [y, w] of [
    [30, 12],
    [44, 16],
    [58, 10],
  ]) {
    line(ctx, [{ x: 84, y }, { x: 84 + w, y: y + 1 }], rng, 2, INK);
  }
  const fin: Pt[] = [
    { x: 64, y: 40 },
    { x: 84, y: 26 },
    { x: 80, y: 44 },
    { x: 88, y: 54 },
    { x: 66, y: 54 },
  ];
  shape(ctx, fin, rng, { fill: PAL.yellow, lw: 2.8, sketch: false, step: 6 });
  const body = ellipsePts(46, 46, 28, 25, 24);
  shape(ctx, body, rng, { fill: PAL.yellow, lw: 3.4 });
  hatch(ctx, ellipsePts(52, 58, 22, 12, 16), rng, '#b98a1c', 4.5, 1.2, 0.5);
  shape(ctx, ellipsePts(38, 30, 8, 4, 10), rng, { fill: PAL.yellowHi, stroke: 'none' });
  eye(ctx, rng, 32, 38, 7, -0.6, 0, 0.5);
  eye(ctx, rng, 48, 36, 7.5, -0.6, 0, 0.5);
  const mouth: Pt[] = [
    { x: 22, y: 52 },
    { x: 46, y: 54 },
    { x: 40, y: 64 },
    { x: 28, y: 62 },
  ];
  shape(ctx, mouth, rng, { fill: PAL.mouth, lw: 2.4, sketch: false, step: 6 });
  ctx.fillStyle = PAL.white;
  for (const [tx, ty] of [
    [26, 53],
    [32, 53.5],
    [38, 54],
  ]) {
    ctx.beginPath();
    ctx.moveTo(tx - 2.5, ty);
    ctx.lineTo(tx + 2.5, ty);
    ctx.lineTo(tx, ty + 4.5);
    ctx.closePath();
    ctx.fill();
  }
  line(ctx, [{ x: 18, y: 58 }, { x: 8, y: 54 }, { x: 4, y: 60 }], rng, 2.6);
};

const drawRollerWheel: Drawer = (ctx, rng) => {
  shape(ctx, ellipsePts(50, 50, 46, 46, 28), rng, { fill: '#6f6c68', lw: 5 });
  hatch(ctx, ellipsePts(50, 50, 44, 44, 20), rng, INK, 7, 1.6, 0.25);
  shape(ctx, ellipsePts(50, 50, 28, 28, 22), rng, { fill: PAL.yellow, lw: 4 });
  shape(ctx, ellipsePts(50, 50, 12, 12, 14), rng, { fill: '#d9a92a', lw: 3.4 });
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2;
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.arc(50 + Math.cos(a) * 20, 50 + Math.sin(a) * 20, 3, 0, Math.PI * 2);
    ctx.fill();
  }
  line(ctx, [{ x: 50, y: 6 }, { x: 50, y: 20 }], rng, 5, PAL.yellow, 0.4);
};

const drawBrickIcon: Drawer = (ctx, rng) => {
  brickBlock(ctx, rng, 10, 44, 66, 38, 14, { front: PAL.red, top: PAL.redTop, side: PAL.redSide }, 3);
  mortar(ctx, rng, 10, 44, 66, 38, 2);
};

function heartPts(): Pt[] {
  const pts: Pt[] = [];
  for (let i = 0; i < 28; i++) {
    const t = (i / 28) * Math.PI * 2;
    const x = 16 * Math.sin(t) ** 3;
    const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
    pts.push({ x: 50 + x * 2.6, y: 48 - y * 2.6 });
  }
  return pts;
}

const drawHeart: Drawer = (ctx, rng) => {
  shape(ctx, heartPts(), rng, { fill: '#f0666e', lw: 5, step: 8 });
  shape(ctx, ellipsePts(34, 34, 8, 5, 10), rng, { fill: 'rgba(255,255,255,0.65)', stroke: 'none' });
};

const drawHeartEmpty: Drawer = (ctx, rng) => {
  shape(ctx, heartPts(), rng, { fill: '#5a5652', lw: 5, step: 8, stroke: '#1d1b19' });
};

const drawFlag: Drawer = (ctx, rng) => {
  line(ctx, [{ x: 22, y: 90 }, { x: 22, y: 10 }], rng, 6, PAL.white, 0.6);
  const flag: Pt[] = [
    { x: 24, y: 12 },
    { x: 50, y: 20 },
    { x: 86, y: 12 },
    { x: 74, y: 32 },
    { x: 88, y: 52 },
    { x: 52, y: 46 },
    { x: 24, y: 52 },
  ];
  shape(ctx, flag, rng, { fill: PAL.white, stroke: PAL.white, lw: 3, sketch: false, step: 8 });
};

const drawStud: Drawer = (ctx, rng) => {
  shape(ctx, ellipsePts(50, 50, 40, 40, 20), rng, { fill: '#4f86e8', lw: 8, sketch: false });
  shape(ctx, ellipsePts(38, 36, 13, 9, 12), rng, { fill: 'rgba(255,255,255,0.75)', stroke: 'none' });
};

function drawBastion(damage: number): Drawer {
  return (ctx, rng) => {
    ground(ctx, rng, 50, 90, 42);
    brickBlock(ctx, rng, 8, 48, 74, 38, 8, { front: PAL.red, top: PAL.redTop, side: PAL.redSide }, 4);
    mortar(ctx, rng, 8, 48, 74, 38, 2);
    brickBlock(ctx, rng, 24, 24, 38, 26, 7, { front: PAL.blue, top: PAL.blueTop, side: PAL.blueSide }, 2);
    const barrel = rectPts(58, 28, 26, 13, 3);
    shape(ctx, barrel, rng, { fill: PAL.gray, lw: 2.6 });
    hatch(ctx, rectPts(58, 34, 26, 6), rng, INK, 4, 1, 0.35);
    shape(ctx, rectPts(80, 25, 9, 19, 2), rng, { fill: PAL.grayDark, lw: 2.6 });
    shape(ctx, ellipsePts(88, 34, 3, 6, 10), rng, { fill: INK, lw: 1.6, sketch: false });
    shape(ctx, ellipsePts(36, 20, 5, 5, 10), rng, { fill: PAL.yellow, lw: 2, sketch: false });
    eye(ctx, rng, 30, 64, 5.2, 0.7, 0, 0.5);
    eye(ctx, rng, 48, 64, 5.2, 0.7, 0, 0.5);
    if (damage >= 1) {
      crack(ctx, rng, 16, 52, 28);
      crack(ctx, rng, 70, 66, 20);
    }
    if (damage >= 2) {
      crack(ctx, rng, 40, 50, 40);
      crack(ctx, rng, 18, 74, 18);
      line(ctx, [{ x: 22, y: 56 }, { x: 36, y: 59 }], rng, 2.2);
      line(ctx, [{ x: 56, y: 56 }, { x: 42, y: 59 }], rng, 2.2);
    }
  };
}

/** Spring frame: 0 extended, 1 squashed. */
function drawPogo(squashed: boolean): Drawer {
  return (ctx, rng) => {
    const drop = squashed ? 10 : 0;
    const coils = squashed ? 2 : 4;
    ground(ctx, rng, 50, 92, 28);
    ctx.save();
    let y = 88;
    const top = squashed ? 70 : 58;
    const step = (y - top) / coils;
    for (let i = 0; i < coils; i++) {
      const left = i % 2 === 0;
      const ny = y - step;
      line(
        ctx,
        [
          { x: 50, y },
          { x: left ? 32 : 68, y: y - step * 0.5 },
          { x: 50, y: ny },
        ],
        rng,
        4.2,
        PAL.orangeDark,
        0.5,
      );
      y = ny;
    }
    ctx.restore();
    const by = 48 + drop;
    const body = ellipsePts(50, by, 26, 22, 22);
    shape(ctx, body, rng, { fill: PAL.orange, lw: 3.4 });
    hatch(ctx, ellipsePts(58, by + 8, 16, 12, 14), rng, PAL.orangeDark, 4.5, 1.1, 0.45);
    shape(ctx, ellipsePts(40, by - 10, 8, 4, 10), rng, { fill: PAL.orangeHi, stroke: 'none' });
    const mohawk: Pt[] = [
      { x: 36, y: by - 16 },
      { x: 40, y: by - 34 },
      { x: 48, y: by - 18 },
      { x: 52, y: by - 38 },
      { x: 60, y: by - 16 },
      { x: 64, y: by - 30 },
      { x: 68, y: by - 14 },
    ];
    shape(ctx, mohawk, rng, { fill: '#f27b9c', lw: 2.6, sketch: false, step: 6 });
    eye(ctx, rng, 40, by - 2, 6.2, -0.7, 0, 0.5);
    eye(ctx, rng, 58, by - 2, 6.2, -0.7, 0, 0.5);
    const grin: Pt[] = [
      { x: 38, y: by + 8 },
      { x: 62, y: by + 8 },
      { x: 58, y: by + 16 },
      { x: 42, y: by + 16 },
    ];
    shape(ctx, grin, rng, { fill: PAL.mouth, lw: 2.2, sketch: false, step: 6 });
    ctx.fillStyle = PAL.white;
    ctx.beginPath();
    ctx.moveTo(44, by + 9);
    ctx.lineTo(48, by + 9);
    ctx.lineTo(46, by + 13);
    ctx.closePath();
    ctx.fill();
    line(ctx, [{ x: 24, y: by + 4 }, { x: 12, y: by - 6 }, { x: 8, y: by + 2 }], rng, 3);
    line(ctx, [{ x: 74, y: by + 2 }, { x: 86, y: by - 8 }, { x: 90, y: by }], rng, 3);
  };
}

function drawCrab(chomp: boolean): Drawer {
  return (ctx, rng) => {
    ground(ctx, rng, 52, 92, 40);
    const claw = (side: number) => {
      const open = chomp ? 14 : 4;
      const cx = 50 + side * 34;
      const cy = 58;
      const shell: Pt[] = [
        { x: cx, y: cy - 6 },
        { x: cx + side * 16, y: cy - 16 - open * 0.3 },
        { x: cx + side * 28, y: cy - 8 - open },
        { x: cx + side * 24, y: cy + 2 },
        { x: cx + side * 30, y: cy + 8 + open },
        { x: cx + side * 16, y: cy + 14 },
        { x: cx + side * 4, y: cy + 6 },
      ];
      shape(ctx, shell, rng, { fill: PAL.crab, lw: 3, sketch: false, step: 7 });
      line(
        ctx,
        [
          { x: cx + side * 18, y: cy - 4 },
          { x: cx + side * 26, y: cy + 1 },
        ],
        rng,
        2.2,
      );
    };
    claw(-1);
    claw(1);
    for (const lx of [30, 44, 60, 74]) {
      const swing = chomp ? 0 : lx % 20 === 0 ? 4 : -3;
      line(ctx, [{ x: lx, y: 70 }, { x: lx + swing, y: 84 }, { x: lx + swing - 4, y: 90 }], rng, 3.2);
    }
    const body = ellipsePts(50, 58, 32, 22, 24);
    shape(ctx, body, rng, { fill: PAL.crab, lw: 3.4 });
    hatch(ctx, ellipsePts(50, 66, 28, 12, 16), rng, PAL.crabDark, 5, 1.2, 0.4);
    shape(ctx, ellipsePts(42, 48, 16, 7, 12), rng, { fill: PAL.crabHi, stroke: 'none' });
    line(ctx, [{ x: 34, y: 52 }, { x: 66, y: 54 }], rng, 2, INK);
    const stalk = (x: number) => {
      line(ctx, [{ x, y: 44 }, { x: x - 2, y: 30 }], rng, 3);
      eye(ctx, rng, x - 3, 26, 5.4, -0.6, 0, 0.55);
    };
    stalk(40);
    stalk(62);
    if (chomp) {
      const mouth: Pt[] = [
        { x: 40, y: 64 },
        { x: 60, y: 64 },
        { x: 56, y: 74 },
        { x: 44, y: 74 },
      ];
      shape(ctx, mouth, rng, { fill: PAL.mouth, lw: 2.2, sketch: false, step: 5 });
    } else {
      line(ctx, [{ x: 40, y: 66 }, { x: 60, y: 66 }], rng, 2.6);
    }
  };
}

const drawMissiler: Drawer = (ctx, rng) => {
  ground(ctx, rng, 50, 90, 40);
  const pad = ellipsePts(50, 78, 36, 14, 18, rng, 0.25);
  shape(ctx, pad, rng, { fill: PAL.yellow, lw: 2.6 });
  brickBlock(ctx, rng, 16, 48, 52, 28, 7, { front: PAL.blue, top: PAL.blueTop, side: PAL.blueSide }, 2);
  const tube: Pt[] = [
    { x: 34, y: 52 },
    { x: 46, y: 18 },
    { x: 64, y: 16 },
    { x: 58, y: 50 },
  ];
  shape(ctx, tube, rng, { fill: PAL.orange, lw: 3 });
  hatch(ctx, rectPts(44, 28, 16, 22), rng, PAL.orangeDark, 4, 1, 0.35);
  shape(ctx, ellipsePts(54, 16, 10, 6, 10), rng, { fill: PAL.yellowHi, lw: 2.2, sketch: false });
  shape(ctx, ellipsePts(58, 12, 4, 3, 8), rng, { fill: '#fffdf7', stroke: 'none' });
  eye(ctx, rng, 30, 60, 4.4, 0.5, -0.2, 0.5);
  eye(ctx, rng, 46, 60, 4.4, 0.5, -0.2, 0.5);
  line(ctx, [{ x: 22, y: 70 }, { x: 14, y: 78 }], rng, 2.4, PAL.yellow);
  line(ctx, [{ x: 78, y: 68 }, { x: 88, y: 78 }], rng, 2.4, PAL.yellow);
};

const drawSticky: Drawer = (ctx, rng) => {
  ground(ctx, rng, 50, 90, 42);
  brickBlock(ctx, rng, 14, 36, 64, 46, 8, { front: PAL.red, top: PAL.redTop, side: PAL.redSide }, 3);
  mortar(ctx, rng, 14, 36, 64, 46, 2);
  const drip = (x: number, y: number) => {
    shape(ctx, ellipsePts(x, y, 8, 12, 12), rng, { fill: PAL.yellow, lw: 2.2, sketch: false });
    shape(ctx, ellipsePts(x, y + 10, 5, 5, 8), rng, { fill: PAL.yellowHi, lw: 1.8, sketch: false });
  };
  drip(22, 70);
  drip(74, 66);
  shape(ctx, ellipsePts(50, 84, 28, 10, 14), rng, { fill: PAL.yellow, lw: 2.2, sketch: false });
  eye(ctx, rng, 38, 54, 6, -0.2, 0, 0.45);
  eye(ctx, rng, 58, 54, 6, -0.2, 0, 0.45);
};

function drawSpikeWall(damage: number): Drawer {
  return (ctx, rng) => {
    ground(ctx, rng, 46, 90, 42);
    const x = 8;
    const y = 24;
    const w = 60;
    const h = 62;
    brickBlock(ctx, rng, x, y, w, h, 8, { front: PAL.red, top: PAL.redTop, side: PAL.redSide }, 3);
    mortar(ctx, rng, x, y, w, h, 3);
    const nail = (ny: number, len: number) => {
      shape(
        ctx,
        [
          { x: x + w - 2, y: ny - 7 },
          { x: x + w + len, y: ny },
          { x: x + w - 2, y: ny + 7 },
        ],
        rng,
        { fill: PAL.slateHi, lw: 2.3, sketch: false },
      );
      shape(ctx, ellipsePts(x + w + len, ny, 3.4, 3.4, 8), rng, { fill: PAL.yellow, lw: 1.6, sketch: false });
    };
    nail(40, 20);
    nail(56, 24);
    nail(72, 18);
    if (damage >= 1) {
      crack(ctx, rng, 18, 30, 28);
      crack(ctx, rng, 52, 48, 22);
    }
    if (damage >= 2) {
      crack(ctx, rng, 34, 28, 40);
      crack(ctx, rng, 16, 70, 18);
    }
    const worried = damage >= 2;
    eye(ctx, rng, 30, 52, 7, worried ? 0.2 : 0.7, worried ? -0.4 : 0, worried ? 0.35 : 0.48);
    eye(ctx, rng, 50, 52, 7, worried ? 0.2 : 0.7, worried ? -0.4 : 0, worried ? 0.35 : 0.48);
    if (worried) {
      line(ctx, [{ x: 22, y: 40 }, { x: 36, y: 43 }], rng, 2.2);
      line(ctx, [{ x: 58, y: 40 }, { x: 44, y: 43 }], rng, 2.2);
    } else {
      line(
        ctx,
        [
          { x: 28, y: 64 },
          { x: 36, y: 68 },
          { x: 44, y: 64 },
          { x: 52, y: 68 },
        ],
        rng,
        2.2,
      );
    }
  };
}

const drawTwin: Drawer = (ctx, rng) => {
  ground(ctx, rng, 50, 90, 42);
  brickBlock(ctx, rng, 8, 56, 78, 28, 7, { front: PAL.blue, top: PAL.blueTop, side: PAL.blueSide }, 4);
  const barrel = (x: number) => {
    shape(ctx, rectPts(x, 30, 22, 16, 3), rng, { fill: PAL.gray, lw: 2.6 });
    shape(ctx, rectPts(x + 16, 27, 8, 22, 2), rng, { fill: PAL.grayDark, lw: 2.4 });
    shape(ctx, ellipsePts(x + 24, 38, 3, 6, 8), rng, { fill: INK, lw: 1.6, sketch: false });
  };
  barrel(18);
  barrel(52);
  eye(ctx, rng, 36, 68, 4.2, 0.4, 0, 0.5);
  eye(ctx, rng, 62, 68, 4.2, 0.4, 0, 0.5);
  shape(ctx, ellipsePts(28, 24, 4, 4, 8), rng, { fill: PAL.yellow, lw: 1.8, sketch: false });
  shape(ctx, ellipsePts(70, 22, 4, 4, 8), rng, { fill: PAL.yellow, lw: 1.8, sketch: false });
};

const drawWisp: Drawer = (ctx, rng) => {
  ground(ctx, rng, 50, 92, 28);
  const body: Pt[] = [];
  for (let i = 0; i <= 14; i++) {
    const a = Math.PI + (i / 14) * Math.PI;
    const wob = 1 + (i % 3) * 0.04;
    body.push({ x: 50 + Math.cos(a) * 28 * wob, y: 58 + Math.sin(a) * 26 });
  }
  body.push({ x: 78, y: 78 }, { x: 70, y: 88 }, { x: 60, y: 76 }, { x: 50, y: 90 }, { x: 40, y: 76 }, { x: 30, y: 86 }, { x: 22, y: 74 });
  shape(ctx, body, rng, { fill: PAL.mist, lw: 3.2 });
  hatch(ctx, ellipsePts(58, 62, 16, 14, 12), rng, PAL.mistDark, 4, 1, 0.35);
  eye(ctx, rng, 40, 52, 7, -0.3, 0, 0.45);
  eye(ctx, rng, 60, 52, 7, -0.3, 0, 0.45);
  shape(ctx, ellipsePts(50, 66, 6, 4, 8), rng, { fill: '#fffdf7', stroke: 'none' });
};

const drawSkitter: Drawer = (ctx, rng) => {
  ground(ctx, rng, 50, 92, 34);
  for (const [lx, side] of [
    [28, -1],
    [40, -1],
    [62, 1],
    [74, 1],
  ] as const) {
    line(ctx, [{ x: lx, y: 62 }, { x: lx + side * 14, y: 74 }, { x: lx + side * 18, y: 88 }], rng, 2.8, INK);
  }
  const body = ellipsePts(50, 58, 30, 16, 18);
  shape(ctx, body, rng, { fill: PAL.nightBug, lw: 3.2 });
  hatch(ctx, ellipsePts(56, 64, 18, 8, 10), rng, '#3d4d88', 4, 1, 0.4);
  shape(ctx, ellipsePts(34, 52, 12, 10, 12), rng, { fill: '#8ea0e0', lw: 2.6 });
  eye(ctx, rng, 30, 50, 5.2, -0.6, 0, 0.55);
  eye(ctx, rng, 42, 48, 4.2, -0.4, 0, 0.5);
  line(ctx, [{ x: 18, y: 50 }, { x: 8, y: 44 }], rng, 2.2);
  line(ctx, [{ x: 18, y: 56 }, { x: 6, y: 58 }], rng, 2.2);
};

function drawFlyingAnt(up: boolean): Drawer {
  return (ctx, rng) => {
    const wingY = up ? 18 : 40;
    const wing = (side: number) => {
      const pts: Pt[] = [
        { x: 50, y: 52 },
        { x: 50 + side * 16, y: wingY },
        { x: 50 + side * 46, y: wingY + (up ? 10 : 6) },
        { x: 50 + side * 38, y: 62 },
        { x: 50 + side * 12, y: 64 },
      ];
      shape(ctx, pts, rng, { fill: PAL.antWing, lw: 2.6, sketch: false, step: 6 });
      line(ctx, [{ x: 50 + side * 8, y: 52 }, { x: 50 + side * 32, y: wingY + 14 }], rng, 1.8, PAL.antWingDeep);
    };
    wing(-1);
    wing(1);
    shape(ctx, ellipsePts(66, 58, 18, 13, 16), rng, { fill: PAL.ant, lw: 3.2 });
    hatch(ctx, ellipsePts(68, 62, 13, 8, 10), rng, '#8a3e18', 4, 1, 0.35);
    shape(ctx, ellipsePts(48, 56, 12, 11, 14), rng, { fill: PAL.antHi, lw: 3 });
    shape(ctx, ellipsePts(30, 54, 12, 11, 12), rng, { fill: PAL.ant, lw: 3 });
    eye(ctx, rng, 26, 52, 4.4, -0.5, 0, 0.55);
    eye(ctx, rng, 36, 51, 4, -0.4, 0, 0.5);
    line(ctx, [{ x: 26, y: 44 }, { x: 18, y: 24 }, { x: 10, y: 16 }], rng, 2.4);
    line(ctx, [{ x: 34, y: 43 }, { x: 38, y: 22 }, { x: 46, y: 12 }], rng, 2.4);
    shape(ctx, ellipsePts(10, 15, 3.2, 3.2, 6), rng, { fill: PAL.yellow, lw: 1.5, sketch: false });
    shape(ctx, ellipsePts(46, 11, 3.2, 3.2, 6), rng, { fill: PAL.yellow, lw: 1.5, sketch: false });
    line(ctx, [{ x: 40, y: 66 }, { x: 32, y: 78 }], rng, 2.2);
    line(ctx, [{ x: 52, y: 68 }, { x: 50, y: 80 }], rng, 2.2);
    line(ctx, [{ x: 62, y: 68 }, { x: 68, y: 80 }], rng, 2.2);
  };
}

const drawLobber: Drawer = (ctx, rng) => {
  ground(ctx, rng, 48, 89, 40);
  brickBlock(ctx, rng, 12, 58, 62, 28, 8, { front: PAL.orange, top: PAL.orangeHi, side: PAL.orangeDark }, 3);
  shape(ctx, rectPts(28, 42, 10, 22, 2), rng, { fill: PAL.grayDark, lw: 2.4 });
  const arm: Pt[] = [
    { x: 30, y: 46 },
    { x: 38, y: 18 },
    { x: 52, y: 14 },
    { x: 48, y: 28 },
    { x: 40, y: 48 },
  ];
  shape(ctx, arm, rng, { fill: PAL.yellow, lw: 2.8 });
  shape(ctx, ellipsePts(50, 16, 12, 8, 12), rng, { fill: PAL.blue, lw: 2.4, sketch: false });
  shape(ctx, ellipsePts(50, 14, 6, 3.4, 8), rng, { fill: PAL.blueTop, stroke: 'none' });
  brickBlock(ctx, rng, 22, 34, 28, 22, 6, { front: PAL.orange, top: PAL.orangeHi, side: PAL.orangeDark }, 2);
  eye(ctx, rng, 30, 44, 4.2, 0.5, -0.2, 0.5);
  eye(ctx, rng, 42, 44, 4.2, 0.5, -0.2, 0.5);
};

function drawSmacker(punch: boolean): Drawer {
  return (ctx, rng) => {
    ground(ctx, rng, 48, 89, 40);
    brickBlock(ctx, rng, 10, 56, 58, 30, 8, { front: PAL.red, top: PAL.redTop, side: PAL.redSide }, 3);
    const coils = punch ? 2 : 4;
    let y = 58;
    const top = punch ? 50 : 42;
    const step = (y - top) / coils;
    for (let i = 0; i < coils; i++) {
      const left = i % 2 === 0;
      const ny = y - step;
      line(
        ctx,
        [
          { x: 62, y },
          { x: left ? 52 : 72, y: y - step * 0.5 },
          { x: 62, y: ny },
        ],
        rng,
        3.4,
        PAL.grayDark,
        0.4,
      );
      y = ny;
    }
    const gx = punch ? 90 : 70;
    const gy = punch ? 38 : 46;
    shape(ctx, ellipsePts(gx, gy, punch ? 18 : 13, punch ? 14 : 12, 14), rng, { fill: PAL.glove, lw: 3 });
    shape(ctx, ellipsePts(gx - 4, gy - 4, 5, 3.2, 8), rng, { fill: PAL.gloveHi, stroke: 'none' });
    if (punch) {
      line(ctx, [{ x: 62, y: 42 }, { x: 78, y: 40 }], rng, 3.2, PAL.grayDark);
      line(ctx, [{ x: 104, y: 28 }, { x: 114, y: 22 }], rng, 2.4, PAL.yellow);
      line(ctx, [{ x: 108, y: 38 }, { x: 118, y: 38 }], rng, 2.4, PAL.yellow);
      line(ctx, [{ x: 104, y: 48 }, { x: 114, y: 54 }], rng, 2.4, PAL.yellow);
    }
    eye(ctx, rng, 26, 68, 4.4, 0.6, 0, 0.5);
    eye(ctx, rng, 40, 68, 4.4, 0.6, 0, 0.5);
  };
}

const drawMoth: Drawer = (ctx, rng) => {
  const wing = (side: number) => {
    const pts: Pt[] = [
      { x: 50, y: 48 },
      { x: 50 + side * 18, y: 28 },
      { x: 50 + side * 42, y: 36 },
      { x: 50 + side * 36, y: 58 },
      { x: 50 + side * 16, y: 62 },
    ];
    shape(ctx, pts, rng, { fill: PAL.wing, lw: 2.8, sketch: false, step: 7 });
    line(ctx, [{ x: 50 + side * 8, y: 46 }, { x: 50 + side * 30, y: 42 }], rng, 1.8, PAL.wingDeep);
  };
  wing(-1);
  wing(1);
  const shell = ellipsePts(50, 54, 18, 22, 18);
  shape(ctx, shell, rng, { fill: PAL.purple, lw: 3.2 });
  hatch(ctx, ellipsePts(50, 62, 14, 10, 12), rng, PAL.purpleDark, 4, 1, 0.4);
  line(ctx, [{ x: 50, y: 38 }, { x: 50, y: 70 }], rng, 2, INK);
  shape(ctx, ellipsePts(44, 46, 6, 3, 8), rng, { fill: PAL.purpleHi, stroke: 'none' });
  eye(ctx, rng, 44, 50, 4.2, -0.2, 0, 0.5);
  eye(ctx, rng, 56, 50, 4.2, 0.2, 0, 0.5);
  line(ctx, [{ x: 42, y: 30 }, { x: 36, y: 16 }], rng, 2);
  line(ctx, [{ x: 58, y: 30 }, { x: 64, y: 16 }], rng, 2);
  shape(ctx, ellipsePts(36, 14, 3, 3, 6), rng, { fill: PAL.yellow, lw: 1.4, sketch: false });
  shape(ctx, ellipsePts(64, 14, 3, 3, 6), rng, { fill: PAL.yellow, lw: 1.4, sketch: false });
};

const drawMissile: Drawer = (ctx, rng) => {
  shape(ctx, ellipsePts(28, 62, 10, 16, 10), rng, { fill: '#ffb15a', stroke: 'none' });
  shape(ctx, ellipsePts(24, 70, 6, 8, 8), rng, { fill: '#fff3a0', stroke: 'none' });
  const body: Pt[] = [
    { x: 46, y: 18 },
    { x: 62, y: 34 },
    { x: 58, y: 78 },
    { x: 42, y: 78 },
    { x: 38, y: 34 },
  ];
  shape(ctx, body, rng, { fill: PAL.orange, lw: 3 });
  shape(ctx, ellipsePts(50, 30, 8, 10, 10), rng, { fill: PAL.yellowHi, lw: 2, sketch: false });
  const fin = (side: number) => {
    shape(
      ctx,
      [
        { x: 50, y: 58 },
        { x: 50 + side * 22, y: 78 },
        { x: 50 + side * 6, y: 74 },
      ],
      rng,
      { fill: PAL.red, lw: 2.2, sketch: false, step: 6 },
    );
  };
  fin(-1);
  fin(1);
};

const drawIceStud: Drawer = (ctx, rng) => {
  shape(ctx, ellipsePts(50, 50, 40, 40, 20), rng, { fill: '#6ec8ea', lw: 8, sketch: false });
  shape(ctx, ellipsePts(38, 36, 13, 9, 12), rng, { fill: 'rgba(255,255,255,0.85)', stroke: 'none' });
  shape(ctx, ellipsePts(62, 58, 6, 4, 8), rng, { fill: 'rgba(200,242,255,0.7)', stroke: 'none' });
};

const drawIce: Drawer = (ctx, rng) => {
  ground(ctx, rng, 48, 89, 40);
  brickBlock(ctx, rng, 10, 58, 64, 30, 8, { front: PAL.ice, top: PAL.iceTop, side: PAL.iceSide }, 4);
  const crystal: Pt[] = [
    { x: 54, y: 48 },
    { x: 62, y: 22 },
    { x: 78, y: 18 },
    { x: 86, y: 36 },
    { x: 80, y: 50 },
  ];
  shape(ctx, crystal, rng, { fill: PAL.iceTop, lw: 2.8 });
  shape(ctx, ellipsePts(74, 28, 5, 4, 8), rng, { fill: '#fffdf7', stroke: 'none' });
  shape(ctx, rectPts(80, 30, 12, 18, 3), rng, { fill: PAL.iceDeep, lw: 2.6 });
  brickBlock(ctx, rng, 20, 30, 36, 28, 7, { front: PAL.ice, top: PAL.iceTop, side: PAL.iceSide }, 2);
  eye(ctx, rng, 31, 49, 4.6, 0.6, 0, 0.55);
  eye(ctx, rng, 44, 49, 4.6, 0.6, 0, 0.55);
  shape(ctx, ellipsePts(18, 24, 3, 3, 6), rng, { fill: PAL.iceTop, lw: 1.4, sketch: false });
  shape(ctx, ellipsePts(88, 16, 2.6, 2.6, 6), rng, { fill: '#fffdf7', lw: 1.2, sketch: false });
};

function drawLeech(step: number): Drawer {
  return (ctx, rng) => {
    ground(ctx, rng, 52, 90, 38);
    const legs = [34, 50, 66];
    legs.forEach((lx, i) => {
      const swing = (i % 2 === step ? 1 : -1) * 4;
      line(ctx, [{ x: lx, y: 68 }, { x: lx - 3 + swing, y: 80 }, { x: lx - 8 + swing, y: 88 }], rng, 3.2, INK);
    });
    const body = ellipsePts(56, 56, 34, 22, 24);
    shape(ctx, body, rng, { fill: PAL.crust, lw: 3.4 });
    hatch(ctx, ellipsePts(62, 64, 22, 12, 14), rng, PAL.crustDark, 4.5, 1.1, 0.35);
    line(ctx, [{ x: 32, y: 50 }, { x: 48, y: 46 }, { x: 70, y: 52 }, { x: 84, y: 48 }], rng, 3.2, PAL.lava, 0.4);
    line(ctx, [{ x: 36, y: 62 }, { x: 54, y: 66 }, { x: 76, y: 60 }], rng, 2.8, PAL.lavaHi, 0.4);
    shape(ctx, ellipsePts(44, 42, 8, 4, 10), rng, { fill: PAL.crustHi, stroke: 'none' });
    const head = ellipsePts(24, 60, 14, 13, 16);
    shape(ctx, head, rng, { fill: PAL.crustHi, lw: 3.2 });
    eye(ctx, rng, 20, 57, 5.2, -0.6, 0.15, 0.55);
    eye(ctx, rng, 30, 56, 4.4, -0.4, 0.1, 0.5);
    line(ctx, [{ x: 14, y: 68 }, { x: 6, y: 74 }], rng, 2.4, PAL.lava);
    line(ctx, [{ x: 18, y: 72 }, { x: 12, y: 80 }], rng, 2.4, PAL.lavaHi);
    shape(ctx, ellipsePts(78, 40, 4, 6, 8), rng, { fill: PAL.lava, lw: 1.6, sketch: false });
  };
}

const drawHailLobber: Drawer = (ctx, rng) => {
  ground(ctx, rng, 48, 89, 40);
  brickBlock(ctx, rng, 12, 58, 62, 28, 8, { front: PAL.ice, top: PAL.iceTop, side: PAL.iceSide }, 3);
  shape(ctx, rectPts(28, 42, 10, 22, 2), rng, { fill: PAL.iceDeep, lw: 2.4 });
  const arm: Pt[] = [
    { x: 30, y: 46 },
    { x: 38, y: 18 },
    { x: 52, y: 14 },
    { x: 48, y: 28 },
    { x: 40, y: 48 },
  ];
  shape(ctx, arm, rng, { fill: PAL.iceTop, lw: 2.8 });
  shape(ctx, ellipsePts(50, 16, 12, 8, 12), rng, { fill: PAL.ice, lw: 2.4, sketch: false });
  brickBlock(ctx, rng, 22, 34, 28, 22, 6, { front: PAL.orange, top: PAL.orangeHi, side: PAL.orangeDark }, 2);
  eye(ctx, rng, 30, 44, 4.2, 0.5, -0.2, 0.5);
  eye(ctx, rng, 42, 44, 4.2, 0.5, -0.2, 0.5);
};

function drawFrostFist(punch: boolean): Drawer {
  return (ctx, rng) => {
    ground(ctx, rng, 48, 89, 40);
    brickBlock(ctx, rng, 10, 56, 58, 30, 8, { front: PAL.ice, top: PAL.iceTop, side: PAL.iceSide }, 3);
    const gx = punch ? 90 : 70;
    const gy = punch ? 38 : 46;
    shape(ctx, ellipsePts(gx, gy, punch ? 18 : 13, punch ? 14 : 12, 14), rng, { fill: PAL.ice, lw: 3 });
    shape(ctx, ellipsePts(gx - 4, gy - 4, 5, 3.2, 8), rng, { fill: PAL.iceTop, stroke: 'none' });
    brickBlock(ctx, rng, 18, 34, 28, 22, 6, { front: PAL.red, top: PAL.redTop, side: PAL.redSide }, 2);
    eye(ctx, rng, 26, 68, 4.4, 0.6, 0, 0.5);
    eye(ctx, rng, 40, 68, 4.4, 0.6, 0, 0.5);
    if (punch) {
      line(ctx, [{ x: 104, y: 28 }, { x: 114, y: 22 }], rng, 2.4, PAL.iceTop);
      line(ctx, [{ x: 108, y: 38 }, { x: 118, y: 38 }], rng, 2.4, PAL.iceTop);
    }
  };
}

const drawCrashLobber: Drawer = (ctx, rng) => {
  ground(ctx, rng, 48, 89, 40);
  brickBlock(ctx, rng, 12, 58, 62, 28, 8, { front: PAL.orange, top: PAL.orangeHi, side: PAL.orangeDark }, 3);
  shape(ctx, rectPts(28, 42, 10, 22, 2), rng, { fill: PAL.grayDark, lw: 2.4 });
  const arm: Pt[] = [
    { x: 30, y: 46 },
    { x: 40, y: 16 },
    { x: 56, y: 12 },
    { x: 50, y: 28 },
    { x: 40, y: 48 },
  ];
  shape(ctx, arm, rng, { fill: PAL.red, lw: 2.8 });
  shape(ctx, ellipsePts(54, 14, 14, 10, 12), rng, { fill: PAL.glove, lw: 2.6 });
  brickBlock(ctx, rng, 20, 34, 28, 22, 6, { front: PAL.red, top: PAL.redTop, side: PAL.redSide }, 2);
  eye(ctx, rng, 28, 44, 4.2, 0.5, -0.2, 0.5);
  eye(ctx, rng, 40, 44, 4.2, 0.5, -0.2, 0.5);
};

const drawGlacier: Drawer = (ctx, rng) => {
  ground(ctx, rng, 50, 88, 42);
  brickBlock(ctx, rng, 10, 34, 74, 52, 9, { front: PAL.ice, top: PAL.iceTop, side: PAL.iceSide }, 4);
  shape(ctx, ellipsePts(28, 28, 10, 14, 10), rng, { fill: PAL.iceTop, lw: 2.2, sketch: false });
  shape(ctx, ellipsePts(70, 26, 12, 16, 10), rng, { fill: '#e8fbff', lw: 2.2, sketch: false });
  eye(ctx, rng, 36, 56, 8, -0.4, 0, 0.5);
  eye(ctx, rng, 58, 56, 8, -0.4, 0, 0.5);
};

const drawSkyBastion: Drawer = (ctx, rng) => {
  ground(ctx, rng, 50, 90, 42);
  brickBlock(ctx, rng, 8, 48, 74, 38, 8, { front: PAL.red, top: PAL.redTop, side: PAL.redSide }, 4);
  mortar(ctx, rng, 8, 48, 74, 38, 2);
  brickBlock(ctx, rng, 22, 28, 34, 22, 6, { front: PAL.orange, top: PAL.orangeHi, side: PAL.orangeDark }, 2);
  const arm: Pt[] = [
    { x: 48, y: 34 },
    { x: 56, y: 12 },
    { x: 70, y: 10 },
    { x: 64, y: 24 },
    { x: 54, y: 36 },
  ];
  shape(ctx, arm, rng, { fill: PAL.yellow, lw: 2.4 });
  shape(ctx, ellipsePts(68, 12, 10, 7, 10), rng, { fill: PAL.blue, lw: 2.2, sketch: false });
  eye(ctx, rng, 30, 64, 5.2, 0.7, 0, 0.5);
  eye(ctx, rng, 48, 64, 5.2, 0.7, 0, 0.5);
};

function drawFortFist(punch: boolean): Drawer {
  return (ctx, rng) => {
    ground(ctx, rng, 50, 90, 42);
    brickBlock(ctx, rng, 8, 40, 70, 46, 8, { front: PAL.red, top: PAL.redTop, side: PAL.redSide }, 4);
    mortar(ctx, rng, 8, 40, 70, 46, 2);
    const gx = punch ? 92 : 74;
    shape(ctx, ellipsePts(gx, punch ? 36 : 48, punch ? 16 : 12, punch ? 13 : 11, 12), rng, { fill: PAL.glove, lw: 2.8 });
    eye(ctx, rng, 28, 60, 6, 0.5, 0, 0.5);
    eye(ctx, rng, 46, 60, 6, 0.5, 0, 0.5);
  };
}

const drawFrostRepeater: Drawer = (ctx, rng) => {
  ground(ctx, rng, 48, 89, 40);
  brickBlock(ctx, rng, 10, 58, 64, 30, 8, { front: PAL.ice, top: PAL.iceTop, side: PAL.iceSide }, 4);
  shape(ctx, rectPts(50, 34, 36, 14, 3), rng, { fill: PAL.iceDeep, lw: 2.8 });
  shape(ctx, rectPts(82, 31, 10, 20, 3), rng, { fill: PAL.iceSide, lw: 2.6 });
  brickBlock(ctx, rng, 18, 28, 34, 28, 7, { front: PAL.blue, top: PAL.blueTop, side: PAL.blueSide }, 2);
  eye(ctx, rng, 30, 46, 4.4, 0.6, 0, 0.55);
  eye(ctx, rng, 42, 46, 4.4, 0.6, 0, 0.55);
};

const drawSkyRepeater: Drawer = (ctx, rng) => {
  ground(ctx, rng, 48, 89, 40);
  brickBlock(ctx, rng, 10, 58, 64, 30, 8, { front: PAL.blue, top: PAL.blueTop, side: PAL.blueSide }, 4);
  shape(ctx, rectPts(52, 40, 30, 12, 3), rng, { fill: PAL.gray, lw: 2.6 });
  shape(ctx, rectPts(78, 37, 9, 18, 2), rng, { fill: PAL.grayDark, lw: 2.4 });
  const arm: Pt[] = [
    { x: 28, y: 40 },
    { x: 34, y: 16 },
    { x: 48, y: 12 },
    { x: 44, y: 26 },
    { x: 36, y: 42 },
  ];
  shape(ctx, arm, rng, { fill: PAL.orange, lw: 2.4 });
  shape(ctx, ellipsePts(46, 14, 9, 6, 10), rng, { fill: PAL.yellow, lw: 2, sketch: false });
  brickBlock(ctx, rng, 18, 30, 30, 24, 6, { front: PAL.blue, top: PAL.blueTop, side: PAL.blueSide }, 2);
  eye(ctx, rng, 28, 46, 4.2, 0.5, 0, 0.5);
  eye(ctx, rng, 40, 46, 4.2, 0.5, 0, 0.5);
};

function drawBrawler(punch: boolean): Drawer {
  return (ctx, rng) => {
    ground(ctx, rng, 48, 89, 40);
    brickBlock(ctx, rng, 10, 58, 64, 30, 8, { front: PAL.blue, top: PAL.blueTop, side: PAL.blueSide }, 3);
    shape(ctx, rectPts(50, 38, 28, 12, 3), rng, { fill: PAL.gray, lw: 2.4 });
    shape(ctx, rectPts(74, 35, 8, 18, 2), rng, { fill: PAL.grayDark, lw: 2.2 });
    const gx = punch ? 88 : 68;
    shape(ctx, ellipsePts(gx, punch ? 52 : 58, punch ? 14 : 11, punch ? 12 : 10, 12), rng, { fill: PAL.glove, lw: 2.6 });
    brickBlock(ctx, rng, 18, 30, 30, 24, 6, { front: PAL.red, top: PAL.redTop, side: PAL.redSide }, 2);
    eye(ctx, rng, 28, 46, 4.2, 0.5, 0, 0.5);
    eye(ctx, rng, 40, 46, 4.2, 0.5, 0, 0.5);
  };
}

const drawPermafrost: Drawer = (ctx, rng) => {
  const splat = ellipsePts(50, 72, 44, 20, 26, rng, 0.35);
  shape(ctx, splat, rng, { fill: PAL.ice, lw: 3 });
  shape(ctx, ellipsePts(50, 73, 28, 10, 18), rng, { fill: PAL.iceTop, lw: 2, sketch: false });
  shape(ctx, ellipsePts(34, 64, 7, 3, 10), rng, { fill: '#fffdf7', stroke: 'none' });
  shape(ctx, ellipsePts(22, 58, 6, 8, 8), rng, { fill: PAL.iceTop, lw: 1.8, sketch: false });
  shape(ctx, ellipsePts(78, 60, 7, 9, 8), rng, { fill: '#e8fbff', lw: 1.8, sketch: false });
};

const drawGooLobber: Drawer = (ctx, rng) => {
  ground(ctx, rng, 48, 89, 40);
  brickBlock(ctx, rng, 12, 58, 62, 28, 8, { front: PAL.orange, top: PAL.orangeHi, side: PAL.orangeDark }, 3);
  const arm: Pt[] = [
    { x: 30, y: 46 },
    { x: 38, y: 18 },
    { x: 52, y: 14 },
    { x: 48, y: 28 },
    { x: 40, y: 48 },
  ];
  shape(ctx, arm, rng, { fill: PAL.yellow, lw: 2.8 });
  shape(ctx, ellipsePts(50, 16, 12, 8, 12), rng, { fill: PAL.yellow, lw: 2.4, sketch: false });
  shape(ctx, ellipsePts(50, 78, 22, 8, 12), rng, { fill: PAL.yellow, lw: 2, sketch: false });
  brickBlock(ctx, rng, 22, 34, 28, 22, 6, { front: PAL.orange, top: PAL.orangeHi, side: PAL.orangeDark }, 2);
  eye(ctx, rng, 30, 44, 4.2, 0.5, -0.2, 0.5);
  eye(ctx, rng, 42, 44, 4.2, 0.5, -0.2, 0.5);
};

function drawStickySlammer(punch: boolean): Drawer {
  return (ctx, rng) => {
    ground(ctx, rng, 48, 89, 40);
    brickBlock(ctx, rng, 10, 56, 58, 30, 8, { front: PAL.red, top: PAL.redTop, side: PAL.redSide }, 3);
    const gx = punch ? 90 : 70;
    shape(ctx, ellipsePts(gx, punch ? 38 : 46, punch ? 18 : 13, punch ? 14 : 12, 14), rng, { fill: PAL.yellow, lw: 3 });
    shape(ctx, ellipsePts(40, 84, 20, 7, 12), rng, { fill: PAL.yellow, lw: 2, sketch: false });
    eye(ctx, rng, 26, 68, 4.4, 0.6, 0, 0.5);
    eye(ctx, rng, 40, 68, 4.4, 0.6, 0, 0.5);
  };
}

const drawBlizzard: Drawer = (ctx, rng) => {
  ground(ctx, rng, 50, 90, 42);
  brickBlock(ctx, rng, 8, 56, 78, 28, 7, { front: PAL.ice, top: PAL.iceTop, side: PAL.iceSide }, 4);
  const barrel = (x: number) => {
    shape(ctx, rectPts(x, 30, 22, 16, 3), rng, { fill: PAL.iceDeep, lw: 2.6 });
    shape(ctx, rectPts(x + 16, 27, 8, 22, 2), rng, { fill: PAL.iceSide, lw: 2.4 });
  };
  barrel(18);
  barrel(52);
  eye(ctx, rng, 36, 68, 4.2, 0.4, 0, 0.5);
  eye(ctx, rng, 62, 68, 4.2, 0.4, 0, 0.5);
};

const drawTwinLobber: Drawer = (ctx, rng) => {
  ground(ctx, rng, 50, 90, 42);
  brickBlock(ctx, rng, 8, 58, 78, 28, 7, { front: PAL.orange, top: PAL.orangeHi, side: PAL.orangeDark }, 4);
  const arm = (x: number) => {
    shape(
      ctx,
      [
        { x, y: 48 },
        { x: x + 6, y: 20 },
        { x: x + 18, y: 16 },
        { x: x + 14, y: 30 },
        { x: x + 8, y: 50 },
      ],
      rng,
      { fill: PAL.yellow, lw: 2.4 },
    );
    shape(ctx, ellipsePts(x + 16, 16, 9, 6, 10), rng, { fill: PAL.blue, lw: 2, sketch: false });
  };
  arm(16);
  arm(50);
  eye(ctx, rng, 36, 70, 4.2, 0.4, 0, 0.5);
  eye(ctx, rng, 60, 70, 4.2, 0.4, 0, 0.5);
};

function drawMegaSmacker(punch: boolean): Drawer {
  return (ctx, rng) => {
    ground(ctx, rng, 50, 90, 42);
    brickBlock(ctx, rng, 8, 54, 70, 32, 8, { front: PAL.red, top: PAL.redTop, side: PAL.redSide }, 4);
    const left = punch ? 18 : 28;
    const right = punch ? 92 : 78;
    shape(ctx, ellipsePts(left, punch ? 40 : 48, punch ? 16 : 12, punch ? 13 : 11, 12), rng, { fill: PAL.glove, lw: 2.8 });
    shape(ctx, ellipsePts(right, punch ? 36 : 46, punch ? 18 : 13, punch ? 14 : 12, 12), rng, { fill: PAL.glove, lw: 3 });
    eye(ctx, rng, 32, 66, 4.6, 0.5, 0, 0.5);
    eye(ctx, rng, 50, 66, 4.6, 0.5, 0, 0.5);
  };
}

function spikeNub(ctx: CanvasRenderingContext2D, rng: Rng, x: number, y: number, h: number) {
  shape(
    ctx,
    [
      { x: x - 5, y },
      { x, y: y - h },
      { x: x + 5, y },
    ],
    rng,
    { fill: PAL.steelHi, lw: 1.8, sketch: false },
  );
  shape(ctx, ellipsePts(x, y - h, 2.2, 2.2, 6), rng, { fill: PAL.crimson, lw: 1.2, sketch: false });
}

const drawSpikeBrick: Drawer = (ctx, rng) => {
  const plate = rectPts(8, 58, 84, 28, 4);
  shape(ctx, plate, rng, { fill: PAL.steel, lw: 3 });
  hatch(ctx, rectPts(10, 72, 80, 12, 3), rng, PAL.steelDark, 4, 1, 0.28);
  for (const x of [22, 38, 54, 70]) stud(ctx, rng, x, 62, 5, PAL.steelHi, PAL.steel);
  spikeNub(ctx, rng, 24, 60, 22);
  spikeNub(ctx, rng, 40, 58, 28);
  spikeNub(ctx, rng, 56, 58, 26);
  spikeNub(ctx, rng, 72, 60, 20);
  eye(ctx, rng, 40, 74, 4.2, 0.3, 0, 0.5);
  eye(ctx, rng, 56, 74, 4.2, 0.3, 0, 0.5);
  shape(ctx, ellipsePts(78, 52, 3, 3, 6), rng, { fill: '#fffdf7', stroke: 'none' });
};

const drawThornFort: Drawer = (ctx, rng) => {
  ground(ctx, rng, 48, 90, 42);
  brickBlock(ctx, rng, 10, 30, 68, 54, 8, { front: PAL.steel, top: PAL.steelHi, side: PAL.steelDark }, 3);
  mortar(ctx, rng, 10, 30, 68, 54, 3);
  spikeNub(ctx, rng, 22, 32, 18);
  spikeNub(ctx, rng, 40, 28, 22);
  spikeNub(ctx, rng, 58, 30, 18);
  const nail = (ny: number, len: number) => {
    shape(
      ctx,
      [
        { x: 76, y: ny - 6 },
        { x: 76 + len, y: ny },
        { x: 76, y: ny + 6 },
      ],
      rng,
      { fill: PAL.steelHi, lw: 2.1, sketch: false },
    );
  };
  nail(44, 18);
  nail(60, 22);
  nail(74, 16);
  eye(ctx, rng, 34, 56, 6.2, 0.5, 0, 0.48);
  eye(ctx, rng, 52, 56, 6.2, 0.5, 0, 0.48);
};

const drawQuillShooter: Drawer = (ctx, rng) => {
  ground(ctx, rng, 48, 89, 40);
  brickBlock(ctx, rng, 10, 58, 64, 30, 8, { front: PAL.steel, top: PAL.steelHi, side: PAL.steelDark }, 4);
  shape(ctx, rectPts(50, 36, 32, 14, 3), rng, { fill: PAL.crimson, lw: 2.6 });
  shape(ctx, rectPts(78, 33, 10, 20, 2), rng, { fill: PAL.steelDark, lw: 2.4 });
  spikeNub(ctx, rng, 86, 36, 12);
  brickBlock(ctx, rng, 20, 30, 36, 28, 7, { front: PAL.steel, top: PAL.steelHi, side: PAL.steelDark }, 2);
  eye(ctx, rng, 31, 49, 4.6, 0.6, 0, 0.55);
  eye(ctx, rng, 44, 49, 4.6, 0.6, 0, 0.55);
};

const drawBurrLobber: Drawer = (ctx, rng) => {
  ground(ctx, rng, 48, 89, 40);
  brickBlock(ctx, rng, 12, 58, 62, 28, 8, { front: PAL.steel, top: PAL.steelHi, side: PAL.steelDark }, 3);
  shape(ctx, rectPts(28, 42, 10, 22, 2), rng, { fill: PAL.steelDark, lw: 2.4 });
  const arm: Pt[] = [
    { x: 30, y: 46 },
    { x: 38, y: 18 },
    { x: 52, y: 14 },
    { x: 48, y: 28 },
    { x: 40, y: 48 },
  ];
  shape(ctx, arm, rng, { fill: PAL.crimson, lw: 2.8 });
  shape(ctx, ellipsePts(50, 16, 12, 10, 12), rng, { fill: PAL.steelHi, lw: 2.4, sketch: false });
  spikeNub(ctx, rng, 50, 16, 10);
  brickBlock(ctx, rng, 22, 34, 28, 22, 6, { front: PAL.crimson, top: PAL.redTop, side: PAL.redSide }, 2);
  eye(ctx, rng, 30, 44, 4.2, 0.5, -0.2, 0.5);
  eye(ctx, rng, 42, 44, 4.2, 0.5, -0.2, 0.5);
};

function drawSpikedFist(punch: boolean): Drawer {
  return (ctx, rng) => {
    ground(ctx, rng, 48, 89, 40);
    brickBlock(ctx, rng, 10, 56, 58, 30, 8, { front: PAL.steel, top: PAL.steelHi, side: PAL.steelDark }, 3);
    const gx = punch ? 90 : 70;
    const gy = punch ? 38 : 46;
    shape(ctx, ellipsePts(gx, gy, punch ? 18 : 13, punch ? 14 : 12, 14), rng, { fill: PAL.crimson, lw: 3 });
    spikeNub(ctx, rng, gx, gy - 8, 12);
    spikeNub(ctx, rng, gx + 8, gy, 10);
    eye(ctx, rng, 26, 68, 4.4, 0.6, 0, 0.5);
    eye(ctx, rng, 40, 68, 4.4, 0.6, 0, 0.5);
  };
}

const drawIcicleSpike: Drawer = (ctx, rng) => {
  ground(ctx, rng, 48, 89, 40);
  brickBlock(ctx, rng, 10, 58, 64, 30, 8, { front: PAL.ice, top: PAL.iceTop, side: PAL.iceSide }, 4);
  const shard: Pt[] = [
    { x: 52, y: 48 },
    { x: 60, y: 16 },
    { x: 74, y: 12 },
    { x: 84, y: 34 },
    { x: 76, y: 50 },
  ];
  shape(ctx, shard, rng, { fill: PAL.iceTop, lw: 2.8 });
  spikeNub(ctx, rng, 78, 22, 10);
  brickBlock(ctx, rng, 20, 30, 36, 28, 7, { front: PAL.steel, top: PAL.steelHi, side: PAL.steelDark }, 2);
  eye(ctx, rng, 31, 49, 4.6, 0.6, 0, 0.55);
  eye(ctx, rng, 44, 49, 4.6, 0.6, 0, 0.55);
};

const drawRazorGoo: Drawer = (ctx, rng) => {
  const splat = ellipsePts(50, 72, 44, 20, 26, rng, 0.35);
  shape(ctx, splat, rng, { fill: PAL.yellow, lw: 3 });
  shape(ctx, ellipsePts(50, 73, 28, 10, 18), rng, { fill: PAL.yellowHi, lw: 2, sketch: false });
  spikeNub(ctx, rng, 32, 70, 16);
  spikeNub(ctx, rng, 50, 66, 20);
  spikeNub(ctx, rng, 68, 70, 16);
  eye(ctx, rng, 42, 76, 3.6, 0.2, 0, 0.5);
  eye(ctx, rng, 56, 76, 3.6, 0.2, 0, 0.5);
};

const drawMegaSpikes: Drawer = (ctx, rng) => {
  const plate = rectPts(6, 56, 88, 32, 4);
  shape(ctx, plate, rng, { fill: PAL.steelDark, lw: 3 });
  hatch(ctx, rectPts(8, 72, 84, 14, 3), rng, INK, 4, 1, 0.22);
  for (const [x, h] of [
    [18, 20],
    [30, 28],
    [42, 32],
    [54, 30],
    [66, 26],
    [78, 20],
  ] as const) {
    spikeNub(ctx, rng, x, 60, h);
  }
  eye(ctx, rng, 40, 76, 4, 0.2, 0, 0.5);
  eye(ctx, rng, 56, 76, 4, 0.2, 0, 0.5);
};

function drawBumble(up: boolean): Drawer {
  return (ctx, rng) => {
    const wingY = up ? 16 : 38;
    const wing = (side: number) => {
      shape(
        ctx,
        [
          { x: 50, y: 50 },
          { x: 50 + side * 14, y: wingY },
          { x: 50 + side * 40, y: wingY + 8 },
          { x: 50 + side * 28, y: 60 },
        ],
        rng,
        { fill: '#f4fbff', lw: 2.4, sketch: false, step: 6 },
      );
    };
    wing(-1);
    wing(1);
    shape(ctx, ellipsePts(54, 58, 28, 22, 20), rng, { fill: PAL.bee, lw: 3.4 });
    hatch(ctx, ellipsePts(58, 64, 18, 12, 12), rng, PAL.beeDark, 4, 1, 0.25);
    line(ctx, [{ x: 36, y: 48 }, { x: 72, y: 48 }], rng, 5, PAL.beeDark, 0.2);
    line(ctx, [{ x: 34, y: 62 }, { x: 74, y: 62 }], rng, 5, PAL.beeDark, 0.2);
    shape(ctx, ellipsePts(30, 56, 14, 13, 14), rng, { fill: PAL.beeHi, lw: 3 });
    eye(ctx, rng, 26, 54, 5, -0.5, 0, 0.55);
    eye(ctx, rng, 36, 53, 4.4, -0.4, 0, 0.5);
    line(ctx, [{ x: 24, y: 44 }, { x: 16, y: 26 }], rng, 2.2);
    line(ctx, [{ x: 34, y: 43 }, { x: 40, y: 24 }], rng, 2.2);
    shape(ctx, ellipsePts(16, 24, 3, 3, 6), rng, { fill: PAL.crimson, lw: 1.4, sketch: false });
    shape(ctx, ellipsePts(40, 22, 3, 3, 6), rng, { fill: PAL.crimson, lw: 1.4, sketch: false });
    shape(ctx, ellipsePts(78, 58, 6, 4, 8), rng, { fill: PAL.beeDark, lw: 1.6, sketch: false });
  };
}

const drawStink: Drawer = (ctx, rng) => {
  ground(ctx, rng, 50, 92, 36);
  for (const [lx, side] of [
    [30, -1],
    [44, -1],
    [60, 1],
    [74, 1],
  ] as const) {
    line(ctx, [{ x: lx, y: 66 }, { x: lx + side * 12, y: 78 }, { x: lx + side * 16, y: 88 }], rng, 2.8, INK);
  }
  shape(ctx, ellipsePts(52, 58, 32, 22, 20), rng, { fill: PAL.stink, lw: 3.4 });
  hatch(ctx, ellipsePts(58, 64, 18, 12, 12), rng, PAL.stinkDark, 4, 1, 0.35);
  shape(ctx, ellipsePts(52, 50, 22, 12, 14), rng, { fill: PAL.stinkPurp, lw: 2.6 });
  shape(ctx, ellipsePts(28, 58, 12, 11, 12), rng, { fill: PAL.stink, lw: 3 });
  eye(ctx, rng, 24, 56, 4.6, -0.5, 0, 0.55);
  eye(ctx, rng, 34, 55, 4, -0.4, 0, 0.5);
  shape(ctx, ellipsePts(70, 42, 8, 6, 10), rng, { fill: '#b6e08a', lw: 1.8, sketch: false });
};

function drawFlea(up: boolean): Drawer {
  return (ctx, rng) => {
    ground(ctx, rng, 50, 92, 22);
    const hop = up ? -6 : 0;
    line(ctx, [{ x: 38, y: 70 + hop }, { x: 28, y: 86 }], rng, 2.6, INK);
    line(ctx, [{ x: 62, y: 70 + hop }, { x: 74, y: 86 }], rng, 2.6, INK);
    shape(ctx, ellipsePts(50, 62 + hop, 18, 16, 16), rng, { fill: PAL.flea, lw: 3 });
    hatch(ctx, ellipsePts(54, 66 + hop, 10, 8, 10), rng, PAL.fleaDark, 3.5, 1, 0.35);
    shape(ctx, ellipsePts(36, 58 + hop, 10, 9, 12), rng, { fill: PAL.fleaHi, lw: 2.6 });
    eye(ctx, rng, 32, 56 + hop, 3.8, -0.5, 0, 0.55);
    eye(ctx, rng, 40, 55 + hop, 3.4, -0.4, 0, 0.5);
    line(ctx, [{ x: 30, y: 50 + hop }, { x: 24, y: 40 + hop }], rng, 2);
  };
}

const drawQuillStud: Drawer = (ctx, rng) => {
  shape(
    ctx,
    [
      { x: 18, y: 50 },
      { x: 78, y: 38 },
      { x: 86, y: 50 },
      { x: 78, y: 62 },
    ],
    rng,
    { fill: PAL.steelHi, lw: 3, sketch: false },
  );
  shape(ctx, ellipsePts(28, 50, 10, 10, 10), rng, { fill: PAL.crimson, lw: 2, sketch: false });
};

const drawBurrStud: Drawer = (ctx, rng) => {
  shape(ctx, ellipsePts(50, 50, 28, 28, 16), rng, { fill: PAL.steel, lw: 3 });
  spikeNub(ctx, rng, 50, 36, 16);
  spikeNub(ctx, rng, 34, 50, 12);
  spikeNub(ctx, rng, 66, 50, 12);
  spikeNub(ctx, rng, 50, 68, 12);
  eye(ctx, rng, 44, 50, 3.4, 0.2, 0, 0.5);
  eye(ctx, rng, 56, 50, 3.4, 0.2, 0, 0.5);
};

function drawKingCrab(chomp: boolean): Drawer {
  return (ctx, rng) => {
    ground(ctx, rng, 50, 94, 44);
    const claw = (side: number) => {
      const open = chomp ? 16 : 5;
      const cx = 50 + side * 36;
      const cy = 60;
      const shell: Pt[] = [
        { x: cx, y: cy - 8 },
        { x: cx + side * 18, y: cy - 20 - open * 0.3 },
        { x: cx + side * 32, y: cy - 10 - open },
        { x: cx + side * 26, y: cy + 4 },
        { x: cx + side * 34, y: cy + 12 + open },
        { x: cx + side * 16, y: cy + 18 },
        { x: cx + side * 4, y: cy + 8 },
      ];
      shape(ctx, shell, rng, { fill: PAL.crimson, lw: 3.2, sketch: false, step: 7 });
    };
    claw(-1);
    claw(1);
    for (const lx of [26, 40, 58, 74]) {
      const swing = chomp ? 0 : lx % 20 === 0 ? 5 : -4;
      line(ctx, [{ x: lx, y: 74 }, { x: lx + swing, y: 88 }, { x: lx + swing - 4, y: 94 }], rng, 3.4);
    }
    shape(ctx, ellipsePts(50, 60, 36, 26, 24), rng, { fill: PAL.crimson, lw: 3.6 });
    hatch(ctx, ellipsePts(50, 68, 30, 14, 16), rng, PAL.crabDark, 5, 1.2, 0.42);
    line(ctx, [{ x: 28, y: 52 }, { x: 40, y: 70 }, { x: 52, y: 50 }, { x: 66, y: 72 }], rng, 2.4, PAL.lavaHi, 0.45);
    shape(ctx, ellipsePts(40, 48, 16, 8, 12), rng, { fill: PAL.crabHi, stroke: 'none' });
    const crown: Pt[] = [
      { x: 36, y: 34 },
      { x: 40, y: 18 },
      { x: 46, y: 30 },
      { x: 50, y: 12 },
      { x: 54, y: 30 },
      { x: 60, y: 18 },
      { x: 64, y: 34 },
    ];
    shape(ctx, crown, rng, { fill: PAL.yellow, lw: 2.4, sketch: false, step: 5 });
    shape(ctx, ellipsePts(50, 16, 3.2, 3.2, 8), rng, { fill: PAL.iceTop, lw: 1.4, sketch: false });
    const stalk = (x: number) => {
      line(ctx, [{ x, y: 44 }, { x: x - 2, y: 32 }], rng, 3);
      eye(ctx, rng, x - 3, 28, 5.6, -0.6, 0, 0.55);
    };
    stalk(38);
    stalk(64);
    if (chomp) {
      shape(
        ctx,
        [
          { x: 38, y: 66 },
          { x: 62, y: 66 },
          { x: 56, y: 78 },
          { x: 44, y: 78 },
        ],
        rng,
        { fill: PAL.mouth, lw: 2.2, sketch: false, step: 5 },
      );
    } else {
      line(ctx, [{ x: 38, y: 68 }, { x: 62, y: 68 }], rng, 2.6);
    }
  };
}

function drawSkyHornet(up: boolean): Drawer {
  return (ctx, rng) => {
    const wingY = up ? 10 : 34;
    const wing = (side: number) => {
      shape(
        ctx,
        [
          { x: 50, y: 48 },
          { x: 50 + side * 16, y: wingY },
          { x: 50 + side * 46, y: wingY + 10 },
          { x: 50 + side * 30, y: 62 },
        ],
        rng,
        { fill: '#f4fbff', lw: 2.4, sketch: false, step: 6 },
      );
    };
    wing(-1);
    wing(1);
    shape(ctx, ellipsePts(56, 58, 32, 22, 20), rng, { fill: PAL.bee, lw: 3.4 });
    line(ctx, [{ x: 34, y: 48 }, { x: 78, y: 48 }], rng, 6, PAL.beeDark, 0.2);
    line(ctx, [{ x: 32, y: 62 }, { x: 80, y: 62 }], rng, 6, PAL.beeDark, 0.2);
    shape(ctx, ellipsePts(28, 56, 16, 14, 14), rng, { fill: PAL.beeHi, lw: 3 });
    eye(ctx, rng, 24, 54, 5.2, -0.5, 0, 0.55);
    eye(ctx, rng, 36, 53, 4.6, -0.4, 0, 0.5);
    line(ctx, [{ x: 22, y: 44 }, { x: 12, y: 22 }], rng, 2.4);
    line(ctx, [{ x: 34, y: 42 }, { x: 42, y: 20 }], rng, 2.4);
    shape(ctx, ellipsePts(12, 20, 3.4, 3.4, 6), rng, { fill: PAL.crimson, lw: 1.4, sketch: false });
    shape(ctx, ellipsePts(42, 18, 3.4, 3.4, 6), rng, { fill: PAL.crimson, lw: 1.4, sketch: false });
    const horn: Pt[] = [
      { x: 70, y: 40 },
      { x: 92, y: 28 },
      { x: 78, y: 50 },
    ];
    shape(ctx, horn, rng, { fill: PAL.orange, lw: 2.2, sketch: false });
    line(ctx, [{ x: 84, y: 58 }, { x: 96, y: 64 }], rng, 2.6, PAL.beeDark);
  };
}

function drawMagmaQueen(step: number): Drawer {
  return (ctx, rng) => {
    ground(ctx, rng, 52, 92, 42);
    const legs = [30, 48, 66];
    legs.forEach((lx, i) => {
      const swing = (i % 2 === step ? 1 : -1) * 5;
      line(ctx, [{ x: lx, y: 70 }, { x: lx - 3 + swing, y: 82 }, { x: lx - 8 + swing, y: 90 }], rng, 3.4, INK);
    });
    shape(ctx, ellipsePts(58, 56, 38, 24, 24), rng, { fill: PAL.crust, lw: 3.6 });
    hatch(ctx, ellipsePts(64, 64, 24, 13, 14), rng, PAL.crustDark, 4.5, 1.1, 0.35);
    line(ctx, [{ x: 30, y: 48 }, { x: 50, y: 44 }, { x: 74, y: 52 }, { x: 88, y: 46 }], rng, 3.4, PAL.lava, 0.4);
    line(ctx, [{ x: 34, y: 62 }, { x: 56, y: 68 }, { x: 80, y: 60 }], rng, 3, PAL.lavaHi, 0.4);
    const crown: Pt[] = [
      { x: 40, y: 34 },
      { x: 44, y: 16 },
      { x: 52, y: 30 },
      { x: 58, y: 10 },
      { x: 64, y: 30 },
      { x: 72, y: 16 },
      { x: 76, y: 34 },
    ];
    shape(ctx, crown, rng, { fill: PAL.lavaHi, lw: 2.4, sketch: false, step: 5 });
    const head = ellipsePts(22, 60, 16, 14, 16);
    shape(ctx, head, rng, { fill: PAL.crustHi, lw: 3.2 });
    eye(ctx, rng, 18, 57, 5.4, -0.6, 0.15, 0.55);
    eye(ctx, rng, 28, 56, 4.6, -0.4, 0.1, 0.5);
    line(ctx, [{ x: 12, y: 68 }, { x: 4, y: 76 }], rng, 2.6, PAL.lava);
    shape(ctx, ellipsePts(82, 38, 5, 7, 8), rng, { fill: PAL.lava, lw: 1.6, sketch: false });
  };
}

function drawSapBeetle(step: number): Drawer {
  return (ctx, rng) => {
    ground(ctx, rng, 50, 92, 34);
    for (const [lx, side] of [
      [32, -1],
      [46, -1],
      [58, 1],
      [72, 1],
    ] as const) {
      const swing = step === 0 ? side * 3 : -side * 3;
      line(ctx, [{ x: lx, y: 66 }, { x: lx + swing, y: 80 }, { x: lx + swing - 3, y: 88 }], rng, 2.8, INK);
    }
    shape(ctx, ellipsePts(52, 56, 30, 22, 20), rng, { fill: PAL.purple, lw: 3.4 });
    hatch(ctx, ellipsePts(58, 62, 18, 12, 12), rng, PAL.purpleDark, 4, 1, 0.35);
    shape(ctx, ellipsePts(50, 48, 20, 10, 12), rng, { fill: PAL.purpleHi, stroke: 'none' });
    line(ctx, [{ x: 36, y: 50 }, { x: 68, y: 52 }], rng, 2.2, PAL.iceTop, 0.5);
    shape(ctx, ellipsePts(28, 56, 12, 11, 12), rng, { fill: PAL.purpleDark, lw: 3 });
    eye(ctx, rng, 24, 54, 4.4, -0.5, 0, 0.55);
    eye(ctx, rng, 34, 53, 3.8, -0.4, 0, 0.5);
    line(ctx, [{ x: 22, y: 46 }, { x: 14, y: 30 }], rng, 2.2, PAL.ice);
    line(ctx, [{ x: 32, y: 44 }, { x: 38, y: 28 }], rng, 2.2, PAL.ice);
    shape(ctx, ellipsePts(14, 28, 3, 3, 6), rng, { fill: PAL.iceTop, lw: 1.3, sketch: false });
    shape(ctx, ellipsePts(38, 26, 3, 3, 6), rng, { fill: PAL.iceTop, lw: 1.3, sketch: false });
  };
}

function coil(ctx: CanvasRenderingContext2D, rng: Rng, x: number, y0: number, y1: number, punch: boolean) {
  const coils = punch ? 2 : 4;
  let y = y0;
  const step = (y0 - y1) / coils;
  for (let i = 0; i < coils; i++) {
    const left = i % 2 === 0;
    const ny = y - step;
    line(
      ctx,
      [
        { x, y },
        { x: left ? x - 10 : x + 10, y: y - step * 0.5 },
        { x, y: ny },
      ],
      rng,
      3.2,
      PAL.grayDark,
      0.4,
    );
    y = ny;
  }
}

const drawGatherer: Drawer = (ctx, rng) => {
  ground(ctx, rng, 50, 90, 38);
  brickBlock(ctx, rng, 16, 50, 58, 34, 8, { front: PAL.gold, top: PAL.goldHi, side: PAL.goldDark }, 3);
  line(ctx, [{ x: 46, y: 50 }, { x: 46, y: 22 }], rng, 3, PAL.steelDark);
  shape(ctx, ellipsePts(46, 18, 14, 8, 12), rng, { fill: PAL.steel, lw: 2.6 });
  shape(ctx, ellipsePts(46, 16, 7, 3.4, 8), rng, { fill: PAL.steelHi, stroke: 'none' });
  stud(ctx, rng, 78, 28, 7, PAL.yellowHi, PAL.gold);
  eye(ctx, rng, 34, 66, 4.4, 0.4, -0.2, 0.5);
  eye(ctx, rng, 48, 66, 4.4, 0.4, -0.2, 0.5);
};

const drawBlaster: Drawer = (ctx, rng) => {
  const plate = rectPts(10, 58, 80, 28, 6);
  shape(ctx, plate, rng, { fill: PAL.bomb, lw: 3 });
  hatch(ctx, rectPts(12, 72, 76, 12, 3), rng, INK, 4, 1, 0.22);
  shape(ctx, ellipsePts(50, 58, 22, 18, 16), rng, { fill: PAL.crimson, lw: 3 });
  shape(ctx, ellipsePts(50, 52, 10, 6, 10), rng, { fill: PAL.orange, stroke: 'none' });
  line(ctx, [{ x: 50, y: 40 }, { x: 58, y: 24 }], rng, 2.4, PAL.gold);
  shape(ctx, ellipsePts(60, 22, 4, 4, 8), rng, { fill: PAL.yellow, lw: 1.6, sketch: false });
  eye(ctx, rng, 42, 60, 3.8, 0.2, 0, 0.5);
  eye(ctx, rng, 56, 60, 3.8, 0.2, 0, 0.5);
};

function drawSpring(punch: boolean): Drawer {
  return (ctx, rng) => {
    ground(ctx, rng, 48, 89, 40);
    brickBlock(ctx, rng, 12, 56, 56, 30, 8, { front: PAL.spring, top: PAL.springHi, side: PAL.greenDark }, 3);
    coil(ctx, rng, 64, 58, punch ? 48 : 36, punch);
    const gx = punch ? 90 : 70;
    const gy = punch ? 34 : 42;
    shape(ctx, ellipsePts(gx, gy, punch ? 16 : 12, punch ? 13 : 11, 14), rng, { fill: PAL.glove, lw: 3 });
    if (punch) {
      line(ctx, [{ x: 102, y: 24 }, { x: 112, y: 18 }], rng, 2.2, PAL.yellow);
      line(ctx, [{ x: 106, y: 34 }, { x: 116, y: 34 }], rng, 2.2, PAL.yellow);
    }
    eye(ctx, rng, 28, 68, 4.2, 0.5, 0, 0.5);
    eye(ctx, rng, 42, 68, 4.2, 0.5, 0, 0.5);
  };
}

const drawVaultWall: Drawer = (ctx, rng) => {
  ground(ctx, rng, 50, 90, 42);
  brickBlock(ctx, rng, 10, 32, 72, 52, 8, { front: PAL.gold, top: PAL.goldHi, side: PAL.goldDark }, 4);
  mortar(ctx, rng, 10, 32, 72, 52, 3);
  shape(ctx, ellipsePts(46, 56, 12, 12, 12), rng, { fill: PAL.steel, lw: 2.4 });
  eye(ctx, rng, 34, 50, 5, -0.2, 0, 0.45);
  eye(ctx, rng, 58, 50, 5, -0.2, 0, 0.45);
};

const drawCoinShooter: Drawer = (ctx, rng) => {
  ground(ctx, rng, 48, 89, 40);
  brickBlock(ctx, rng, 10, 58, 64, 30, 8, { front: PAL.gold, top: PAL.goldHi, side: PAL.goldDark }, 4);
  shape(ctx, rectPts(52, 36, 34, 16, 3), rng, { fill: PAL.blue, lw: 3 });
  shape(ctx, rectPts(80, 33, 10, 22, 3), rng, { fill: PAL.blueSide, lw: 3 });
  brickBlock(ctx, rng, 20, 30, 36, 28, 7, { front: PAL.gold, top: PAL.goldHi, side: PAL.goldDark }, 2);
  eye(ctx, rng, 31, 49, 4.6, 0.6, 0, 0.55);
  eye(ctx, rng, 44, 49, 4.6, 0.6, 0, 0.55);
};

const drawSkyHarvester: Drawer = (ctx, rng) => {
  ground(ctx, rng, 48, 89, 40);
  brickBlock(ctx, rng, 12, 56, 58, 30, 8, { front: PAL.gold, top: PAL.goldHi, side: PAL.goldDark }, 3);
  shape(ctx, ellipsePts(62, 34, 16, 10, 12), rng, { fill: PAL.orange, lw: 2.6 });
  line(ctx, [{ x: 46, y: 50 }, { x: 70, y: 28 }], rng, 3, PAL.steelDark);
  eye(ctx, rng, 28, 68, 4.2, 0.5, -0.2, 0.5);
  eye(ctx, rng, 42, 68, 4.2, 0.5, -0.2, 0.5);
};

function drawGoldKnuckle(punch: boolean): Drawer {
  return (ctx, rng) => {
    ground(ctx, rng, 48, 89, 40);
    brickBlock(ctx, rng, 10, 56, 58, 30, 8, { front: PAL.gold, top: PAL.goldHi, side: PAL.goldDark }, 3);
    coil(ctx, rng, 62, 58, punch ? 50 : 42, punch);
    shape(ctx, ellipsePts(punch ? 90 : 70, punch ? 38 : 46, punch ? 18 : 13, punch ? 14 : 12, 14), rng, {
      fill: PAL.gold,
      lw: 3,
    });
    eye(ctx, rng, 26, 68, 4.4, 0.6, 0, 0.5);
    eye(ctx, rng, 40, 68, 4.4, 0.6, 0, 0.5);
  };
}

const drawFrostBank: Drawer = (ctx, rng) => {
  ground(ctx, rng, 48, 89, 40);
  brickBlock(ctx, rng, 10, 58, 64, 30, 8, { front: PAL.ice, top: PAL.iceTop, side: PAL.iceSide }, 4);
  brickBlock(ctx, rng, 20, 30, 36, 28, 7, { front: PAL.gold, top: PAL.goldHi, side: PAL.goldDark }, 2);
  shape(ctx, rectPts(52, 36, 32, 14, 3), rng, { fill: PAL.iceDeep, lw: 2.6 });
  eye(ctx, rng, 31, 49, 4.6, 0.6, 0, 0.55);
  eye(ctx, rng, 44, 49, 4.6, 0.6, 0, 0.55);
};

const drawSpikeMint: Drawer = (ctx, rng) => {
  const plate = rectPts(8, 58, 84, 28, 4);
  shape(ctx, plate, rng, { fill: PAL.gold, lw: 3 });
  spikeNub(ctx, rng, 28, 60, 22);
  spikeNub(ctx, rng, 50, 56, 28);
  spikeNub(ctx, rng, 72, 60, 20);
  eye(ctx, rng, 40, 74, 4, 0.2, 0, 0.5);
  eye(ctx, rng, 56, 74, 4, 0.2, 0, 0.5);
};

const drawStickyMint: Drawer = (ctx, rng) => {
  const splat = ellipsePts(50, 72, 44, 20, 26, rng, 0.35);
  shape(ctx, splat, rng, { fill: PAL.gold, lw: 3 });
  shape(ctx, ellipsePts(50, 73, 28, 10, 18), rng, { fill: PAL.yellow, lw: 2, sketch: false });
  eye(ctx, rng, 42, 74, 3.6, 0.2, 0, 0.5);
  eye(ctx, rng, 56, 74, 3.6, 0.2, 0, 0.5);
};

const drawTurboGatherer: Drawer = (ctx, rng) => {
  ground(ctx, rng, 50, 90, 40);
  brickBlock(ctx, rng, 12, 48, 64, 36, 8, { front: PAL.goldDark, top: PAL.gold, side: PAL.goldDark }, 3);
  line(ctx, [{ x: 40, y: 48 }, { x: 34, y: 18 }], rng, 3, PAL.steelDark);
  line(ctx, [{ x: 58, y: 48 }, { x: 66, y: 16 }], rng, 3, PAL.steelDark);
  shape(ctx, ellipsePts(34, 16, 10, 6, 10), rng, { fill: PAL.steel, lw: 2.2 });
  shape(ctx, ellipsePts(66, 14, 10, 6, 10), rng, { fill: PAL.steel, lw: 2.2 });
  eye(ctx, rng, 34, 66, 4.4, 0.4, 0, 0.5);
  eye(ctx, rng, 50, 66, 4.4, 0.4, 0, 0.5);
};

const drawJackpotMine: Drawer = (ctx, rng) => {
  const plate = rectPts(10, 58, 80, 28, 6);
  shape(ctx, plate, rng, { fill: PAL.gold, lw: 3 });
  shape(ctx, ellipsePts(50, 56, 22, 18, 16), rng, { fill: PAL.crimson, lw: 3 });
  stud(ctx, rng, 50, 48, 8, PAL.goldHi, PAL.gold);
  eye(ctx, rng, 42, 60, 3.6, 0.2, 0, 0.5);
  eye(ctx, rng, 56, 60, 3.6, 0.2, 0, 0.5);
};

function drawSkyBank(punch: boolean): Drawer {
  return (ctx, rng) => {
    ground(ctx, rng, 48, 89, 40);
    brickBlock(ctx, rng, 12, 56, 56, 30, 8, { front: PAL.gold, top: PAL.goldHi, side: PAL.goldDark }, 3);
    coil(ctx, rng, 64, 58, punch ? 46 : 34, punch);
    shape(ctx, ellipsePts(punch ? 90 : 70, punch ? 32 : 40, 13, 11, 12), rng, { fill: PAL.glove, lw: 3 });
    eye(ctx, rng, 28, 68, 4.2, 0.5, -0.2, 0.5);
    eye(ctx, rng, 42, 68, 4.2, 0.5, -0.2, 0.5);
  };
}

const drawBlastWall: Drawer = (ctx, rng) => {
  ground(ctx, rng, 50, 90, 42);
  brickBlock(ctx, rng, 10, 32, 72, 52, 8, { front: PAL.red, top: PAL.redTop, side: PAL.redSide }, 4);
  mortar(ctx, rng, 10, 32, 72, 52, 3);
  shape(ctx, ellipsePts(48, 58, 14, 12, 12), rng, { fill: PAL.crimson, lw: 2.6 });
  line(ctx, [{ x: 48, y: 46 }, { x: 56, y: 32 }], rng, 2.2, PAL.gold);
  eye(ctx, rng, 32, 50, 5, -0.2, 0, 0.45);
  eye(ctx, rng, 62, 50, 5, -0.2, 0, 0.45);
};

const drawBoomShooter: Drawer = (ctx, rng) => {
  ground(ctx, rng, 48, 89, 40);
  brickBlock(ctx, rng, 10, 58, 64, 30, 8, { front: PAL.crimson, top: PAL.orange, side: PAL.redSide }, 4);
  shape(ctx, rectPts(50, 34, 36, 18, 3), rng, { fill: PAL.bomb, lw: 3 });
  shape(ctx, ellipsePts(88, 43, 6, 8, 10), rng, { fill: PAL.orange, lw: 2, sketch: false });
  brickBlock(ctx, rng, 20, 30, 34, 26, 7, { front: PAL.crimson, top: PAL.orange, side: PAL.redSide }, 2);
  eye(ctx, rng, 30, 48, 4.4, 0.6, 0, 0.55);
  eye(ctx, rng, 42, 48, 4.4, 0.6, 0, 0.55);
};

const drawMortarLobber: Drawer = (ctx, rng) => {
  ground(ctx, rng, 48, 89, 40);
  brickBlock(ctx, rng, 12, 56, 58, 30, 8, { front: PAL.bomb, top: PAL.bombHi, side: PAL.grayDark }, 3);
  shape(ctx, ellipsePts(64, 32, 18, 12, 12), rng, { fill: PAL.crimson, lw: 2.8 });
  line(ctx, [{ x: 44, y: 50 }, { x: 72, y: 26 }], rng, 3.2, PAL.steelDark);
  eye(ctx, rng, 28, 68, 4.2, 0.5, -0.2, 0.5);
  eye(ctx, rng, 42, 68, 4.2, 0.5, -0.2, 0.5);
};

function drawBoomFist(punch: boolean): Drawer {
  return (ctx, rng) => {
    ground(ctx, rng, 48, 89, 40);
    brickBlock(ctx, rng, 10, 56, 58, 30, 8, { front: PAL.crimson, top: PAL.orange, side: PAL.redSide }, 3);
    coil(ctx, rng, 62, 58, punch ? 50 : 42, punch);
    shape(ctx, ellipsePts(punch ? 90 : 70, punch ? 38 : 46, punch ? 18 : 13, punch ? 14 : 12, 14), rng, {
      fill: PAL.bomb,
      lw: 3,
    });
    eye(ctx, rng, 26, 68, 4.4, 0.6, 0, 0.5);
    eye(ctx, rng, 40, 68, 4.4, 0.6, 0, 0.5);
  };
}

const drawCryoMine: Drawer = (ctx, rng) => {
  const plate = rectPts(10, 58, 80, 28, 6);
  shape(ctx, plate, rng, { fill: PAL.ice, lw: 3 });
  shape(ctx, ellipsePts(50, 56, 22, 18, 16), rng, { fill: PAL.iceDeep, lw: 3 });
  eye(ctx, rng, 42, 60, 3.6, 0.2, 0, 0.5);
  eye(ctx, rng, 56, 60, 3.6, 0.2, 0, 0.5);
};

const drawShrapnelMine: Drawer = (ctx, rng) => {
  const plate = rectPts(8, 58, 84, 28, 4);
  shape(ctx, plate, rng, { fill: PAL.steel, lw: 3 });
  spikeNub(ctx, rng, 30, 60, 18);
  spikeNub(ctx, rng, 50, 56, 24);
  spikeNub(ctx, rng, 70, 60, 18);
  shape(ctx, ellipsePts(50, 70, 12, 8, 10), rng, { fill: PAL.crimson, lw: 2.2 });
  eye(ctx, rng, 40, 76, 3.6, 0.2, 0, 0.5);
  eye(ctx, rng, 56, 76, 3.6, 0.2, 0, 0.5);
};

const drawStickyBomb: Drawer = (ctx, rng) => {
  const splat = ellipsePts(50, 72, 44, 20, 26, rng, 0.35);
  shape(ctx, splat, rng, { fill: PAL.yellow, lw: 3 });
  shape(ctx, ellipsePts(50, 62, 18, 14, 14), rng, { fill: PAL.crimson, lw: 2.8 });
  eye(ctx, rng, 44, 62, 3.4, 0.2, 0, 0.5);
  eye(ctx, rng, 56, 62, 3.4, 0.2, 0, 0.5);
};

const drawMegaBlaster: Drawer = (ctx, rng) => {
  const plate = rectPts(6, 54, 88, 34, 6);
  shape(ctx, plate, rng, { fill: PAL.bomb, lw: 3.2 });
  shape(ctx, ellipsePts(50, 52, 28, 22, 16), rng, { fill: PAL.crimson, lw: 3.2 });
  shape(ctx, ellipsePts(50, 44, 14, 8, 10), rng, { fill: PAL.orange, stroke: 'none' });
  line(ctx, [{ x: 50, y: 32 }, { x: 62, y: 16 }], rng, 2.6, PAL.gold);
  eye(ctx, rng, 40, 56, 4, 0.2, 0, 0.5);
  eye(ctx, rng, 58, 56, 4, 0.2, 0, 0.5);
};

function drawFlakSpring(punch: boolean): Drawer {
  return (ctx, rng) => {
    ground(ctx, rng, 48, 89, 40);
    brickBlock(ctx, rng, 12, 56, 56, 30, 8, { front: PAL.crimson, top: PAL.orange, side: PAL.redSide }, 3);
    coil(ctx, rng, 64, 58, punch ? 46 : 34, punch);
    shape(ctx, ellipsePts(punch ? 90 : 70, punch ? 32 : 40, 14, 12, 12), rng, { fill: PAL.bomb, lw: 3 });
    eye(ctx, rng, 28, 68, 4.2, 0.5, 0, 0.5);
    eye(ctx, rng, 42, 68, 4.2, 0.5, 0, 0.5);
  };
}

const drawBouncerFort: Drawer = (ctx, rng) => {
  ground(ctx, rng, 50, 90, 42);
  brickBlock(ctx, rng, 10, 30, 68, 54, 8, { front: PAL.spring, top: PAL.springHi, side: PAL.greenDark }, 3);
  mortar(ctx, rng, 10, 30, 68, 54, 3);
  coil(ctx, rng, 78, 48, 28, false);
  eye(ctx, rng, 34, 54, 5.2, -0.2, 0, 0.45);
  eye(ctx, rng, 54, 54, 5.2, -0.2, 0, 0.45);
};

const drawAntiAirTurret: Drawer = (ctx, rng) => {
  ground(ctx, rng, 48, 89, 40);
  brickBlock(ctx, rng, 10, 58, 64, 30, 8, { front: PAL.blue, top: PAL.blueTop, side: PAL.blueSide }, 4);
  shape(ctx, rectPts(52, 36, 34, 16, 3), rng, { fill: PAL.gray, lw: 3 });
  coil(ctx, rng, 28, 36, 18, false);
  brickBlock(ctx, rng, 18, 28, 32, 24, 6, { front: PAL.spring, top: PAL.springHi, side: PAL.greenDark }, 2);
  eye(ctx, rng, 28, 44, 4.2, 0.5, 0, 0.55);
  eye(ctx, rng, 40, 44, 4.2, 0.5, 0, 0.55);
};

const drawSpringLobber: Drawer = (ctx, rng) => {
  ground(ctx, rng, 48, 89, 40);
  brickBlock(ctx, rng, 12, 56, 58, 30, 8, { front: PAL.orange, top: PAL.orangeHi, side: PAL.orangeDark }, 3);
  shape(ctx, ellipsePts(62, 32, 16, 10, 12), rng, { fill: PAL.spring, lw: 2.6 });
  coil(ctx, rng, 30, 50, 28, false);
  eye(ctx, rng, 28, 68, 4.2, 0.5, -0.2, 0.5);
  eye(ctx, rng, 42, 68, 4.2, 0.5, -0.2, 0.5);
};

function drawDoublePuncher(punch: boolean): Drawer {
  return (ctx, rng) => {
    ground(ctx, rng, 48, 89, 40);
    brickBlock(ctx, rng, 10, 56, 58, 30, 8, { front: PAL.red, top: PAL.redTop, side: PAL.redSide }, 3);
    coil(ctx, rng, 58, 56, punch ? 42 : 30, punch);
    coil(ctx, rng, 72, 50, punch ? 28 : 18, punch);
    shape(ctx, ellipsePts(punch ? 88 : 70, punch ? 40 : 46, 12, 11, 12), rng, { fill: PAL.glove, lw: 2.8 });
    shape(ctx, ellipsePts(punch ? 96 : 78, punch ? 24 : 32, 11, 10, 12), rng, { fill: PAL.spring, lw: 2.8 });
    eye(ctx, rng, 26, 68, 4.4, 0.6, 0, 0.5);
    eye(ctx, rng, 40, 68, 4.4, 0.6, 0, 0.5);
  };
}

const drawFrostSpring: Drawer = (ctx, rng) => {
  ground(ctx, rng, 48, 89, 40);
  brickBlock(ctx, rng, 10, 58, 64, 30, 8, { front: PAL.ice, top: PAL.iceTop, side: PAL.iceSide }, 4);
  coil(ctx, rng, 70, 40, 20, false);
  brickBlock(ctx, rng, 20, 30, 36, 28, 7, { front: PAL.ice, top: PAL.iceTop, side: PAL.iceSide }, 2);
  eye(ctx, rng, 31, 49, 4.6, 0.6, 0, 0.55);
  eye(ctx, rng, 44, 49, 4.6, 0.6, 0, 0.55);
};

function drawSpikeSpring(punch: boolean): Drawer {
  return (ctx, rng) => {
    ground(ctx, rng, 48, 89, 40);
    brickBlock(ctx, rng, 12, 56, 56, 30, 8, { front: PAL.steel, top: PAL.steelHi, side: PAL.steelDark }, 3);
    coil(ctx, rng, 64, 58, punch ? 46 : 34, punch);
    spikeNub(ctx, rng, punch ? 92 : 74, punch ? 28 : 36, 14);
    eye(ctx, rng, 28, 68, 4.2, 0.5, 0, 0.5);
    eye(ctx, rng, 42, 68, 4.2, 0.5, 0, 0.5);
  };
}

const drawSnareSpring: Drawer = (ctx, rng) => {
  ground(ctx, rng, 48, 89, 40);
  brickBlock(ctx, rng, 12, 56, 56, 30, 8, { front: PAL.yellow, top: PAL.yellowHi, side: PAL.goldDark }, 3);
  coil(ctx, rng, 64, 58, 34, false);
  shape(ctx, ellipsePts(50, 82, 28, 8, 12), rng, { fill: PAL.yellow, lw: 2, sketch: false });
  eye(ctx, rng, 28, 68, 4.2, 0.5, 0, 0.5);
  eye(ctx, rng, 42, 68, 4.2, 0.5, 0, 0.5);
};

function drawSuperSpring(punch: boolean): Drawer {
  return (ctx, rng) => {
    ground(ctx, rng, 48, 89, 40);
    brickBlock(ctx, rng, 10, 54, 62, 32, 8, { front: PAL.spring, top: PAL.springHi, side: PAL.greenDark }, 3);
    coil(ctx, rng, 58, 54, punch ? 40 : 26, punch);
    coil(ctx, rng, 74, 48, punch ? 26 : 16, punch);
    shape(ctx, ellipsePts(punch ? 92 : 72, punch ? 34 : 40, 13, 11, 12), rng, { fill: PAL.glove, lw: 3 });
    shape(ctx, ellipsePts(punch ? 98 : 80, punch ? 20 : 26, 12, 10, 12), rng, { fill: PAL.glove, lw: 3 });
    eye(ctx, rng, 26, 68, 4.4, 0.6, 0, 0.5);
    eye(ctx, rng, 40, 68, 4.4, 0.6, 0, 0.5);
  };
}

function drawIronHornet(up: boolean): Drawer {
  return (ctx, rng) => {
    const wingY = up ? 12 : 34;
    const wing = (side: number) => {
      shape(
        ctx,
        [
          { x: 50, y: 48 },
          { x: 50 + side * 16, y: wingY },
          { x: 50 + side * 42, y: wingY + 10 },
          { x: 50 + side * 28, y: 60 },
        ],
        rng,
        { fill: '#eef4f8', lw: 2.4, sketch: false, step: 6 },
      );
    };
    wing(-1);
    wing(1);
    shape(ctx, ellipsePts(54, 58, 28, 20, 18), rng, { fill: PAL.iron, lw: 3.2 });
    hatch(ctx, ellipsePts(58, 64, 16, 10, 12), rng, PAL.ironDeep, 4, 1, 0.3);
    line(ctx, [{ x: 36, y: 50 }, { x: 72, y: 50 }], rng, 5, PAL.gold, 0.2);
    shape(ctx, ellipsePts(30, 56, 13, 12, 12), rng, { fill: PAL.goldHi, lw: 2.8 });
    eye(ctx, rng, 26, 54, 4.6, -0.5, 0, 0.55);
    eye(ctx, rng, 36, 53, 4, -0.4, 0, 0.5);
    line(ctx, [{ x: 78, y: 58 }, { x: 92, y: 64 }], rng, 2.4, PAL.ironDeep);
  };
}

const drawShellTank: Drawer = (ctx, rng) => {
  ground(ctx, rng, 52, 92, 44);
  shape(ctx, rectPts(14, 70, 72, 16, 4), rng, { fill: PAL.steelDark, lw: 2.6 });
  for (const x of [24, 40, 56, 72]) shape(ctx, ellipsePts(x, 84, 7, 7, 10), rng, { fill: PAL.steel, lw: 2 });
  shape(ctx, ellipsePts(52, 56, 38, 24, 22), rng, { fill: PAL.tank, lw: 3.4 });
  hatch(ctx, ellipsePts(58, 62, 24, 12, 14), rng, PAL.greenDark, 4.5, 1.1, 0.35);
  shape(ctx, ellipsePts(28, 54, 14, 12, 12), rng, { fill: PAL.tankHi, lw: 2.8 });
  eye(ctx, rng, 24, 52, 4.6, -0.5, 0, 0.55);
  eye(ctx, rng, 34, 51, 4, -0.4, 0, 0.5);
};

const drawThief: Drawer = (ctx, rng) => {
  ground(ctx, rng, 50, 90, 30);
  shape(ctx, ellipsePts(52, 60, 26, 20, 18), rng, { fill: PAL.thief, lw: 3.2 });
  hatch(ctx, ellipsePts(58, 66, 14, 10, 12), rng, PAL.thiefHi, 4, 1, 0.3);
  shape(ctx, ellipsePts(32, 56, 12, 11, 12), rng, { fill: PAL.thiefHi, lw: 2.6 });
  shape(ctx, rectPts(20, 50, 28, 8, 3), rng, { fill: INK, lw: 2 });
  eye(ctx, rng, 28, 56, 3.8, -0.4, 0, 0.55);
  eye(ctx, rng, 38, 55, 3.4, -0.3, 0, 0.5);
  stud(ctx, rng, 70, 48, 6, PAL.goldHi, PAL.gold);
};

function drawHopper(up: boolean): Drawer {
  return (ctx, rng) => {
    ground(ctx, rng, 50, 92, 28);
    const hop = up ? -8 : 0;
    line(ctx, [{ x: 36, y: 68 + hop }, { x: 22, y: 86 }], rng, 3, INK);
    line(ctx, [{ x: 64, y: 68 + hop }, { x: 80, y: 86 }], rng, 3, INK);
    shape(ctx, ellipsePts(50, 58 + hop, 22, 16, 16), rng, { fill: PAL.hopper, lw: 3.2 });
    shape(ctx, ellipsePts(32, 54 + hop, 11, 10, 12), rng, { fill: PAL.hopperHi, lw: 2.6 });
    eye(ctx, rng, 28, 52 + hop, 3.8, -0.5, 0, 0.55);
    eye(ctx, rng, 36, 51 + hop, 3.4, -0.4, 0, 0.5);
    line(ctx, [{ x: 28, y: 44 + hop }, { x: 22, y: 30 + hop }], rng, 2);
    line(ctx, [{ x: 36, y: 43 + hop }, { x: 42, y: 28 + hop }], rng, 2);
  };
}

const drawSplitMite: Drawer = (ctx, rng) => {
  ground(ctx, rng, 50, 90, 34);
  shape(ctx, ellipsePts(52, 58, 30, 24, 20), rng, { fill: PAL.mite, lw: 3.4 });
  hatch(ctx, ellipsePts(58, 64, 16, 12, 12), rng, PAL.purpleDark, 4, 1, 0.3);
  shape(ctx, ellipsePts(34, 58, 8, 8, 10), rng, { fill: PAL.miteHi, lw: 2 });
  shape(ctx, ellipsePts(62, 48, 7, 7, 10), rng, { fill: PAL.miteHi, lw: 2 });
  eye(ctx, rng, 28, 54, 4.4, -0.4, 0, 0.5);
  eye(ctx, rng, 40, 53, 4, -0.3, 0, 0.5);
};

const drawMiniMite: Drawer = (ctx, rng) => {
  ground(ctx, rng, 50, 90, 20);
  shape(ctx, ellipsePts(50, 64, 16, 14, 14), rng, { fill: PAL.mite, lw: 2.8 });
  eye(ctx, rng, 44, 62, 3.2, -0.3, 0, 0.5);
  eye(ctx, rng, 54, 62, 3.2, 0.2, 0, 0.5);
};

function bolt(ctx: CanvasRenderingContext2D, rng: Rng, x: number, y: number, s = 1) {
  const pts: Pt[] = [
    { x: x, y: y },
    { x: x + 6 * s, y: y + 8 * s },
    { x: x + 2 * s, y: y + 8 * s },
    { x: x + 8 * s, y: y + 18 * s },
  ];
  line(ctx, pts, rng, 2.4, PAL.zapDeep, 0.4);
}

function bubble(ctx: CanvasRenderingContext2D, rng: Rng, x: number, y: number, r: number) {
  shape(ctx, ellipsePts(x, y, r, r * 0.9, 10), rng, { fill: PAL.acidHi, lw: 1.6, sketch: false });
}

const drawTingling: Drawer = (ctx, rng) => {
  ground(ctx, rng, 48, 89, 40);
  brickBlock(ctx, rng, 10, 58, 64, 30, 8, { front: PAL.zap, top: PAL.zapHi, side: '#d4b03a' }, 4);
  brickBlock(ctx, rng, 20, 30, 36, 28, 7, { front: PAL.zapBlue, top: PAL.blueTop, side: PAL.zapDeep }, 2);
  line(ctx, [{ x: 58, y: 28 }, { x: 58, y: 14 }, { x: 66, y: 22 }, { x: 74, y: 10 }], rng, 2.8, PAL.zapDeep);
  line(ctx, [{ x: 78, y: 34 }, { x: 92, y: 28 }], rng, 3.2, PAL.grayDark);
  shape(ctx, ellipsePts(94, 28, 3.4, 6, 10), rng, { fill: PAL.zapHi, lw: 1.8, sketch: false });
  bolt(ctx, rng, 70, 18, 0.7);
  eye(ctx, rng, 31, 49, 4.6, 0.6, 0, 0.55);
  eye(ctx, rng, 44, 49, 4.6, 0.6, 0, 0.55);
};

const drawCorroding: Drawer = (ctx, rng) => {
  ground(ctx, rng, 48, 89, 40);
  brickBlock(ctx, rng, 10, 58, 64, 30, 8, { front: PAL.acid, top: PAL.acidHi, side: PAL.acidDeep }, 4);
  brickBlock(ctx, rng, 20, 30, 36, 28, 7, { front: PAL.acid, top: PAL.acidHi, side: PAL.acidDeep }, 2);
  shape(ctx, rectPts(56, 22, 18, 24, 4), rng, { fill: '#d8f5b0', lw: 2.6 });
  shape(ctx, ellipsePts(65, 28, 7, 4, 10), rng, { fill: PAL.acid, stroke: 'none' });
  line(ctx, [{ x: 74, y: 34 }, { x: 92, y: 30 }], rng, 3.2, PAL.acidDeep);
  bubble(ctx, rng, 62, 18, 3.2);
  bubble(ctx, rng, 70, 14, 2.4);
  eye(ctx, rng, 31, 49, 4.6, 0.6, 0, 0.55);
  eye(ctx, rng, 44, 49, 4.6, 0.6, 0, 0.55);
};

function drawZapWall(): Drawer {
  return (ctx, rng) => {
    ground(ctx, rng, 50, 90, 42);
    brickBlock(ctx, rng, 8, 48, 74, 38, 8, { front: PAL.red, top: PAL.redTop, side: PAL.redSide }, 4);
    brickBlock(ctx, rng, 24, 24, 38, 26, 7, { front: PAL.zapBlue, top: PAL.blueTop, side: PAL.zapDeep }, 2);
    line(ctx, [{ x: 58, y: 22 }, { x: 70, y: 10 }, { x: 78, y: 20 }], rng, 2.6, PAL.zapDeep);
    bolt(ctx, rng, 72, 16, 0.6);
    eye(ctx, rng, 30, 64, 5.2, 0.7, 0, 0.5);
    eye(ctx, rng, 48, 64, 5.2, 0.7, 0, 0.5);
  };
}

function drawAcidWall(): Drawer {
  return (ctx, rng) => {
    ground(ctx, rng, 50, 90, 42);
    brickBlock(ctx, rng, 8, 48, 74, 38, 8, { front: PAL.red, top: PAL.redTop, side: PAL.redSide }, 4);
    brickBlock(ctx, rng, 24, 24, 38, 26, 7, { front: PAL.acid, top: PAL.acidHi, side: PAL.acidDeep }, 2);
    bubble(ctx, rng, 70, 18, 3.4);
    bubble(ctx, rng, 78, 24, 2.4);
    eye(ctx, rng, 30, 64, 5.2, 0.7, 0, 0.5);
    eye(ctx, rng, 48, 64, 5.2, 0.7, 0, 0.5);
  };
}

function drawZapGun(front: string, top: string, side: string, twin = false): Drawer {
  return (ctx, rng) => {
    ground(ctx, rng, 48, 89, 40);
    brickBlock(ctx, rng, 10, 58, 64, 30, 8, { front, top, side }, 4);
    brickBlock(ctx, rng, 20, 30, 36, 28, 7, { front, top, side }, 2);
    shape(ctx, rectPts(52, 36, twin ? 28 : 34, 14, 3), rng, { fill: PAL.gray, lw: 2.8 });
    shape(ctx, rectPts(80, 33, 10, 20, 3), rng, { fill: PAL.grayDark, lw: 2.6 });
    if (twin) shape(ctx, rectPts(78, 48, 12, 12, 2), rng, { fill: PAL.grayDark, lw: 2.2 });
    bolt(ctx, rng, 68, 16, 0.55);
    eye(ctx, rng, 31, 49, 4.6, 0.6, 0, 0.55);
    eye(ctx, rng, 44, 49, 4.6, 0.6, 0, 0.55);
  };
}

function drawAcidGun(twin = false): Drawer {
  return (ctx, rng) => {
    ground(ctx, rng, 48, 89, 40);
    brickBlock(ctx, rng, 10, 58, 64, 30, 8, { front: PAL.acid, top: PAL.acidHi, side: PAL.acidDeep }, 4);
    brickBlock(ctx, rng, 20, 30, 36, 28, 7, { front: PAL.acid, top: PAL.acidHi, side: PAL.acidDeep }, 2);
    shape(ctx, rectPts(52, 36, twin ? 28 : 34, 14, 3), rng, { fill: PAL.acidDeep, lw: 2.8 });
    shape(ctx, rectPts(80, 33, 10, 20, 3), rng, { fill: PAL.greenDark, lw: 2.6 });
    if (twin) shape(ctx, rectPts(78, 48, 12, 12, 2), rng, { fill: PAL.greenDark, lw: 2.2 });
    bubble(ctx, rng, 70, 18, 3);
    eye(ctx, rng, 31, 49, 4.6, 0.6, 0, 0.55);
    eye(ctx, rng, 44, 49, 4.6, 0.6, 0, 0.55);
  };
}

function drawZapLob(): Drawer {
  return (ctx, rng) => {
    ground(ctx, rng, 48, 89, 40);
    brickBlock(ctx, rng, 12, 58, 62, 28, 8, { front: PAL.zapBlue, top: PAL.blueTop, side: PAL.zapDeep }, 3);
    const arm: Pt[] = [
      { x: 30, y: 46 },
      { x: 38, y: 18 },
      { x: 52, y: 14 },
      { x: 48, y: 28 },
      { x: 40, y: 48 },
    ];
    shape(ctx, arm, rng, { fill: PAL.zap, lw: 2.8 });
    bolt(ctx, rng, 50, 10, 0.7);
    brickBlock(ctx, rng, 22, 34, 28, 22, 6, { front: PAL.orange, top: PAL.orangeHi, side: PAL.orangeDark }, 2);
    eye(ctx, rng, 30, 44, 4.2, 0.5, -0.2, 0.5);
    eye(ctx, rng, 42, 44, 4.2, 0.5, -0.2, 0.5);
  };
}

function drawAcidLob(): Drawer {
  return (ctx, rng) => {
    ground(ctx, rng, 48, 89, 40);
    brickBlock(ctx, rng, 12, 58, 62, 28, 8, { front: PAL.acid, top: PAL.acidHi, side: PAL.acidDeep }, 3);
    const arm: Pt[] = [
      { x: 30, y: 46 },
      { x: 38, y: 18 },
      { x: 52, y: 14 },
      { x: 48, y: 28 },
      { x: 40, y: 48 },
    ];
    shape(ctx, arm, rng, { fill: PAL.acidHi, lw: 2.8 });
    bubble(ctx, rng, 50, 14, 6);
    brickBlock(ctx, rng, 22, 34, 28, 22, 6, { front: PAL.orange, top: PAL.orangeHi, side: PAL.orangeDark }, 2);
    eye(ctx, rng, 30, 44, 4.2, 0.5, -0.2, 0.5);
    eye(ctx, rng, 42, 44, 4.2, 0.5, -0.2, 0.5);
  };
}

function drawZapFist(punch: boolean): Drawer {
  return (ctx, rng) => {
    ground(ctx, rng, 48, 89, 40);
    brickBlock(ctx, rng, 10, 56, 58, 30, 8, { front: PAL.zapBlue, top: PAL.blueTop, side: PAL.zapDeep }, 3);
    const gx = punch ? 90 : 70;
    const gy = punch ? 38 : 46;
    shape(ctx, ellipsePts(gx, gy, punch ? 18 : 13, punch ? 14 : 12, 14), rng, { fill: PAL.zap, lw: 3 });
    bolt(ctx, rng, gx - 4, gy - 16, 0.55);
    brickBlock(ctx, rng, 18, 34, 28, 22, 6, { front: PAL.red, top: PAL.redTop, side: PAL.redSide }, 2);
    eye(ctx, rng, 26, 68, 4.4, 0.6, 0, 0.5);
    eye(ctx, rng, 40, 68, 4.4, 0.6, 0, 0.5);
  };
}

function drawAcidFist(punch: boolean): Drawer {
  return (ctx, rng) => {
    ground(ctx, rng, 48, 89, 40);
    brickBlock(ctx, rng, 10, 56, 58, 30, 8, { front: PAL.acid, top: PAL.acidHi, side: PAL.acidDeep }, 3);
    const gx = punch ? 90 : 70;
    const gy = punch ? 38 : 46;
    shape(ctx, ellipsePts(gx, gy, punch ? 18 : 13, punch ? 14 : 12, 14), rng, { fill: PAL.acid, lw: 3 });
    bubble(ctx, rng, gx, gy - 14, 3.2);
    brickBlock(ctx, rng, 18, 34, 28, 22, 6, { front: PAL.red, top: PAL.redTop, side: PAL.redSide }, 2);
    eye(ctx, rng, 26, 68, 4.4, 0.6, 0, 0.5);
    eye(ctx, rng, 40, 68, 4.4, 0.6, 0, 0.5);
  };
}

function drawFloorZap(): Drawer {
  return (ctx, rng) => {
    const plate = ellipsePts(50, 74, 42, 16, 22, rng, 0.2);
    shape(ctx, plate, rng, { fill: PAL.zap, lw: 3 });
    for (const x of [28, 50, 72]) {
      line(ctx, [{ x, y: 78 }, { x: x + 4, y: 58 }, { x: x + 10, y: 76 }], rng, 2.4, PAL.zapDeep);
    }
    bolt(ctx, rng, 46, 40, 0.7);
  };
}

function drawFloorAcid(): Drawer {
  return (ctx, rng) => {
    const plate = ellipsePts(50, 74, 42, 16, 22, rng, 0.2);
    shape(ctx, plate, rng, { fill: PAL.acid, lw: 3 });
    for (const x of [28, 50, 72]) {
      line(ctx, [{ x, y: 78 }, { x: x + 4, y: 58 }, { x: x + 10, y: 76 }], rng, 2.4, PAL.acidDeep);
    }
    bubble(ctx, rng, 50, 48, 5);
  };
}

function drawGlueZap(): Drawer {
  return (ctx, rng) => {
    const splat = ellipsePts(50, 72, 44, 20, 26, rng, 0.35);
    shape(ctx, splat, rng, { fill: PAL.yellow, lw: 3 });
    bolt(ctx, rng, 46, 48, 0.8);
    shape(ctx, ellipsePts(34, 62, 8, 3, 10), rng, { fill: PAL.yellowHi, stroke: 'none' });
  };
}

function drawGlueAcid(): Drawer {
  return (ctx, rng) => {
    const splat = ellipsePts(50, 72, 44, 20, 26, rng, 0.35);
    shape(ctx, splat, rng, { fill: PAL.acid, lw: 3 });
    bubble(ctx, rng, 40, 62, 4);
    bubble(ctx, rng, 58, 68, 3.2);
    bubble(ctx, rng, 50, 54, 3.6);
  };
}

function drawMineZap(): Drawer {
  return (ctx, rng) => {
    shape(ctx, ellipsePts(50, 70, 28, 18, 16), rng, { fill: PAL.zapBlue, lw: 3.2 });
    bolt(ctx, rng, 46, 42, 0.9);
    shape(ctx, ellipsePts(50, 62, 8, 5, 10), rng, { fill: PAL.zapHi, stroke: 'none' });
  };
}

function drawMineAcid(): Drawer {
  return (ctx, rng) => {
    shape(ctx, ellipsePts(50, 70, 28, 18, 16), rng, { fill: PAL.acidDeep, lw: 3.2 });
    bubble(ctx, rng, 50, 52, 6);
    bubble(ctx, rng, 40, 60, 3.4);
    bubble(ctx, rng, 60, 58, 3);
  };
}

function drawZapSpring(punch: boolean): Drawer {
  return (ctx, rng) => {
    ground(ctx, rng, 48, 89, 40);
    brickBlock(ctx, rng, 16, 58, 52, 26, 7, { front: PAL.zapBlue, top: PAL.blueTop, side: PAL.zapDeep }, 3);
    const top = punch ? 18 : 32;
    line(ctx, [{ x: 50, y: 58 }, { x: 42, y: 48 }, { x: 58, y: 40 }, { x: 44, y: top }], rng, 3.2, PAL.spring);
    shape(ctx, ellipsePts(50, top, 12, 6, 12), rng, { fill: PAL.zap, lw: 2.4 });
    bolt(ctx, rng, 62, top - 8, 0.5);
    eye(ctx, rng, 34, 70, 4.2, 0.4, 0, 0.5);
    eye(ctx, rng, 48, 70, 4.2, 0.4, 0, 0.5);
  };
}

function drawAcidSpring(punch: boolean): Drawer {
  return (ctx, rng) => {
    ground(ctx, rng, 48, 89, 40);
    brickBlock(ctx, rng, 16, 58, 52, 26, 7, { front: PAL.acid, top: PAL.acidHi, side: PAL.acidDeep }, 3);
    const top = punch ? 18 : 32;
    line(ctx, [{ x: 50, y: 58 }, { x: 42, y: 48 }, { x: 58, y: 40 }, { x: 44, y: top }], rng, 3.2, PAL.spring);
    shape(ctx, ellipsePts(50, top, 12, 6, 12), rng, { fill: PAL.acidHi, lw: 2.4 });
    bubble(ctx, rng, 62, top - 4, 3);
    eye(ctx, rng, 34, 70, 4.2, 0.4, 0, 0.5);
    eye(ctx, rng, 48, 70, 4.2, 0.4, 0, 0.5);
  };
}

function drawBank(front: string, top: string, side: string, zap: boolean): Drawer {
  return (ctx, rng) => {
    ground(ctx, rng, 48, 89, 40);
    brickBlock(ctx, rng, 12, 52, 62, 32, 8, { front, top, side }, 3);
    shape(ctx, ellipsePts(50, 40, 16, 12, 14), rng, { fill: PAL.gold, lw: 2.6 });
    shape(ctx, ellipsePts(50, 36, 10, 6, 12), rng, { fill: PAL.goldHi, stroke: 'none' });
    if (zap) bolt(ctx, rng, 68, 22, 0.6);
    else bubble(ctx, rng, 70, 28, 3.4);
    eye(ctx, rng, 32, 66, 4.2, 0.5, 0, 0.5);
    eye(ctx, rng, 46, 66, 4.2, 0.5, 0, 0.5);
  };
}

const drawZapStud: Drawer = (ctx, rng) => {
  shape(ctx, ellipsePts(50, 50, 40, 40, 20), rng, { fill: PAL.zapBlue, lw: 8, sketch: false });
  shape(ctx, ellipsePts(38, 36, 13, 9, 12), rng, { fill: 'rgba(255,255,255,0.8)', stroke: 'none' });
  bolt(ctx, rng, 48, 40, 0.7);
};

const drawAcidStud: Drawer = (ctx, rng) => {
  shape(ctx, ellipsePts(50, 50, 40, 40, 20), rng, { fill: PAL.acid, lw: 8, sketch: false });
  shape(ctx, ellipsePts(38, 36, 13, 9, 12), rng, { fill: 'rgba(255,255,255,0.7)', stroke: 'none' });
  bubble(ctx, rng, 60, 58, 6);
};

function drawLakeLice(step: number): Drawer {
  return (ctx, rng) => {
    ground(ctx, rng, 52, 90, 40);
    const legs = [30, 46, 62, 76];
    legs.forEach((lx, i) => {
      const swing = (i % 2 === step ? 1 : -1) * 4;
      line(ctx, [{ x: lx, y: 66 }, { x: lx - 4 + swing, y: 78 }, { x: lx - 9 + swing, y: 88 }], rng, 2.8, INK);
    });
    const body = ellipsePts(54, 54, 36, 20, 24);
    shape(ctx, body, rng, { fill: PAL.water, lw: 3.4 });
    hatch(ctx, ellipsePts(60, 62, 24, 10, 14), rng, PAL.waterDeep, 4.5, 1.1, 0.35);
    shape(ctx, ellipsePts(42, 42, 10, 4, 10), rng, { fill: PAL.waterHi, stroke: 'none' });
    const head = ellipsePts(20, 58, 13, 12, 16);
    shape(ctx, head, rng, { fill: PAL.waterHi, lw: 3.2 });
    eye(ctx, rng, 16, 55, 4.8, -0.6, 0.15, 0.55);
    eye(ctx, rng, 26, 54, 4.2, -0.4, 0.1, 0.5);
    line(ctx, [{ x: 10, y: 50 }, { x: 2, y: 40 }], rng, 2.2, PAL.waterDeep);
    line(ctx, [{ x: 14, y: 48 }, { x: 8, y: 36 }], rng, 2.2, PAL.waterDeep);
    shape(ctx, ellipsePts(80, 36, 4.2, 6.2, 8), rng, { fill: PAL.waterHi, lw: 1.6, sketch: false });
    shape(ctx, ellipsePts(18, 36, 3.2, 4.8, 8), rng, { fill: PAL.waterHi, lw: 1.4, sketch: false });
    shape(ctx, ellipsePts(68, 28, 2.8, 4, 8), rng, { fill: '#fffdf7', lw: 1.2, sketch: false });
    shape(ctx, ellipsePts(88, 48, 2.4, 3.4, 8), rng, { fill: PAL.waterHi, lw: 1.2, sketch: false });
  };
}

function drawMetalAnt(step: number): Drawer {
  return (ctx, rng) => {
    ground(ctx, rng, 52, 90, 44);
    const legs = [28, 46, 64];
    legs.forEach((lx, i) => {
      const swing = (i % 2 === step ? 1 : -1) * 5;
      line(ctx, [{ x: lx, y: 68 }, { x: lx - 6 + swing, y: 80 }, { x: lx - 12 + swing, y: 90 }], rng, 3.4, PAL.metalDeep);
    });
    shape(ctx, ellipsePts(70, 56, 24, 18, 20), rng, { fill: PAL.metal, lw: 3.4 });
    hatch(ctx, ellipsePts(72, 62, 16, 10, 12), rng, PAL.metalDeep, 4.5, 1.1, 0.3);
    shape(ctx, ellipsePts(46, 54, 14, 13, 16), rng, { fill: PAL.metalHi, lw: 3.1 });
    shape(ctx, ellipsePts(24, 58, 15, 14, 16), rng, { fill: PAL.metal, lw: 3.2 });
    eye(ctx, rng, 18, 55, 4.8, -0.6, 0.1, 0.55);
    eye(ctx, rng, 28, 54, 4.2, -0.3, 0.05, 0.5);
    line(ctx, [{ x: 14, y: 46 }, { x: 4, y: 32 }], rng, 2.6, PAL.metalDeep);
    line(ctx, [{ x: 22, y: 44 }, { x: 16, y: 28 }], rng, 2.6, PAL.metalDeep);
    line(ctx, [{ x: 8, y: 64 }, { x: 0, y: 70 }], rng, 2.8, PAL.metalDeep);
    line(ctx, [{ x: 12, y: 68 }, { x: 4, y: 78 }], rng, 2.8, PAL.metalDeep);
    shape(ctx, ellipsePts(74, 44, 8, 4, 10), rng, { fill: PAL.metalHi, stroke: 'none' });
    shape(ctx, rectPts(62, 50, 8, 14, 2), rng, { fill: PAL.metalDeep, lw: 1.8, sketch: false });
  };
}

const drawMissileFort: Drawer = (ctx, rng) => {
  ground(ctx, rng, 50, 92, 44);
  const pad = ellipsePts(50, 84, 38, 12, 16, rng, 0.2);
  shape(ctx, pad, rng, { fill: PAL.yellow, lw: 2.4 });
  brickBlock(ctx, rng, 8, 46, 72, 38, 8, { front: PAL.red, top: PAL.redTop, side: PAL.redSide }, 4);
  mortar(ctx, rng, 8, 46, 72, 38, 2);
  brickBlock(ctx, rng, 22, 24, 36, 24, 7, { front: PAL.blue, top: PAL.blueTop, side: PAL.blueSide }, 2);
  const tube: Pt[] = [
    { x: 52, y: 40 },
    { x: 62, y: 12 },
    { x: 78, y: 10 },
    { x: 72, y: 40 },
  ];
  shape(ctx, tube, rng, { fill: PAL.orange, lw: 2.8 });
  shape(ctx, ellipsePts(70, 10, 8, 5, 10), rng, { fill: PAL.yellowHi, lw: 2, sketch: false });
  eye(ctx, rng, 28, 64, 5, 0.5, 0, 0.5);
  eye(ctx, rng, 46, 64, 5, 0.5, 0, 0.5);
};

const drawTripleShot: Drawer = (ctx, rng) => {
  ground(ctx, rng, 50, 91, 44);
  brickBlock(ctx, rng, 6, 54, 82, 30, 7, { front: PAL.blue, top: PAL.blueTop, side: PAL.blueSide }, 4);
  const barrel = (x: number) => {
    shape(ctx, rectPts(x, 28, 18, 16, 3), rng, { fill: PAL.gray, lw: 2.5 });
    shape(ctx, rectPts(x + 13, 25, 7, 22, 2), rng, { fill: PAL.grayDark, lw: 2.2 });
    shape(ctx, ellipsePts(x + 20, 36, 2.6, 6, 8), rng, { fill: INK, lw: 1.5, sketch: false });
  };
  barrel(12);
  barrel(38);
  barrel(64);
  eye(ctx, rng, 34, 68, 4.2, 0.4, 0, 0.5);
  eye(ctx, rng, 58, 68, 4.2, 0.4, 0, 0.5);
};

const drawMegaFortress: Drawer = (ctx, rng) => {
  ground(ctx, rng, 48, 92, 44);
  brickBlock(ctx, rng, 8, 18, 66, 68, 8, { front: PAL.red, top: PAL.redTop, side: PAL.redSide }, 3);
  mortar(ctx, rng, 8, 18, 66, 68, 4);
  const nail = (ny: number, len: number) => {
    shape(ctx, [{ x: 72, y: ny - 6 }, { x: 72 + len, y: ny }, { x: 72, y: ny + 6 }], rng, { fill: PAL.slateHi, lw: 2.2, sketch: false });
    shape(ctx, ellipsePts(72 + len, ny, 3, 3, 8), rng, { fill: PAL.yellow, lw: 1.5, sketch: false });
  };
  nail(36, 18);
  nail(52, 22);
  nail(68, 18);
  eye(ctx, rng, 30, 48, 6.2, 0.3, 0, 0.48);
  eye(ctx, rng, 50, 48, 6.2, 0.3, 0, 0.48);
};

const drawElementCannon: Drawer = (ctx, rng) => {
  ground(ctx, rng, 50, 91, 42);
  brickBlock(ctx, rng, 10, 54, 70, 30, 7, { front: PAL.ice, top: PAL.iceTop, side: PAL.iceSide }, 3);
  shape(ctx, rectPts(28, 30, 46, 16, 3), rng, { fill: PAL.zapBlue, lw: 2.6 });
  shape(ctx, rectPts(28, 42, 46, 10, 2), rng, { fill: PAL.acid, lw: 2.2 });
  shape(ctx, rectPts(70, 28, 10, 26, 2), rng, { fill: PAL.grayDark, lw: 2.4 });
  shape(ctx, ellipsePts(82, 40, 3.2, 8, 10), rng, { fill: INK, lw: 1.6, sketch: false });
  shape(ctx, ellipsePts(24, 24, 5, 5, 8), rng, { fill: PAL.iceTop, lw: 1.8, sketch: false });
  shape(ctx, ellipsePts(40, 20, 5, 5, 8), rng, { fill: PAL.zapHi, lw: 1.8, sketch: false });
  shape(ctx, ellipsePts(56, 22, 5, 5, 8), rng, { fill: PAL.acidHi, lw: 1.8, sketch: false });
  eye(ctx, rng, 30, 68, 4.2, 0.4, 0, 0.5);
  eye(ctx, rng, 48, 68, 4.2, 0.4, 0, 0.5);
};

const drawFrostMortar: Drawer = (ctx, rng) => {
  ground(ctx, rng, 50, 91, 42);
  brickBlock(ctx, rng, 12, 52, 62, 32, 7, { front: PAL.ice, top: PAL.iceTop, side: PAL.iceSide }, 3);
  shape(ctx, ellipsePts(58, 36, 16, 14, 14), rng, { fill: PAL.crimson, lw: 2.8 });
  shape(ctx, ellipsePts(58, 30, 8, 5, 10), rng, { fill: PAL.iceTop, stroke: 'none' });
  line(ctx, [{ x: 58, y: 22 }, { x: 66, y: 10 }], rng, 2.4, PAL.gold);
  shape(ctx, ellipsePts(68, 8, 3.5, 3.5, 8), rng, { fill: PAL.yellow, lw: 1.5, sketch: false });
  eye(ctx, rng, 30, 66, 4.2, 0.3, 0, 0.5);
  eye(ctx, rng, 46, 66, 4.2, 0.3, 0, 0.5);
};

const drawSpikedBruiser: Drawer = (ctx, rng) => {
  ground(ctx, rng, 48, 91, 42);
  brickBlock(ctx, rng, 10, 52, 58, 32, 7, { front: PAL.red, top: PAL.redTop, side: PAL.redSide }, 3);
  coil(ctx, rng, 62, 56, 34, false);
  shape(ctx, ellipsePts(78, 40, 12, 10, 12), rng, { fill: PAL.glove, lw: 2.6 });
  spikeNub(ctx, rng, 22, 50, 16);
  spikeNub(ctx, rng, 38, 48, 18);
  eye(ctx, rng, 28, 66, 4.2, 0.4, 0, 0.5);
  eye(ctx, rng, 44, 66, 4.2, 0.4, 0, 0.5);
};

const drawCoinBastion: Drawer = (ctx, rng) => {
  ground(ctx, rng, 50, 92, 44);
  brickBlock(ctx, rng, 8, 44, 70, 40, 8, { front: PAL.red, top: PAL.redTop, side: PAL.redSide }, 3);
  mortar(ctx, rng, 8, 44, 70, 40, 2);
  brickBlock(ctx, rng, 24, 22, 32, 22, 6, { front: PAL.blue, top: PAL.blueTop, side: PAL.blueSide }, 2);
  shape(ctx, rectPts(54, 26, 24, 12, 3), rng, { fill: PAL.gray, lw: 2.4 });
  shape(ctx, ellipsePts(80, 32, 3, 6, 8), rng, { fill: INK, lw: 1.5, sketch: false });
  stud(ctx, rng, 78, 58, 7, PAL.goldHi, PAL.gold);
  eye(ctx, rng, 28, 62, 4.6, 0.4, 0, 0.5);
  eye(ctx, rng, 46, 62, 4.6, 0.4, 0, 0.5);
};

const drawHazardFloor: Drawer = (ctx, rng) => {
  const plate = rectPts(6, 56, 88, 30, 4);
  shape(ctx, plate, rng, { fill: PAL.yellow, lw: 3 });
  hatch(ctx, rectPts(8, 72, 84, 12, 3), rng, PAL.orangeDark, 4, 1, 0.25);
  spikeNub(ctx, rng, 22, 58, 18);
  spikeNub(ctx, rng, 38, 56, 22);
  spikeNub(ctx, rng, 54, 56, 20);
  shape(ctx, ellipsePts(74, 58, 12, 10, 12), rng, { fill: PAL.crimson, lw: 2.4 });
  line(ctx, [{ x: 74, y: 48 }, { x: 80, y: 36 }], rng, 2.2, PAL.gold);
  eye(ctx, rng, 40, 74, 3.8, 0.2, 0, 0.5);
  eye(ctx, rng, 54, 74, 3.8, 0.2, 0, 0.5);
};

const drawStormSky: Drawer = (ctx, rng) => {
  ground(ctx, rng, 50, 91, 42);
  brickBlock(ctx, rng, 12, 52, 60, 32, 7, { front: PAL.zapBlue, top: PAL.blueTop, side: PAL.zapDeep }, 3);
  coil(ctx, rng, 64, 54, 32, false);
  shape(ctx, ellipsePts(40, 28, 14, 10, 12), rng, { fill: PAL.zap, lw: 2.6 });
  line(ctx, [{ x: 34, y: 22 }, { x: 40, y: 12 }, { x: 36, y: 18 }, { x: 46, y: 8 }], rng, 2.2, PAL.zapHi);
  eye(ctx, rng, 30, 66, 4.2, 0.3, 0, 0.5);
  eye(ctx, rng, 46, 66, 4.2, 0.3, 0, 0.5);
};

const drawMeltCrusher: Drawer = (ctx, rng) => {
  ground(ctx, rng, 48, 91, 42);
  brickBlock(ctx, rng, 10, 52, 58, 32, 7, { front: PAL.acid, top: PAL.acidHi, side: PAL.acidDeep }, 3);
  shape(ctx, ellipsePts(74, 42, 14, 12, 12), rng, { fill: PAL.glove, lw: 2.6 });
  shape(ctx, ellipsePts(58, 30, 12, 10, 12), rng, { fill: PAL.crimson, lw: 2.4 });
  shape(ctx, ellipsePts(58, 26, 6, 4, 8), rng, { fill: PAL.orange, stroke: 'none' });
  eye(ctx, rng, 28, 66, 4.2, 0.4, 0, 0.5);
  eye(ctx, rng, 44, 66, 4.2, 0.4, 0, 0.5);
};

const drawMegaGatherer: Drawer = (ctx, rng) => {
  ground(ctx, rng, 50, 92, 42);
  brickBlock(ctx, rng, 10, 46, 70, 38, 8, { front: PAL.gold, top: PAL.goldHi, side: PAL.goldDark }, 4);
  line(ctx, [{ x: 46, y: 46 }, { x: 46, y: 16 }], rng, 3.2, PAL.steelDark);
  shape(ctx, ellipsePts(46, 14, 18, 9, 12), rng, { fill: PAL.steel, lw: 2.6 });
  stud(ctx, rng, 24, 28, 6, PAL.yellowHi, PAL.gold);
  stud(ctx, rng, 68, 26, 6, PAL.yellowHi, PAL.gold);
  stud(ctx, rng, 80, 58, 7, PAL.goldHi, PAL.gold);
  eye(ctx, rng, 34, 64, 4.4, 0.4, 0, 0.5);
  eye(ctx, rng, 52, 64, 4.4, 0.4, 0, 0.5);
};

const drawFrozenRazor: Drawer = (ctx, rng) => {
  const plate = rectPts(6, 56, 88, 30, 4);
  shape(ctx, plate, rng, { fill: PAL.ice, lw: 3 });
  shape(ctx, ellipsePts(50, 78, 34, 8, 14), rng, { fill: PAL.yellow, lw: 2, sketch: false });
  spikeNub(ctx, rng, 22, 58, 20);
  spikeNub(ctx, rng, 40, 54, 26);
  spikeNub(ctx, rng, 58, 54, 24);
  spikeNub(ctx, rng, 74, 58, 18);
  eye(ctx, rng, 40, 74, 3.8, 0.2, 0, 0.5);
  eye(ctx, rng, 56, 74, 3.8, 0.2, 0, 0.5);
};

const drawBoomerangStorm: Drawer = (ctx, rng) => {
  ground(ctx, rng, 50, 91, 44);
  brickBlock(ctx, rng, 8, 54, 78, 32, 8, { front: PAL.boom, top: PAL.boomHi, side: PAL.boomDeep }, 4);
  mortar(ctx, rng, 8, 54, 78, 32, 2);
  brickBlock(ctx, rng, 22, 30, 40, 24, 7, { front: PAL.boom, top: PAL.boomHi, side: PAL.boomDeep }, 2);
  mortar(ctx, rng, 22, 30, 40, 24, 2);
  drawBoom(ctx, rng, 28, 18, 0.48);
  drawBoom(ctx, rng, 52, 12, 0.56);
  drawBoom(ctx, rng, 76, 18, 0.48);
  eye(ctx, rng, 32, 68, 4.4, 0.4, 0, 0.5);
  eye(ctx, rng, 50, 68, 4.4, 0.4, 0, 0.5);
};

const drawSuperMagnet: Drawer = (ctx, rng) => {
  ground(ctx, rng, 50, 91, 44);
  brickBlock(ctx, rng, 8, 52, 76, 34, 8, { front: PAL.magnet, top: PAL.magnetHi, side: PAL.magnetDeep }, 4);
  mortar(ctx, rng, 8, 52, 76, 34, 2);
  drawHorseshoe(ctx, rng, 28, 28, 0.72);
  drawHorseshoe(ctx, rng, 50, 20, 0.86);
  drawHorseshoe(ctx, rng, 74, 28, 0.72);
  eye(ctx, rng, 32, 68, 4.4, 0.3, 0, 0.5);
  eye(ctx, rng, 50, 68, 4.4, 0.3, 0, 0.5);
};

const drawPrismLaser: Drawer = (ctx, rng) => {
  ground(ctx, rng, 50, 91, 42);
  brickBlock(ctx, rng, 10, 54, 70, 32, 8, { front: PAL.laser, top: PAL.laserHi, side: PAL.laserDeep }, 3);
  mortar(ctx, rng, 10, 54, 70, 32, 2);
  brickBlock(ctx, rng, 16, 30, 28, 24, 7, { front: PAL.ice, top: PAL.iceTop, side: PAL.iceSide }, 2);
  mortar(ctx, rng, 16, 30, 28, 24, 2);
  brickBlock(ctx, rng, 46, 28, 26, 22, 6, { front: PAL.zapBlue, top: PAL.blueTop, side: PAL.zapDeep }, 2);
  mortar(ctx, rng, 46, 28, 26, 22, 2);
  drawLaserNozzle(ctx, rng, 48, 34, 1.02);
  shape(ctx, ellipsePts(24, 22, 5, 5, 8), rng, { fill: PAL.iceTop, lw: 1.8, sketch: false });
  line(ctx, [{ x: 58, y: 18 }, { x: 64, y: 8 }, { x: 60, y: 14 }, { x: 70, y: 6 }], rng, 2.2, PAL.zapHi);
  eye(ctx, rng, 28, 68, 4.2, 0.4, 0, 0.5);
  eye(ctx, rng, 46, 68, 4.2, 0.4, 0, 0.5);
};

const drawMeltdownLaser: Drawer = (ctx, rng) => {
  ground(ctx, rng, 50, 91, 42);
  brickBlock(ctx, rng, 10, 54, 70, 32, 8, { front: PAL.acid, top: PAL.acidHi, side: PAL.acidDeep }, 3);
  mortar(ctx, rng, 10, 54, 70, 32, 2);
  brickBlock(ctx, rng, 16, 30, 30, 24, 7, { front: PAL.laser, top: PAL.laserHi, side: PAL.laserDeep }, 2);
  mortar(ctx, rng, 16, 30, 30, 24, 2);
  drawLaserNozzle(ctx, rng, 46, 32, 1.0);
  shape(ctx, ellipsePts(74, 52, 12, 10, 12), rng, { fill: PAL.crimson, lw: 2.4 });
  shape(ctx, ellipsePts(74, 48, 6, 4, 8), rng, { fill: PAL.orange, stroke: 'none' });
  line(ctx, [{ x: 74, y: 42 }, { x: 80, y: 30 }], rng, 2.2, PAL.gold);
  eye(ctx, rng, 28, 68, 4.2, 0.35, 0, 0.5);
  eye(ctx, rng, 46, 68, 4.2, 0.35, 0, 0.5);
};

const drawLaserCastle: Drawer = (ctx, rng) => {
  ground(ctx, rng, 50, 92, 44);
  brickBlock(ctx, rng, 8, 42, 72, 42, 8, { front: PAL.red, top: PAL.redTop, side: PAL.redSide }, 4);
  mortar(ctx, rng, 8, 42, 72, 42, 3);
  brickBlock(ctx, rng, 18, 20, 48, 24, 7, { front: PAL.laser, top: PAL.laserHi, side: PAL.laserDeep }, 2);
  mortar(ctx, rng, 18, 20, 48, 24, 2);
  drawLaserNozzle(ctx, rng, 46, 24, 0.95);
  drawRepairCross(ctx, rng, 28, 62, 1.0);
  drawRepairArm(ctx, rng, 58, 40, 1.05);
  eye(ctx, rng, 30, 68, 4.6, 0.35, 0, 0.5);
  eye(ctx, rng, 48, 68, 4.6, 0.35, 0, 0.5);
};

const drawStarBlaster: Drawer = (ctx, rng) => {
  ground(ctx, rng, 50, 91, 42);
  brickBlock(ctx, rng, 8, 54, 74, 32, 8, { front: PAL.blue, top: PAL.blueTop, side: PAL.blueSide }, 3);
  mortar(ctx, rng, 8, 54, 74, 32, 2);
  brickBlock(ctx, rng, 16, 30, 30, 24, 7, { front: PAL.laser, top: PAL.laserHi, side: PAL.laserDeep }, 2);
  mortar(ctx, rng, 16, 30, 30, 24, 2);
  shape(ctx, rectPts(48, 36, 24, 12, 3), rng, { fill: PAL.gray, lw: 2.4 });
  shape(ctx, ellipsePts(74, 42, 3, 6, 8), rng, { fill: INK, lw: 1.5, sketch: false });
  drawLaserNozzle(ctx, rng, 44, 28, 0.92);
  drawBoom(ctx, rng, 78, 18, 0.5);
  eye(ctx, rng, 28, 68, 4.2, 0.4, 0, 0.5);
  eye(ctx, rng, 46, 68, 4.2, 0.4, 0, 0.5);
};

const drawSpikePit: Drawer = (ctx, rng) => {
  const plate = rectPts(6, 56, 88, 30, 4);
  shape(ctx, plate, rng, { fill: PAL.steel, lw: 3 });
  hatch(ctx, rectPts(8, 72, 84, 12, 3), rng, PAL.steelDark, 4, 1, 0.28);
  shape(ctx, ellipsePts(50, 78, 34, 8, 14), rng, { fill: PAL.yellow, lw: 2, sketch: false });
  spikeNub(ctx, rng, 22, 58, 20);
  spikeNub(ctx, rng, 40, 54, 26);
  spikeNub(ctx, rng, 58, 54, 24);
  spikeNub(ctx, rng, 74, 58, 18);
  brickBlock(ctx, rng, 36, 40, 28, 18, 5, { front: PAL.magnet, top: PAL.magnetHi, side: PAL.magnetDeep }, 2);
  drawHorseshoe(ctx, rng, 50, 46, 0.62);
  eye(ctx, rng, 40, 74, 3.8, 0.2, 0, 0.5);
  eye(ctx, rng, 56, 74, 3.8, 0.2, 0, 0.5);
};

const drawSurpriseParty: Drawer = (ctx, rng) => {
  trickBugBody(ctx, rng, PAL.trick, PAL.trickHi, PAL.trickDeep);
  brickBlock(ctx, rng, 62, 28, 22, 16, 4, { front: PAL.magnet, top: PAL.magnetHi, side: PAL.magnetDeep }, 1);
  drawHorseshoe(ctx, rng, 74, 34, 0.48);
  shape(ctx, ellipsePts(26, 70, 12, 10, 12), rng, { fill: PAL.crimson, lw: 2.4 });
  shape(ctx, ellipsePts(26, 66, 6, 4, 8), rng, { fill: PAL.orange, stroke: 'none' });
  line(ctx, [{ x: 26, y: 60 }, { x: 20, y: 50 }], rng, 2.2, PAL.gold);
  stud(ctx, rng, 50, 30, 5, PAL.yellowHi, PAL.goldDark);
};

const drawFixItFactory: Drawer = (ctx, rng) => {
  ground(ctx, rng, 50, 92, 44);
  brickBlock(ctx, rng, 8, 44, 72, 40, 8, { front: PAL.red, top: PAL.redTop, side: PAL.redSide }, 3);
  mortar(ctx, rng, 8, 44, 72, 40, 2);
  brickBlock(ctx, rng, 20, 22, 36, 22, 6, { front: PAL.gold, top: PAL.goldHi, side: PAL.goldDark }, 2);
  mortar(ctx, rng, 20, 22, 36, 22, 2);
  drawRepairCross(ctx, rng, 28, 62, 1.05);
  drawRepairArm(ctx, rng, 60, 38, 1.1);
  stud(ctx, rng, 76, 56, 7, PAL.goldHi, PAL.gold);
  eye(ctx, rng, 30, 68, 4.4, 0.35, 0, 0.5);
  eye(ctx, rng, 46, 68, 4.4, 0.35, 0, 0.5);
};

const drawSkySweeper: Drawer = (ctx, rng) => {
  ground(ctx, rng, 50, 91, 42);
  brickBlock(ctx, rng, 10, 52, 68, 32, 8, { front: PAL.orange, top: PAL.orangeHi, side: PAL.orangeDark }, 3);
  mortar(ctx, rng, 10, 52, 68, 32, 2);
  brickBlock(ctx, rng, 18, 30, 32, 22, 7, { front: PAL.boom, top: PAL.boomHi, side: PAL.boomDeep }, 2);
  mortar(ctx, rng, 18, 30, 32, 22, 2);
  line(ctx, [{ x: 52, y: 28 }, { x: 74, y: 14 }], rng, 3, PAL.orangeDark);
  coil(ctx, rng, 64, 54, 32, false);
  drawBoom(ctx, rng, 78, 22, 0.52);
  eye(ctx, rng, 28, 66, 4.2, 0.35, 0, 0.5);
  eye(ctx, rng, 46, 66, 4.2, 0.35, 0, 0.5);
};

const drawIceKnight: Drawer = (ctx, rng) => {
  ground(ctx, rng, 48, 91, 42);
  brickBlock(ctx, rng, 10, 52, 60, 32, 7, { front: PAL.ice, top: PAL.iceTop, side: PAL.iceSide }, 3);
  mortar(ctx, rng, 10, 52, 60, 32, 2);
  brickBlock(ctx, rng, 16, 30, 28, 22, 6, { front: PAL.repair, top: PAL.repairHi, side: PAL.repairDeep }, 2);
  mortar(ctx, rng, 16, 30, 28, 22, 2);
  shape(ctx, ellipsePts(76, 42, 14, 12, 12), rng, { fill: PAL.glove, lw: 2.6 });
  drawRepairCross(ctx, rng, 28, 66, 0.95);
  drawRepairArm(ctx, rng, 52, 36, 1.0);
  shape(ctx, ellipsePts(22, 24, 5, 5, 8), rng, { fill: PAL.iceTop, lw: 1.8, sketch: false });
  eye(ctx, rng, 28, 68, 4.2, 0.35, 0, 0.5);
  eye(ctx, rng, 44, 68, 4.2, 0.35, 0, 0.5);
};

const drawThunderTrick: Drawer = (ctx, rng) => {
  trickBugBody(ctx, rng, PAL.zapBlue, PAL.blueTop, PAL.zapDeep);
  brickBlock(ctx, rng, 58, 26, 24, 14, 4, { front: PAL.orange, top: PAL.orangeHi, side: PAL.orangeDark }, 1);
  line(ctx, [{ x: 70, y: 30 }, { x: 86, y: 18 }], rng, 2.8, PAL.orangeDark);
  line(ctx, [{ x: 64, y: 22 }, { x: 70, y: 10 }, { x: 66, y: 16 }, { x: 76, y: 6 }], rng, 2.4, PAL.zapHi);
  stud(ctx, rng, 48, 30, 5, PAL.yellowHi, PAL.goldDark);
};

function trickBugBody(ctx: CanvasRenderingContext2D, rng: Rng, fill: string, hi: string, deep: string) {
  ground(ctx, rng, 50, 90, 34);
  shape(ctx, ellipsePts(50, 58, 32, 26, 18), rng, { fill, lw: 3.3 });
  hatch(ctx, ellipsePts(62, 64, 16, 12, 12), rng, deep, 4, 1.1, 0.35);
  shape(ctx, ellipsePts(36, 50, 10, 8, 12), rng, { fill: hi, lw: 2.2 });
  eye(ctx, rng, 36, 54, 6.2, -0.45, 0, 0.5);
  eye(ctx, rng, 52, 54, 6.2, -0.35, 0, 0.5);
  const mouth: Pt[] = [
    { x: 34, y: 68 },
    { x: 52, y: 68 },
    { x: 49, y: 74 },
    { x: 43, y: 76 },
    { x: 37, y: 74 },
  ];
  shape(ctx, mouth, rng, { fill: PAL.mouth, lw: 1.8, sketch: false });
  stud(ctx, rng, 70, 30, 9, PAL.yellowHi, PAL.goldDark);
}

const drawBrickTrick: Drawer = (ctx, rng) => {
  trickBugBody(ctx, rng, PAL.trick, PAL.trickHi, PAL.trickDeep);
};

const drawBrickTrickOpen: Drawer = (ctx, rng) => {
  ground(ctx, rng, 48, 89, 40);
  brickBlock(ctx, rng, 10, 56, 66, 32, 8, { front: PAL.trick, top: PAL.trickHi, side: PAL.trickDeep }, 4);
  mortar(ctx, rng, 10, 56, 66, 32, 2);
  brickBlock(ctx, rng, 20, 28, 40, 28, 7, { front: PAL.trick, top: PAL.trickHi, side: PAL.trickDeep }, 2);
  mortar(ctx, rng, 20, 28, 40, 28, 2);
  eye(ctx, rng, 32, 44, 5.2, 0.55, 0, 0.55);
  eye(ctx, rng, 46, 44, 5.2, 0.55, 0, 0.55);
  shape(ctx, ellipsePts(78, 70, 10, 8, 12), rng, { fill: PAL.trickHi, lw: 2.2 });
  eye(ctx, rng, 75, 68, 2.6, 0.3, 0, 0.5);
  eye(ctx, rng, 82, 68, 2.6, 0.3, 0, 0.5);
};

function drawTrickMerge(front: string, top: string, side: string, accent: 'gun' | 'lob' | 'fist' | 'wall' | 'ice' | 'spike' | 'glue' | 'bank' | 'bomb' | 'spring' | 'zap' | 'acid' | 'twin'): Drawer {
  return (ctx, rng) => {
    if (accent === 'spike' || accent === 'glue' || accent === 'bomb') {
      ground(ctx, rng, 50, 92, 36);
      shape(ctx, ellipsePts(50, 70, 34, 16, 16), rng, { fill: front, lw: 3 });
      if (accent === 'spike') {
        line(ctx, [{ x: 28, y: 62 }, { x: 32, y: 46 }], rng, 2.6, side);
        line(ctx, [{ x: 50, y: 60 }, { x: 50, y: 42 }], rng, 2.6, side);
        line(ctx, [{ x: 70, y: 62 }, { x: 66, y: 46 }], rng, 2.6, side);
      } else if (accent === 'glue') {
        shape(ctx, ellipsePts(50, 74, 22, 8, 12), rng, { fill: PAL.yellow, lw: 2 });
      } else {
        shape(ctx, ellipsePts(50, 68, 14, 12, 12), rng, { fill: PAL.bomb, lw: 2.4 });
        line(ctx, [{ x: 50, y: 56 }, { x: 58, y: 46 }], rng, 2.2, PAL.orange);
      }
      eye(ctx, rng, 38, 68, 4.4, -0.3, 0, 0.5);
      eye(ctx, rng, 52, 68, 4.4, -0.2, 0, 0.5);
      stud(ctx, rng, 70, 52, 6, PAL.yellowHi, PAL.goldDark);
      return;
    }
    ground(ctx, rng, 48, 89, 40);
    brickBlock(ctx, rng, 10, 58, 64, 30, 8, { front, top, side }, 4);
    if (accent === 'wall') {
      brickBlock(ctx, rng, 16, 30, 52, 28, 8, { front: PAL.red, top: PAL.redTop, side: PAL.redSide }, 3);
    } else if (accent === 'gun' || accent === 'ice' || accent === 'zap' || accent === 'acid') {
      brickBlock(ctx, rng, 20, 30, 34, 26, 7, { front, top, side }, 2);
      shape(ctx, rectPts(52, 36, 32, 12, 3), rng, { fill: PAL.gray, lw: 2.6 });
      shape(ctx, rectPts(80, 33, 10, 18, 3), rng, { fill: PAL.grayDark, lw: 2.4 });
    } else if (accent === 'lob') {
      brickBlock(ctx, rng, 20, 30, 34, 26, 7, { front, top, side }, 2);
      line(ctx, [{ x: 54, y: 28 }, { x: 78, y: 16 }], rng, 3.2, side);
      shape(ctx, ellipsePts(82, 14, 6, 6, 10), rng, { fill: top, lw: 2 });
    } else if (accent === 'fist') {
      brickBlock(ctx, rng, 18, 30, 32, 26, 7, { front, top, side }, 2);
      shape(ctx, ellipsePts(72, 40, 14, 12, 12), rng, { fill: PAL.glove, lw: 2.6 });
    } else if (accent === 'bank') {
      brickBlock(ctx, rng, 20, 30, 36, 26, 7, { front: PAL.gold, top: PAL.goldHi, side: PAL.goldDark }, 2);
      stud(ctx, rng, 62, 24, 6, PAL.goldHi, PAL.goldDark);
    } else if (accent === 'spring') {
      brickBlock(ctx, rng, 20, 34, 34, 22, 7, { front, top, side }, 2);
      line(ctx, [{ x: 58, y: 34 }, { x: 58, y: 16 }, { x: 70, y: 22 }, { x: 70, y: 10 }], rng, 2.8, PAL.greenDark);
    } else if (accent === 'twin') {
      brickBlock(ctx, rng, 16, 28, 28, 26, 7, { front, top, side }, 2);
      brickBlock(ctx, rng, 48, 28, 28, 26, 7, { front, top, side }, 2);
    }
    eye(ctx, rng, 30, 50, 4.4, 0.5, 0, 0.55);
    eye(ctx, rng, 43, 50, 4.4, 0.5, 0, 0.55);
    stud(ctx, rng, 74, 22, 6, PAL.yellowHi, PAL.goldDark);
  };
}

function drawXray(step: 0 | 1): Drawer {
  return (ctx, rng) => {
    ground(ctx, rng, 50, 90, 32);
    const bob = step === 0 ? 0 : 2;
    shape(ctx, ellipsePts(52, 58 + bob, 28, 22, 16), rng, { fill: PAL.xray, lw: 3.2 });
    hatch(ctx, ellipsePts(62, 64 + bob, 14, 10, 10), rng, PAL.xrayDeep, 4, 1, 0.3);
    shape(ctx, ellipsePts(34, 52 + bob, 12, 11, 12), rng, { fill: PAL.xrayHi, lw: 2.4 });
    shape(ctx, ellipsePts(34, 52 + bob, 7, 7, 10), rng, { fill: '#e8fbff', lw: 1.8, sketch: false });
    eye(ctx, rng, 34, 52 + bob, 4.2, -0.2, 0, 0.45);
    eye(ctx, rng, 50, 52 + bob, 5.4, -0.35, 0, 0.5);
    line(ctx, [{ x: 28, y: 40 + bob }, { x: 22, y: 26 + bob }], rng, 2.2);
    line(ctx, [{ x: 40, y: 38 + bob }, { x: 46, y: 24 + bob }], rng, 2.2);
    line(ctx, [{ x: 24, y: 70 + bob }, { x: 16, y: 84 }], rng, 2.6, PAL.xrayDeep);
    line(ctx, [{ x: 70, y: 70 + bob }, { x: 80, y: 84 }], rng, 2.6, PAL.xrayDeep);
  };
}

function boomShape(cx: number, cy: number, s = 1): Pt[] {
  return [
    { x: cx - 24 * s, y: cy + 2 * s },
    { x: cx - 16 * s, y: cy - 8 * s },
    { x: cx - 4 * s, y: cy - 18 * s },
    { x: cx + 6 * s, y: cy - 14 * s },
    { x: cx + 2 * s, y: cy - 4 * s },
    { x: cx + 16 * s, y: cy + 2 * s },
    { x: cx + 24 * s, y: cy + 12 * s },
    { x: cx + 14 * s, y: cy + 16 * s },
    { x: cx + 4 * s, y: cy + 6 * s },
    { x: cx - 8 * s, y: cy + 14 * s },
    { x: cx - 20 * s, y: cy + 12 * s },
  ];
}

function drawBoom(ctx: CanvasRenderingContext2D, rng: Rng, cx: number, cy: number, s = 1) {
  shape(ctx, boomShape(cx, cy, s), rng, { fill: PAL.boom, lw: 2.4 });
  shape(ctx, boomShape(cx - 1 * s, cy - 1 * s, s * 0.55), rng, { fill: PAL.boomHi, lw: 1.4, sketch: false });
}

function drawHorseshoe(ctx: CanvasRenderingContext2D, rng: Rng, cx: number, cy: number, s = 1) {
  const outer: Pt[] = [
    { x: cx - 14 * s, y: cy + 12 * s },
    { x: cx - 14 * s, y: cy - 2 * s },
    { x: cx - 8 * s, y: cy - 14 * s },
    { x: cx + 8 * s, y: cy - 14 * s },
    { x: cx + 14 * s, y: cy - 2 * s },
    { x: cx + 14 * s, y: cy + 12 * s },
    { x: cx + 7 * s, y: cy + 12 * s },
    { x: cx + 7 * s, y: cy - 1 * s },
    { x: cx + 3 * s, y: cy - 7 * s },
    { x: cx - 3 * s, y: cy - 7 * s },
    { x: cx - 7 * s, y: cy - 1 * s },
    { x: cx - 7 * s, y: cy + 12 * s },
  ];
  shape(ctx, outer, rng, { fill: PAL.steel, lw: 2.4 });
  shape(ctx, rectPts(cx - 15 * s, cy + 8 * s, 9 * s, 8 * s, 2), rng, { fill: PAL.red, lw: 1.8 });
  shape(ctx, rectPts(cx + 6 * s, cy + 8 * s, 9 * s, 8 * s, 2), rng, { fill: PAL.blue, lw: 1.8 });
}

const drawBoomerangStud: Drawer = (ctx, rng) => {
  drawBoom(ctx, rng, 50, 52, 1.15);
};

const drawBoomerangBrick: Drawer = (ctx, rng) => {
  ground(ctx, rng, 48, 89, 40);
  brickBlock(ctx, rng, 12, 56, 62, 32, 8, { front: PAL.boom, top: PAL.boomHi, side: PAL.boomDeep }, 4);
  mortar(ctx, rng, 12, 56, 62, 32, 2);
  brickBlock(ctx, rng, 22, 30, 38, 26, 7, { front: PAL.boom, top: PAL.boomHi, side: PAL.boomDeep }, 2);
  mortar(ctx, rng, 22, 30, 38, 26, 2);
  drawBoom(ctx, rng, 74, 26, 0.72);
  eye(ctx, rng, 32, 46, 4.6, 0.45, 0, 0.55);
  eye(ctx, rng, 46, 46, 4.6, 0.45, 0, 0.55);
};

const drawMagnetBrick: Drawer = (ctx, rng) => {
  ground(ctx, rng, 48, 89, 40);
  brickBlock(ctx, rng, 12, 54, 64, 34, 8, { front: PAL.magnet, top: PAL.magnetHi, side: PAL.magnetDeep }, 4);
  mortar(ctx, rng, 12, 54, 64, 34, 2);
  drawHorseshoe(ctx, rng, 52, 28, 1);
  eye(ctx, rng, 32, 68, 4.4, 0.3, 0, 0.5);
  eye(ctx, rng, 48, 68, 4.4, 0.3, 0, 0.5);
};

type MergeAccent = 'gun' | 'lob' | 'fist' | 'wall' | 'ice' | 'spike' | 'glue' | 'bank' | 'bomb' | 'spring' | 'zap' | 'acid' | 'trick' | 'twin';

function drawFloorMerge(ctx: CanvasRenderingContext2D, rng: Rng, kind: 'boom' | 'magnet' | 'laser' | 'repair', accent: 'spike' | 'glue' | 'bomb') {
  if (accent === 'spike') {
    const plate = rectPts(8, 58, 84, 28, 4);
    shape(ctx, plate, rng, { fill: PAL.steel, lw: 3 });
    hatch(ctx, rectPts(10, 72, 80, 12, 3), rng, PAL.steelDark, 4, 1, 0.28);
    for (const x of [22, 38, 54, 70]) stud(ctx, rng, x, 62, 5, PAL.steelHi, PAL.steel);
    spikeNub(ctx, rng, 24, 60, 22);
    spikeNub(ctx, rng, 40, 58, 28);
    spikeNub(ctx, rng, 56, 58, 26);
    spikeNub(ctx, rng, 72, 60, 20);
    eye(ctx, rng, 40, 74, 4.2, 0.3, 0, 0.5);
    eye(ctx, rng, 56, 74, 4.2, 0.3, 0, 0.5);
  } else if (accent === 'glue') {
    const splat = ellipsePts(50, 72, 44, 20, 26, rng, 0.35);
    shape(ctx, splat, rng, { fill: PAL.yellow, lw: 3 });
    shape(ctx, ellipsePts(50, 73, 30, 11, 20), rng, { stroke: INK, lw: 2, sketch: false });
    shape(ctx, ellipsePts(34, 62, 8, 3, 10), rng, { fill: PAL.yellowHi, stroke: 'none' });
    eye(ctx, rng, 40, 70, 3.6, 0.2, 0, 0.5);
    eye(ctx, rng, 54, 70, 3.6, 0.2, 0, 0.5);
  } else {
    const plate = rectPts(10, 58, 80, 28, 6);
    shape(ctx, plate, rng, { fill: PAL.bomb, lw: 3 });
    hatch(ctx, rectPts(12, 72, 76, 12, 3), rng, INK, 4, 1, 0.22);
    shape(ctx, ellipsePts(50, 58, 22, 18, 16), rng, { fill: PAL.crimson, lw: 3 });
    shape(ctx, ellipsePts(50, 52, 10, 6, 10), rng, { fill: PAL.orange, stroke: 'none' });
    line(ctx, [{ x: 50, y: 40 }, { x: 58, y: 28 }], rng, 2.4, PAL.gold);
    eye(ctx, rng, 42, 62, 3.8, 0.2, 0, 0.5);
    eye(ctx, rng, 56, 62, 3.8, 0.2, 0, 0.5);
  }
  if (kind === 'boom') drawBoom(ctx, rng, 78, 52, 0.55);
  else if (kind === 'magnet') drawHorseshoe(ctx, rng, 78, 50, 0.62);
  else if (kind === 'laser') drawLaserNozzle(ctx, rng, 48, 36, 0.95);
  else {
    drawRepairCross(ctx, rng, 26, 70, 0.85);
    drawRepairArm(ctx, rng, 64, 46, 1.05);
  }
}

function drawBoomMerge(front: string, top: string, side: string, accent: MergeAccent): Drawer {
  return (ctx, rng) => {
    if (accent === 'spike' || accent === 'glue' || accent === 'bomb') {
      drawFloorMerge(ctx, rng, 'boom', accent);
      return;
    }
    ground(ctx, rng, 48, 89, 40);
    brickBlock(ctx, rng, 10, 58, 64, 30, 8, { front, top, side }, 4);
    mortar(ctx, rng, 10, 58, 64, 30, 2);
    if (accent === 'wall') {
      brickBlock(ctx, rng, 16, 30, 52, 28, 8, { front: PAL.red, top: PAL.redTop, side: PAL.redSide }, 3);
      mortar(ctx, rng, 16, 30, 52, 28, 2);
    } else if (accent === 'gun' || accent === 'ice' || accent === 'zap' || accent === 'acid') {
      brickBlock(ctx, rng, 20, 30, 34, 26, 7, { front, top, side }, 2);
      mortar(ctx, rng, 20, 30, 34, 26, 2);
      shape(ctx, rectPts(52, 36, 28, 12, 3), rng, { fill: PAL.gray, lw: 2.4 });
    } else if (accent === 'lob') {
      brickBlock(ctx, rng, 20, 30, 34, 26, 7, { front, top, side }, 2);
      mortar(ctx, rng, 20, 30, 34, 26, 2);
      line(ctx, [{ x: 54, y: 28 }, { x: 76, y: 16 }], rng, 3, side);
    } else if (accent === 'fist') {
      brickBlock(ctx, rng, 18, 30, 32, 26, 7, { front, top, side }, 2);
      mortar(ctx, rng, 18, 30, 32, 26, 2);
      shape(ctx, ellipsePts(72, 40, 14, 12, 12), rng, { fill: PAL.glove, lw: 2.6 });
    } else if (accent === 'bank') {
      brickBlock(ctx, rng, 20, 30, 36, 26, 7, { front: PAL.gold, top: PAL.goldHi, side: PAL.goldDark }, 2);
      mortar(ctx, rng, 20, 30, 36, 26, 2);
    } else if (accent === 'spring') {
      brickBlock(ctx, rng, 20, 34, 34, 22, 7, { front, top, side }, 2);
      mortar(ctx, rng, 20, 34, 34, 22, 2);
      line(ctx, [{ x: 58, y: 34 }, { x: 58, y: 16 }, { x: 70, y: 22 }], rng, 2.8, PAL.greenDark);
    } else if (accent === 'trick') {
      brickBlock(ctx, rng, 20, 30, 36, 26, 7, { front: PAL.trick, top: PAL.trickHi, side: PAL.trickDeep }, 2);
      mortar(ctx, rng, 20, 30, 36, 26, 2);
      stud(ctx, rng, 70, 22, 6, PAL.yellowHi, PAL.goldDark);
    } else if (accent === 'twin') {
      brickBlock(ctx, rng, 16, 28, 28, 26, 7, { front, top, side }, 2);
      mortar(ctx, rng, 16, 28, 28, 26, 2);
      brickBlock(ctx, rng, 48, 28, 28, 26, 7, { front, top, side }, 2);
      mortar(ctx, rng, 48, 28, 28, 26, 2);
      drawBoom(ctx, rng, 28, 18, 0.48);
      drawBoom(ctx, rng, 68, 18, 0.48);
    }
    if (accent !== 'twin') drawBoom(ctx, rng, 76, 22, 0.58);
    eye(ctx, rng, 30, 70, 4.4, 0.5, 0, 0.55);
    eye(ctx, rng, 43, 70, 4.4, 0.5, 0, 0.55);
  };
}

function drawMagnetMerge(front: string, top: string, side: string, accent: MergeAccent): Drawer {
  return (ctx, rng) => {
    if (accent === 'spike' || accent === 'glue' || accent === 'bomb') {
      drawFloorMerge(ctx, rng, 'magnet', accent);
      return;
    }
    ground(ctx, rng, 48, 89, 40);
    brickBlock(ctx, rng, 10, 58, 64, 30, 8, { front, top, side }, 4);
    mortar(ctx, rng, 10, 58, 64, 30, 2);
    if (accent === 'wall') {
      brickBlock(ctx, rng, 16, 30, 52, 28, 8, { front: PAL.red, top: PAL.redTop, side: PAL.redSide }, 3);
      mortar(ctx, rng, 16, 30, 52, 28, 2);
    } else if (accent === 'gun' || accent === 'ice' || accent === 'zap' || accent === 'acid') {
      brickBlock(ctx, rng, 20, 30, 34, 26, 7, { front, top, side }, 2);
      mortar(ctx, rng, 20, 30, 34, 26, 2);
      shape(ctx, rectPts(52, 36, 28, 12, 3), rng, { fill: PAL.gray, lw: 2.4 });
    } else if (accent === 'lob') {
      brickBlock(ctx, rng, 20, 30, 34, 26, 7, { front, top, side }, 2);
      mortar(ctx, rng, 20, 30, 34, 26, 2);
      line(ctx, [{ x: 54, y: 28 }, { x: 76, y: 16 }], rng, 3, side);
    } else if (accent === 'fist') {
      brickBlock(ctx, rng, 18, 30, 32, 26, 7, { front, top, side }, 2);
      mortar(ctx, rng, 18, 30, 32, 26, 2);
      shape(ctx, ellipsePts(72, 40, 14, 12, 12), rng, { fill: PAL.glove, lw: 2.6 });
    } else if (accent === 'bank') {
      brickBlock(ctx, rng, 20, 30, 36, 26, 7, { front: PAL.gold, top: PAL.goldHi, side: PAL.goldDark }, 2);
      mortar(ctx, rng, 20, 30, 36, 26, 2);
    } else if (accent === 'spring') {
      brickBlock(ctx, rng, 20, 34, 34, 22, 7, { front, top, side }, 2);
      mortar(ctx, rng, 20, 34, 34, 22, 2);
      line(ctx, [{ x: 58, y: 34 }, { x: 58, y: 16 }, { x: 70, y: 22 }], rng, 2.8, PAL.greenDark);
    } else if (accent === 'trick') {
      brickBlock(ctx, rng, 20, 30, 36, 26, 7, { front: PAL.trick, top: PAL.trickHi, side: PAL.trickDeep }, 2);
      mortar(ctx, rng, 20, 30, 36, 26, 2);
      stud(ctx, rng, 70, 22, 6, PAL.yellowHi, PAL.goldDark);
    } else if (accent === 'twin') {
      brickBlock(ctx, rng, 14, 46, 60, 36, 8, { front, top, side }, 4);
      mortar(ctx, rng, 14, 46, 60, 36, 2);
    }
    drawHorseshoe(ctx, rng, accent === 'twin' ? 50 : 74, accent === 'twin' ? 24 : 24, accent === 'twin' ? 1.25 : 0.78);
    eye(ctx, rng, 30, 70, 4.4, 0.5, 0, 0.55);
    eye(ctx, rng, 43, 70, 4.4, 0.5, 0, 0.55);
  };
}

const drawMagnetBoomerang: Drawer = (ctx, rng) => {
  drawBoomerangBrick(ctx, rng);
  drawHorseshoe(ctx, rng, 24, 24, 0.72);
};

const drawBubbleBug: Drawer = (ctx, rng) => {
  ground(ctx, rng, 50, 90, 32);
  line(ctx, [{ x: 38, y: 70 }, { x: 32, y: 82 }], rng, 2.2, PAL.bubbleDeep);
  line(ctx, [{ x: 50, y: 72 }, { x: 50, y: 84 }], rng, 2.2, PAL.bubbleDeep);
  line(ctx, [{ x: 62, y: 70 }, { x: 68, y: 82 }], rng, 2.2, PAL.bubbleDeep);
  shape(ctx, ellipsePts(50, 58, 24, 18, 16), rng, { fill: PAL.bubble, lw: 3 });
  line(ctx, [{ x: 40, y: 44 }, { x: 34, y: 32 }], rng, 2, PAL.bubbleDeep);
  line(ctx, [{ x: 56, y: 44 }, { x: 62, y: 32 }], rng, 2, PAL.bubbleDeep);
  eye(ctx, rng, 42, 56, 4.2, -0.2, 0, 0.5);
  eye(ctx, rng, 56, 56, 4.2, -0.2, 0, 0.5);
  shape(ctx, ellipsePts(50, 54, 34, 28, 16), rng, { fill: 'rgba(180,230,255,0.28)', lw: 2.4 });
  shape(ctx, ellipsePts(38, 42, 8, 6, 10), rng, { fill: PAL.bubbleHi, lw: 1.8, sketch: false });
};

function drawTunnelWorm(step: 0 | 1): Drawer {
  return (ctx, rng) => {
    ground(ctx, rng, 50, 90, 34);
    const bob = step === 0 ? 0 : 2;
    shape(ctx, ellipsePts(62, 62 + bob, 16, 14, 12), rng, { fill: PAL.wormDeep, lw: 2.6 });
    shape(ctx, ellipsePts(46, 58 + bob, 16, 15, 12), rng, { fill: PAL.worm, lw: 2.8 });
    shape(ctx, ellipsePts(30, 54 + bob, 16, 16, 12), rng, { fill: PAL.wormHi, lw: 2.8 });
    eye(ctx, rng, 24, 52 + bob, 4.2, -0.3, 0, 0.5);
    eye(ctx, rng, 36, 52 + bob, 4.2, -0.2, 0, 0.5);
  };
}

function drawMedicMoth(step: 0 | 1): Drawer {
  return (ctx, rng) => {
    const flap = step === 0 ? 0 : 4;
    shape(ctx, ellipsePts(28, 48 - flap, 18, 12, 12), rng, { fill: PAL.medicHi, lw: 2.4 });
    shape(ctx, ellipsePts(72, 48 - flap, 18, 12, 12), rng, { fill: PAL.medicHi, lw: 2.4 });
    shape(ctx, ellipsePts(50, 60, 16, 18, 14), rng, { fill: PAL.medic, lw: 3 });
    eye(ctx, rng, 43, 48, 3.8, -0.15, 0, 0.5);
    eye(ctx, rng, 57, 48, 3.8, -0.15, 0, 0.5);
    shape(ctx, rectPts(47, 58, 6, 14, 2), rng, { fill: PAL.white, lw: 1.6, sketch: false });
    shape(ctx, rectPts(43, 62, 14, 6, 2), rng, { fill: PAL.white, lw: 1.6, sketch: false });
  };
}

function drawRocketRoach(step: 0 | 1): Drawer {
  return (ctx, rng) => {
    ground(ctx, rng, 50, 90, 32);
    const bob = step === 0 ? 0 : 2;
    const swing = step === 0 ? 3 : -3;
    line(ctx, [{ x: 40, y: 68 + bob }, { x: 34 + swing, y: 84 }], rng, 2.6, PAL.rocketDeep);
    line(ctx, [{ x: 52, y: 70 + bob }, { x: 52 - swing, y: 86 }], rng, 2.6, PAL.rocketDeep);
    line(ctx, [{ x: 64, y: 68 + bob }, { x: 70 + swing, y: 84 }], rng, 2.6, PAL.rocketDeep);
    shape(ctx, ellipsePts(48, 58 + bob, 26, 16, 14), rng, { fill: PAL.rocket, lw: 3 });
    shape(ctx, ellipsePts(28, 56 + bob, 12, 11, 12), rng, { fill: PAL.rocketHi, lw: 2.4 });
    line(ctx, [{ x: 24, y: 46 + bob }, { x: 16, y: 32 + bob }], rng, 2.2, PAL.rocketDeep);
    line(ctx, [{ x: 32, y: 46 + bob }, { x: 36, y: 30 + bob }], rng, 2.2, PAL.rocketDeep);
    eye(ctx, rng, 24, 54 + bob, 3.6, -0.35, 0, 0.5);
    eye(ctx, rng, 34, 54 + bob, 3.6, -0.3, 0, 0.5);
    shape(ctx, ellipsePts(78, 58 + bob, 10, 6, 10), rng, { fill: PAL.orange, lw: 2 });
    shape(ctx, ellipsePts(88, 58 + bob, 7, 4, 8), rng, { fill: PAL.yellow, lw: 1.6, sketch: false });
  };
}

function drawMirrorBeetle(step: 0 | 1): Drawer {
  return (ctx, rng) => {
    ground(ctx, rng, 52, 90, 36);
    const bob = step === 0 ? 0 : 2;
    const swing = step === 0 ? 4 : -4;
    [34, 50, 66].forEach((lx, i) => {
      line(ctx, [{ x: lx, y: 66 + bob }, { x: lx - 6 + (i % 2 === 0 ? swing : -swing), y: 86 }], rng, 2.8, INK);
    });
    shape(ctx, ellipsePts(54, 58 + bob, 30, 20, 16), rng, { fill: PAL.mirror, lw: 3.2 });
    line(ctx, [{ x: 54, y: 40 + bob }, { x: 54, y: 76 + bob }], rng, 2.2, PAL.mirrorDeep);
    shape(ctx, ellipsePts(42, 50 + bob, 8, 5, 10), rng, { fill: PAL.mirrorHi, lw: 1.6, sketch: false });
    shape(ctx, ellipsePts(32, 54 + bob, 12, 11, 12), rng, { fill: PAL.mirrorHi, lw: 2.2 });
    line(ctx, [{ x: 26, y: 44 + bob }, { x: 18, y: 30 + bob }], rng, 2.1, PAL.mirrorDeep);
    line(ctx, [{ x: 34, y: 44 + bob }, { x: 38, y: 28 + bob }], rng, 2.1, PAL.mirrorDeep);
    eye(ctx, rng, 28, 52 + bob, 3.8, -0.3, 0, 0.5);
    eye(ctx, rng, 38, 52 + bob, 3.8, -0.25, 0, 0.5);
  };
}

function drawSnowBeetle(step: 0 | 1): Drawer {
  return (ctx, rng) => {
    ground(ctx, rng, 52, 90, 36);
    const bob = step === 0 ? 0 : 2;
    const swing = step === 0 ? 4 : -4;
    [34, 50, 66].forEach((lx, i) => {
      line(ctx, [{ x: lx, y: 66 + bob }, { x: lx - 6 + (i % 2 === 0 ? swing : -swing), y: 86 }], rng, 2.8, INK);
    });
    shape(ctx, ellipsePts(56, 58 + bob, 30, 20, 16), rng, { fill: PAL.snow, lw: 3.2 });
    hatch(ctx, ellipsePts(62, 64 + bob, 16, 10, 12), rng, PAL.snowDeep, 4, 1, 0.32);
    shape(ctx, ellipsePts(50, 42 + bob, 7, 9, 8), rng, { fill: PAL.iceTop, lw: 1.8, sketch: false });
    shape(ctx, ellipsePts(62, 40 + bob, 6, 10, 8), rng, { fill: PAL.ice, lw: 1.8, sketch: false });
    shape(ctx, ellipsePts(74, 44 + bob, 6, 8, 8), rng, { fill: PAL.iceTop, lw: 1.8, sketch: false });
    shape(ctx, ellipsePts(44, 48 + bob, 10, 5, 10), rng, { fill: PAL.snowHi, lw: 1.6, sketch: false });
    shape(ctx, ellipsePts(30, 54 + bob, 13, 12, 12), rng, { fill: PAL.snowHi, lw: 2.4 });
    line(ctx, [{ x: 24, y: 44 + bob }, { x: 16, y: 28 + bob }], rng, 2.2, PAL.snowDeep);
    line(ctx, [{ x: 34, y: 44 + bob }, { x: 40, y: 26 + bob }], rng, 2.2, PAL.snowDeep);
    shape(ctx, ellipsePts(16, 26 + bob, 3.4, 3.4, 8), rng, { fill: PAL.iceTop, lw: 1.4, sketch: false });
    shape(ctx, ellipsePts(40, 24 + bob, 3.4, 3.4, 8), rng, { fill: PAL.iceTop, lw: 1.4, sketch: false });
    eye(ctx, rng, 26, 52 + bob, 4, -0.35, 0, 0.52);
    eye(ctx, rng, 36, 52 + bob, 4, -0.28, 0, 0.5);
    line(ctx, [{ x: 24, y: 62 + bob }, { x: 34, y: 64 + bob }], rng, 2, PAL.snowDeep);
  };
}

function drawWebSpider(step: 0 | 1): Drawer {
  return (ctx, rng) => {
    ground(ctx, rng, 50, 90, 38);
    const bob = step === 0 ? 0 : 2;
    const swing = step === 0 ? 5 : -5;
    const legs: Array<[number, number, number]> = [
      [28, 58, -1],
      [36, 62, -1],
      [46, 64, -1],
      [58, 64, 1],
      [66, 62, 1],
      [74, 58, 1],
    ];
    legs.forEach(([lx, ly, side], i) => {
      const kick = (i % 2 === 0 ? swing : -swing) * side;
      line(ctx, [{ x: lx, y: ly + bob }, { x: lx + side * 10, y: 74 + bob }, { x: lx + side * 16 + kick * 0.3, y: 88 }], rng, 2.6, INK);
    });
    shape(ctx, ellipsePts(58, 58 + bob, 22, 18, 14), rng, { fill: PAL.web, lw: 3.2 });
    hatch(ctx, ellipsePts(62, 62 + bob, 12, 10, 10), rng, PAL.webDeep, 3.6, 1, 0.35);
    line(ctx, [{ x: 48, y: 50 + bob }, { x: 68, y: 50 + bob }], rng, 1.8, PAL.webHi);
    line(ctx, [{ x: 50, y: 58 + bob }, { x: 70, y: 60 + bob }], rng, 1.8, PAL.webHi);
    line(ctx, [{ x: 58, y: 42 + bob }, { x: 58, y: 74 + bob }], rng, 1.8, PAL.webHi);
    shape(ctx, ellipsePts(34, 56 + bob, 13, 12, 12), rng, { fill: PAL.webHi, lw: 2.6 });
    eye(ctx, rng, 28, 54 + bob, 3.6, -0.4, 0, 0.55);
    eye(ctx, rng, 38, 53 + bob, 3.4, -0.3, 0, 0.52);
    line(ctx, [{ x: 24, y: 46 + bob }, { x: 16, y: 32 + bob }], rng, 2, PAL.webDeep);
    line(ctx, [{ x: 34, y: 45 + bob }, { x: 40, y: 30 + bob }], rng, 2, PAL.webDeep);
  };
}

function drawGhostGnat(step: 0 | 1): Drawer {
  return (ctx, rng) => {
    const flap = step === 0 ? 0 : 5;
    shape(ctx, ellipsePts(34, 50 - flap, 18, 11, 12), rng, { fill: PAL.gnatHi, lw: 2.2 });
    shape(ctx, ellipsePts(70, 50 - flap, 18, 11, 12), rng, { fill: PAL.gnatHi, lw: 2.2 });
    shape(ctx, ellipsePts(52, 58, 20, 16, 14), rng, { fill: PAL.gnat, lw: 3 });
    hatch(ctx, ellipsePts(58, 62, 10, 8, 10), rng, PAL.gnatDeep, 3.4, 0.9, 0.28);
    shape(ctx, ellipsePts(32, 56, 12, 11, 12), rng, { fill: PAL.gnatHi, lw: 2.4 });
    eye(ctx, rng, 28, 54, 3.8, -0.35, 0, 0.5);
    eye(ctx, rng, 38, 53, 3.6, -0.28, 0, 0.5);
    line(ctx, [{ x: 24, y: 46 }, { x: 16, y: 30 }], rng, 2, PAL.gnatDeep);
    line(ctx, [{ x: 34, y: 45 }, { x: 40, y: 28 }], rng, 2, PAL.gnatDeep);
    line(ctx, [{ x: 42, y: 70 }, { x: 36, y: 84 }], rng, 2.2, PAL.gnatDeep);
    line(ctx, [{ x: 54, y: 72 }, { x: 54, y: 86 }], rng, 2.2, PAL.gnatDeep);
    line(ctx, [{ x: 64, y: 70 }, { x: 70, y: 84 }], rng, 2.2, PAL.gnatDeep);
  };
}

function drawGlueSlug(step: 0 | 1): Drawer {
  return (ctx, rng) => {
    ground(ctx, rng, 50, 90, 36);
    const bob = step === 0 ? 0 : 1.5;
    shape(ctx, ellipsePts(70, 66 + bob, 18, 12, 12), rng, { fill: PAL.slugDeep, lw: 2.6 });
    shape(ctx, ellipsePts(52, 64 + bob, 22, 14, 14), rng, { fill: PAL.slug, lw: 3 });
    hatch(ctx, ellipsePts(60, 66 + bob, 12, 8, 10), rng, PAL.slugDeep, 3.6, 1, 0.3);
    shape(ctx, ellipsePts(30, 58 + bob, 16, 14, 12), rng, { fill: PAL.slugHi, lw: 2.6 });
    eye(ctx, rng, 26, 56 + bob, 4, -0.35, 0, 0.52);
    eye(ctx, rng, 36, 55 + bob, 3.8, -0.28, 0, 0.5);
    line(ctx, [{ x: 24, y: 46 + bob }, { x: 18, y: 28 + bob }], rng, 2.2, PAL.slugDeep);
    line(ctx, [{ x: 34, y: 45 + bob }, { x: 40, y: 26 + bob }], rng, 2.2, PAL.slugDeep);
    shape(ctx, ellipsePts(18, 26 + bob, 3.2, 3.2, 8), rng, { fill: PAL.yellow, lw: 1.4, sketch: false });
    shape(ctx, ellipsePts(40, 24 + bob, 3.2, 3.2, 8), rng, { fill: PAL.yellow, lw: 1.4, sketch: false });
    shape(ctx, ellipsePts(70, 78, 16, 4, 10), rng, { fill: 'rgba(198,212,106,0.45)', lw: 1.4, sketch: false });
  };
}

function drawRamRhino(step: 0 | 1): Drawer {
  return (ctx, rng) => {
    ground(ctx, rng, 52, 90, 40);
    const bob = step === 0 ? 0 : 2;
    const swing = step === 0 ? 5 : -5;
    [34, 50, 66].forEach((lx, i) => {
      const kick = i % 2 === 0 ? swing : -swing;
      line(
        ctx,
        [
          { x: lx, y: 66 + bob },
          { x: lx - 5 + kick * 0.4, y: 78 + bob },
          { x: lx - 10 + kick, y: 88 },
        ],
        rng,
        3.6,
        INK,
      );
      line(ctx, [{ x: lx - 10 + kick, y: 88 }, { x: lx - 16 + kick, y: 90 }], rng, 3.1, INK);
    });
    shape(ctx, ellipsePts(58, 58 + bob, 32, 21, 16), rng, { fill: PAL.rhino, lw: 3.4 });
    hatch(ctx, ellipsePts(64, 64 + bob, 16, 10, 12), rng, PAL.rhinoDeep, 4, 1, 0.32);
    for (const sx of [46, 58, 70]) {
      line(ctx, [{ x: sx - 2, y: 40 + bob }, { x: sx + 2, y: 58 + bob }, { x: sx - 1, y: 76 + bob }], rng, 2.3, PAL.rhinoDeep);
    }
    line(ctx, [{ x: 30, y: 54 + bob }, { x: 58, y: 50 + bob }, { x: 88, y: 56 + bob }], rng, 2.2, INK);
    shape(ctx, ellipsePts(48, 46 + bob, 10, 5, 10), rng, { fill: PAL.rhinoHi, lw: 1.5, sketch: false });
    shape(ctx, ellipsePts(30, 56 + bob, 14, 13, 12), rng, { fill: PAL.rhinoHi, lw: 2.6 });
    const horn: Pt[] = [
      { x: 24, y: 48 + bob },
      { x: 2, y: 34 + bob },
      { x: 16, y: 60 + bob },
    ];
    shape(ctx, horn, rng, { fill: PAL.yellowHi, lw: 2.4, sketch: false });
    shape(ctx, ellipsePts(18, 50 + bob, 5, 4, 8), rng, { fill: PAL.yellow, lw: 1.4, sketch: false });
    eye(ctx, rng, 26, 54 + bob, 3.8, -0.4, 0, 0.55);
    eye(ctx, rng, 36, 53 + bob, 3.6, -0.3, 0, 0.5);
    line(ctx, [{ x: 24, y: 64 + bob }, { x: 34, y: 66 + bob }], rng, 2.2, PAL.rhinoDeep);
  };
}

function drawBugKing(step: 0 | 1, cracked: boolean): Drawer {
  return (ctx, rng) => {
    ground(ctx, rng, 52, 94, 48);
    const bob = step === 0 ? 0 : 2;
    const swing = step === 0 ? 5 : -5;
    const cape: Pt[] = [
      { x: 62, y: 40 + bob },
      { x: 92, y: 36 + bob },
      { x: 98, y: 58 + bob },
      { x: 90, y: 86 + bob },
      { x: 70, y: 80 + bob },
      { x: 64, y: 58 + bob },
    ];
    shape(ctx, cape, rng, { fill: PAL.crimson, lw: 3, sketch: false, step: 6 });
    line(ctx, [{ x: 74, y: 46 + bob }, { x: 86, y: 78 + bob }], rng, 2, PAL.kingBugDeep);
    [26, 42, 58, 74].forEach((lx, i) => {
      const kick = i % 2 === 0 ? swing : -swing;
      line(
        ctx,
        [
          { x: lx, y: 72 + bob },
          { x: lx - 5 + kick * 0.4, y: 84 + bob },
          { x: lx - 10 + kick, y: 94 },
        ],
        rng,
        3.8,
        INK,
      );
      line(ctx, [{ x: lx - 10 + kick, y: 94 }, { x: lx - 16 + kick, y: 96 }], rng, 3.2, INK);
    });
    shape(ctx, ellipsePts(54, 62 + bob, 40, 28, 18), rng, { fill: PAL.kingBug, lw: 3.8 });
    hatch(ctx, ellipsePts(62, 70 + bob, 20, 12, 12), rng, PAL.kingBugDeep, 4.4, 1.1, 0.34);
    for (const sx of [40, 54, 68]) {
      line(ctx, [{ x: sx - 2, y: 38 + bob }, { x: sx + 2, y: 62 + bob }, { x: sx - 1, y: 86 + bob }], rng, 2.4, PAL.kingBugDeep);
    }
    line(ctx, [{ x: 22, y: 58 + bob }, { x: 54, y: 52 + bob }, { x: 90, y: 60 + bob }], rng, 2.3, INK);
    shape(ctx, ellipsePts(42, 50 + bob, 14, 7, 12), rng, { fill: PAL.kingBugHi, stroke: 'none' });
    shape(ctx, ellipsePts(24, 58 + bob, 16, 15, 14), rng, { fill: PAL.kingBugHi, lw: 2.8 });
    eye(ctx, rng, 18, 56 + bob, 4.8, -0.45, 0, 0.55);
    eye(ctx, rng, 30, 55 + bob, 4.4, -0.35, 0, 0.52);
    line(ctx, [{ x: 16, y: 46 + bob }, { x: 8, y: 30 + bob }], rng, 2.4, PAL.kingBugDeep);
    line(ctx, [{ x: 28, y: 44 + bob }, { x: 34, y: 28 + bob }], rng, 2.4, PAL.kingBugDeep);
    if (cracked) {
      const left: Pt[] = [
        { x: 30, y: 36 + bob },
        { x: 34, y: 18 + bob },
        { x: 40, y: 32 + bob },
        { x: 36, y: 40 + bob },
      ];
      const right: Pt[] = [
        { x: 52, y: 34 + bob },
        { x: 60, y: 16 + bob },
        { x: 68, y: 34 + bob },
        { x: 62, y: 42 + bob },
      ];
      shape(ctx, left, rng, { fill: PAL.gold, lw: 2.2, sketch: false, step: 5 });
      shape(ctx, right, rng, { fill: PAL.goldHi, lw: 2.2, sketch: false, step: 5 });
      line(ctx, [{ x: 42, y: 22 + bob }, { x: 50, y: 38 + bob }], rng, 2.4, PAL.kingBugDeep);
    } else {
      const crown: Pt[] = [
        { x: 28, y: 36 + bob },
        { x: 34, y: 14 + bob },
        { x: 42, y: 30 + bob },
        { x: 50, y: 8 + bob },
        { x: 58, y: 30 + bob },
        { x: 66, y: 14 + bob },
        { x: 72, y: 36 + bob },
      ];
      shape(ctx, crown, rng, { fill: PAL.gold, lw: 2.6, sketch: false, step: 5 });
      shape(ctx, ellipsePts(50, 12 + bob, 3.4, 3.4, 8), rng, { fill: PAL.iceTop, lw: 1.4, sketch: false });
    }
    line(ctx, [{ x: 16, y: 68 + bob }, { x: 30, y: 70 + bob }], rng, 2.4);
  };
}

/** Brick-mounted laser lens and glowing beam nozzle. Attached, not floating. */
function drawLaserNozzle(ctx: CanvasRenderingContext2D, rng: Rng, x: number, y: number, s = 1) {
  brickBlock(ctx, rng, x, y - 8 * s, 18 * s, 16 * s, 4 * s, { front: PAL.laser, top: PAL.laserHi, side: PAL.laserDeep }, 1);
  shape(ctx, rectPts(x + 16 * s, y - 5 * s, 16 * s, 10 * s, 2), rng, { fill: PAL.gray, lw: 2.2 });
  shape(ctx, ellipsePts(x + 34 * s, y, 6 * s, 6 * s, 12), rng, { fill: PAL.laserHi, lw: 2.2 });
  shape(ctx, ellipsePts(x + 34 * s, y, 3 * s, 3 * s, 8), rng, { fill: PAL.white, lw: 1.4, sketch: false });
  line(ctx, [{ x: x + 40 * s, y }, { x: x + 50 * s, y: y - 2 * s }], rng, 2.4, PAL.laserHi);
  line(ctx, [{ x: x + 40 * s, y: y + 2 * s }, { x: x + 48 * s, y: y + 4 * s }], rng, 1.8, PAL.laser);
}

/** Attached repair arm, wrench head, and a clear cross. */
function drawRepairArm(ctx: CanvasRenderingContext2D, rng: Rng, x: number, y: number, s = 1) {
  line(ctx, [{ x, y }, { x: x + 16 * s, y: y - 14 * s }], rng, 4.2 * s, PAL.steel);
  shape(ctx, ellipsePts(x + 20 * s, y - 18 * s, 8 * s, 7 * s, 12), rng, { fill: PAL.steelHi, lw: 2.2 });
  shape(ctx, rectPts(x + 16 * s, y - 24 * s, 8 * s, 6 * s, 1), rng, { fill: PAL.repairDeep, lw: 1.6 });
  shape(ctx, rectPts(x - 10 * s, y - 4 * s, 6 * s, 16 * s, 1), rng, { fill: PAL.white, lw: 1.8 });
  shape(ctx, rectPts(x - 15 * s, y + 1 * s, 16 * s, 6 * s, 1), rng, { fill: PAL.white, lw: 1.8 });
}

function drawRepairCross(ctx: CanvasRenderingContext2D, rng: Rng, cx: number, cy: number, s = 1) {
  shape(ctx, rectPts(cx - 4 * s, cy - 12 * s, 8 * s, 24 * s, 2), rng, { fill: PAL.white, lw: 2 });
  shape(ctx, rectPts(cx - 12 * s, cy - 4 * s, 24 * s, 8 * s, 2), rng, { fill: PAL.white, lw: 2 });
}

const drawLaserBrick: Drawer = (ctx, rng) => {
  ground(ctx, rng, 48, 89, 40);
  brickBlock(ctx, rng, 12, 54, 64, 34, 8, { front: PAL.laser, top: PAL.laserHi, side: PAL.laserDeep }, 4);
  mortar(ctx, rng, 12, 54, 64, 34, 2);
  brickBlock(ctx, rng, 22, 30, 36, 24, 7, { front: PAL.laser, top: PAL.laserHi, side: PAL.laserDeep }, 2);
  mortar(ctx, rng, 22, 30, 36, 24, 2);
  drawLaserNozzle(ctx, rng, 48, 34, 1.0);
  eye(ctx, rng, 32, 68, 4.4, 0.35, 0, 0.5);
  eye(ctx, rng, 46, 68, 4.4, 0.35, 0, 0.5);
};

const drawRepairBrick: Drawer = (ctx, rng) => {
  ground(ctx, rng, 48, 89, 40);
  brickBlock(ctx, rng, 12, 54, 64, 34, 8, { front: PAL.repair, top: PAL.repairHi, side: PAL.repairDeep }, 4);
  mortar(ctx, rng, 12, 54, 64, 34, 2);
  drawRepairCross(ctx, rng, 36, 68, 1.1);
  drawRepairArm(ctx, rng, 58, 38, 1.15);
  eye(ctx, rng, 28, 68, 4.2, 0.3, 0, 0.5);
  eye(ctx, rng, 40, 68, 4.2, 0.3, 0, 0.5);
};

type SparkAccent = MergeAccent | 'boom' | 'magnet';

function drawLaserMerge(front: string, top: string, side: string, accent: SparkAccent): Drawer {
  return (ctx, rng) => {
    if (accent === 'spike' || accent === 'glue' || accent === 'bomb') {
      drawFloorMerge(ctx, rng, 'laser', accent);
      return;
    }
    ground(ctx, rng, 48, 89, 40);
    brickBlock(ctx, rng, 10, 58, 64, 30, 8, { front, top, side }, 4);
    mortar(ctx, rng, 10, 58, 64, 30, 2);
    if (accent === 'wall') {
      brickBlock(ctx, rng, 16, 30, 52, 28, 8, { front: PAL.red, top: PAL.redTop, side: PAL.redSide }, 3);
      mortar(ctx, rng, 16, 30, 52, 28, 2);
    } else if (accent === 'gun' || accent === 'ice' || accent === 'zap' || accent === 'acid') {
      brickBlock(ctx, rng, 18, 30, 32, 26, 7, { front, top, side }, 2);
      mortar(ctx, rng, 18, 30, 32, 26, 2);
      shape(ctx, rectPts(50, 36, 26, 11, 3), rng, { fill: PAL.gray, lw: 2.4 });
    } else if (accent === 'lob') {
      brickBlock(ctx, rng, 18, 30, 32, 26, 7, { front, top, side }, 2);
      mortar(ctx, rng, 18, 30, 32, 26, 2);
      line(ctx, [{ x: 52, y: 28 }, { x: 74, y: 16 }], rng, 3, side);
    } else if (accent === 'fist') {
      brickBlock(ctx, rng, 16, 30, 30, 26, 7, { front, top, side }, 2);
      mortar(ctx, rng, 16, 30, 30, 26, 2);
      shape(ctx, ellipsePts(70, 40, 14, 12, 12), rng, { fill: PAL.glove, lw: 2.6 });
    } else if (accent === 'bank') {
      brickBlock(ctx, rng, 18, 30, 34, 26, 7, { front: PAL.gold, top: PAL.goldHi, side: PAL.goldDark }, 2);
      mortar(ctx, rng, 18, 30, 34, 26, 2);
    } else if (accent === 'spring') {
      brickBlock(ctx, rng, 18, 34, 32, 22, 7, { front, top, side }, 2);
      mortar(ctx, rng, 18, 34, 32, 22, 2);
      line(ctx, [{ x: 56, y: 34 }, { x: 56, y: 16 }, { x: 68, y: 22 }], rng, 2.8, PAL.greenDark);
    } else if (accent === 'trick') {
      brickBlock(ctx, rng, 18, 30, 34, 26, 7, { front: PAL.trick, top: PAL.trickHi, side: PAL.trickDeep }, 2);
      mortar(ctx, rng, 18, 30, 34, 26, 2);
      stud(ctx, rng, 68, 22, 6, PAL.yellowHi, PAL.goldDark);
    } else if (accent === 'boom') {
      brickBlock(ctx, rng, 18, 30, 32, 26, 7, { front: PAL.boom, top: PAL.boomHi, side: PAL.boomDeep }, 2);
      mortar(ctx, rng, 18, 30, 32, 26, 2);
      drawBoom(ctx, rng, 70, 22, 0.5);
    } else if (accent === 'magnet') {
      brickBlock(ctx, rng, 18, 30, 32, 26, 7, { front: PAL.magnet, top: PAL.magnetHi, side: PAL.magnetDeep }, 2);
      mortar(ctx, rng, 18, 30, 32, 26, 2);
      drawHorseshoe(ctx, rng, 70, 22, 0.55);
    }
    const nozzleY = accent === 'wall' ? 24 : accent === 'spring' ? 28 : 32;
    drawLaserNozzle(ctx, rng, 46, nozzleY, 1.02);
    eye(ctx, rng, 28, 70, 4.4, 0.5, 0, 0.55);
    eye(ctx, rng, 42, 70, 4.4, 0.5, 0, 0.55);
  };
}

function drawRepairMerge(front: string, top: string, side: string, accent: SparkAccent): Drawer {
  return (ctx, rng) => {
    if (accent === 'spike' || accent === 'glue' || accent === 'bomb') {
      drawFloorMerge(ctx, rng, 'repair', accent);
      return;
    }
    ground(ctx, rng, 48, 89, 40);
    brickBlock(ctx, rng, 10, 58, 64, 30, 8, { front, top, side }, 4);
    mortar(ctx, rng, 10, 58, 64, 30, 2);
    drawRepairCross(ctx, rng, 30, 70, 1.05);
    if (accent === 'wall') {
      brickBlock(ctx, rng, 16, 30, 52, 28, 8, { front: PAL.red, top: PAL.redTop, side: PAL.redSide }, 3);
      mortar(ctx, rng, 16, 30, 52, 28, 2);
    } else if (accent === 'gun' || accent === 'ice' || accent === 'zap' || accent === 'acid') {
      brickBlock(ctx, rng, 18, 30, 32, 26, 7, { front, top, side }, 2);
      mortar(ctx, rng, 18, 30, 32, 26, 2);
      shape(ctx, rectPts(50, 36, 26, 11, 3), rng, { fill: PAL.gray, lw: 2.4 });
    } else if (accent === 'lob') {
      brickBlock(ctx, rng, 18, 30, 32, 26, 7, { front, top, side }, 2);
      mortar(ctx, rng, 18, 30, 32, 26, 2);
      line(ctx, [{ x: 52, y: 28 }, { x: 74, y: 16 }], rng, 3, side);
    } else if (accent === 'fist') {
      brickBlock(ctx, rng, 16, 30, 30, 26, 7, { front, top, side }, 2);
      mortar(ctx, rng, 16, 30, 30, 26, 2);
      shape(ctx, ellipsePts(70, 40, 14, 12, 12), rng, { fill: PAL.glove, lw: 2.6 });
    } else if (accent === 'bank') {
      brickBlock(ctx, rng, 18, 30, 34, 26, 7, { front: PAL.gold, top: PAL.goldHi, side: PAL.goldDark }, 2);
      mortar(ctx, rng, 18, 30, 34, 26, 2);
    } else if (accent === 'spring') {
      brickBlock(ctx, rng, 18, 34, 32, 22, 7, { front, top, side }, 2);
      mortar(ctx, rng, 18, 34, 32, 22, 2);
      line(ctx, [{ x: 56, y: 34 }, { x: 56, y: 16 }, { x: 68, y: 22 }], rng, 2.8, PAL.greenDark);
    } else if (accent === 'trick') {
      brickBlock(ctx, rng, 18, 30, 34, 26, 7, { front: PAL.trick, top: PAL.trickHi, side: PAL.trickDeep }, 2);
      mortar(ctx, rng, 18, 30, 34, 26, 2);
      stud(ctx, rng, 68, 22, 6, PAL.yellowHi, PAL.goldDark);
    } else if (accent === 'boom') {
      brickBlock(ctx, rng, 18, 30, 32, 26, 7, { front: PAL.boom, top: PAL.boomHi, side: PAL.boomDeep }, 2);
      mortar(ctx, rng, 18, 30, 32, 26, 2);
      drawBoom(ctx, rng, 70, 22, 0.5);
    } else if (accent === 'magnet') {
      brickBlock(ctx, rng, 18, 30, 32, 26, 7, { front: PAL.magnet, top: PAL.magnetHi, side: PAL.magnetDeep }, 2);
      mortar(ctx, rng, 18, 30, 32, 26, 2);
      drawHorseshoe(ctx, rng, 70, 22, 0.55);
    }
    drawRepairArm(ctx, rng, 58, 40, 1.12);
    eye(ctx, rng, 22, 72, 4.2, 0.45, 0, 0.55);
    eye(ctx, rng, 34, 72, 4.2, 0.45, 0, 0.55);
  };
}

const drawRepairLaser: Drawer = (ctx, rng) => {
  ground(ctx, rng, 48, 89, 40);
  brickBlock(ctx, rng, 10, 56, 64, 32, 8, { front: PAL.laser, top: PAL.laserHi, side: PAL.laserDeep }, 4);
  mortar(ctx, rng, 10, 56, 64, 32, 2);
  brickBlock(ctx, rng, 18, 30, 34, 26, 7, { front: PAL.repair, top: PAL.repairHi, side: PAL.repairDeep }, 2);
  mortar(ctx, rng, 18, 30, 34, 26, 2);
  drawRepairCross(ctx, rng, 28, 68, 1.05);
  drawRepairArm(ctx, rng, 18, 40, 1.05);
  drawLaserNozzle(ctx, rng, 46, 32, 1.02);
  eye(ctx, rng, 28, 70, 4.4, 0.45, 0, 0.55);
  eye(ctx, rng, 42, 70, 4.4, 0.45, 0, 0.55);
};

function drawTermite(step: 0 | 1): Drawer {
  return (ctx, rng) => {
    ground(ctx, rng, 50, 90, 32);
    const swing = step === 0 ? 5 : -5;
    line(ctx, [{ x: 34, y: 66 }, { x: 26 + swing * 0.4, y: 78 }, { x: 22 + swing, y: 88 }], rng, 2.4, PAL.termiteDeep);
    line(ctx, [{ x: 48, y: 68 }, { x: 48 - swing * 0.3, y: 80 }, { x: 46 - swing, y: 90 }], rng, 2.4, PAL.termiteDeep);
    line(ctx, [{ x: 62, y: 66 }, { x: 70 - swing * 0.4, y: 78 }, { x: 74 - swing, y: 88 }], rng, 2.4, PAL.termiteDeep);
    shape(ctx, ellipsePts(66, 60, 16, 13, 14), rng, { fill: PAL.termiteDeep, lw: 2.8 });
    hatch(ctx, ellipsePts(66, 62, 12, 8, 10), rng, INK, 4, 1, 0.25);
    shape(ctx, ellipsePts(48, 56, 16, 15, 14), rng, { fill: PAL.termite, lw: 3 });
    mortar(ctx, rng, 36, 46, 24, 20, 2);
    shape(ctx, ellipsePts(30, 52, 14, 13, 12), rng, { fill: PAL.termiteHi, lw: 2.8 });
    line(ctx, [{ x: 20, y: 46 }, { x: 10, y: 34 }], rng, 2.2, PAL.termiteDeep);
    line(ctx, [{ x: 28, y: 44 }, { x: 24, y: 30 }], rng, 2.2, PAL.termiteDeep);
    shape(ctx, ellipsePts(16, 56, 5, 3, 8), rng, { fill: PAL.white, lw: 1.6 });
    line(ctx, [{ x: 14, y: 58 }, { x: 6, y: 64 }], rng, 2.4, PAL.termiteDeep);
    line(ctx, [{ x: 18, y: 60 }, { x: 10, y: 70 }], rng, 2.4, PAL.termiteDeep);
    eye(ctx, rng, 26, 50, 3.8, -0.35, 0, 0.5);
    eye(ctx, rng, 36, 50, 3.8, -0.3, 0, 0.5);
  };
}

function drawSmokeBug(step: 0 | 1): Drawer {
  return (ctx, rng) => {
    ground(ctx, rng, 50, 90, 32);
    const puff = step === 0 ? 0 : 4;
    const swing = step === 0 ? 4 : -4;
    line(ctx, [{ x: 36, y: 66 }, { x: 28 + swing, y: 86 }], rng, 2.3, PAL.smokeDeep);
    line(ctx, [{ x: 50, y: 68 }, { x: 50 - swing, y: 88 }], rng, 2.3, PAL.smokeDeep);
    line(ctx, [{ x: 64, y: 66 }, { x: 72 - swing, y: 86 }], rng, 2.3, PAL.smokeDeep);
    shape(ctx, ellipsePts(58, 60, 22, 16, 14), rng, { fill: PAL.smoke, lw: 3 });
    hatch(ctx, ellipsePts(58, 62, 16, 10, 12), rng, PAL.smokeDeep, 4, 1, 0.3);
    shape(ctx, ellipsePts(34, 54, 15, 14, 12), rng, { fill: PAL.smokeHi, lw: 2.8 });
    shape(ctx, ellipsePts(70, 40 - puff, 12, 9, 10), rng, { fill: 'rgba(180,186,192,0.78)', lw: 2.2 });
    shape(ctx, ellipsePts(82, 30 - puff, 9, 7, 10), rng, { fill: 'rgba(210,216,220,0.72)', lw: 1.8 });
    shape(ctx, ellipsePts(62, 28 - puff, 8, 6, 10), rng, { fill: 'rgba(200,206,212,0.7)', lw: 1.8 });
    line(ctx, [{ x: 24, y: 46 }, { x: 16, y: 34 }], rng, 2, PAL.smokeDeep);
    line(ctx, [{ x: 34, y: 44 }, { x: 32, y: 30 }], rng, 2, PAL.smokeDeep);
    eye(ctx, rng, 28, 52, 4, -0.3, 0, 0.5);
    eye(ctx, rng, 40, 52, 4, -0.25, 0, 0.5);
  };
}

function drawBalloonBug(step: 0 | 1): Drawer {
  return (ctx, rng) => {
    const bob = step === 0 ? 0 : 3;
    shape(ctx, ellipsePts(50, 36 - bob, 24, 28, 18), rng, { fill: PAL.balloon, lw: 3 });
    hatch(ctx, ellipsePts(54, 40 - bob, 16, 18, 12), rng, PAL.balloonDeep, 4, 1, 0.22);
    line(ctx, [{ x: 50, y: 10 - bob }, { x: 50, y: 62 - bob }], rng, 1.8, PAL.balloonDeep);
    line(ctx, [{ x: 32, y: 28 - bob }, { x: 68, y: 28 - bob }], rng, 1.8, PAL.balloonDeep);
    shape(ctx, ellipsePts(40, 24 - bob, 8, 7, 10), rng, { fill: PAL.balloonHi, lw: 1.6, sketch: false });
    shape(ctx, ellipsePts(50, 66 - bob, 5, 4, 8), rng, { fill: PAL.balloonDeep, lw: 1.8 });
    line(ctx, [{ x: 46, y: 68 - bob }, { x: 40, y: 78 }], rng, 1.8, PAL.balloonDeep);
    line(ctx, [{ x: 54, y: 68 - bob }, { x: 60, y: 78 }], rng, 1.8, PAL.balloonDeep);
    brickBlock(ctx, rng, 36, 76, 28, 14, 4, { front: PAL.balloonDeep, top: PAL.balloon, side: PAL.balloonDeep }, 2);
    eye(ctx, rng, 42, 38 - bob, 4, -0.25, 0, 0.5);
    eye(ctx, rng, 56, 38 - bob, 4, -0.2, 0, 0.5);
    line(ctx, [{ x: 42, y: 88 }, { x: 36, y: 94 }], rng, 2, PAL.balloonDeep);
    line(ctx, [{ x: 58, y: 88 }, { x: 64, y: 94 }], rng, 2, PAL.balloonDeep);
  };
}

function drawBombBeetle(step: 0 | 1): Drawer {
  return (ctx, rng) => {
    ground(ctx, rng, 50, 90, 34);
    const swing = step === 0 ? 4 : -4;
    line(ctx, [{ x: 36, y: 68 }, { x: 30 + swing, y: 86 }], rng, 2.2, PAL.bombBugDeep);
    line(ctx, [{ x: 52, y: 70 }, { x: 52 - swing, y: 88 }], rng, 2.2, PAL.bombBugDeep);
    line(ctx, [{ x: 66, y: 68 }, { x: 72 - swing, y: 86 }], rng, 2.2, PAL.bombBugDeep);
    shape(ctx, ellipsePts(54, 58, 24, 18, 14), rng, { fill: PAL.bombBug, lw: 3 });
    hatch(ctx, ellipsePts(54, 60, 18, 12, 12), rng, PAL.bombBugDeep, 4, 1, 0.28);
    shape(ctx, ellipsePts(30, 54, 13, 12, 12), rng, { fill: PAL.bombBugHi, lw: 2.6 });
    shape(ctx, ellipsePts(62, 40, 10, 10, 12), rng, { fill: PAL.crimson, lw: 2.4 });
    line(ctx, [{ x: 62, y: 30 }, { x: 70, y: 20 }], rng, 2.2, PAL.gold);
    eye(ctx, rng, 24, 52, 3.8, -0.3, 0, 0.5);
    eye(ctx, rng, 36, 52, 3.8, -0.25, 0, 0.5);
  };
}

function drawDizzyDragonfly(step: 0 | 1): Drawer {
  return (ctx, rng) => {
    ground(ctx, rng, 50, 90, 30);
    const flap = step === 0 ? -6 : 6;
    shape(ctx, ellipsePts(38, 40 + flap, 20, 8, 12), rng, { fill: PAL.dragonHi, lw: 2.2 });
    shape(ctx, ellipsePts(62, 40 - flap, 20, 8, 12), rng, { fill: PAL.dragonHi, lw: 2.2 });
    line(ctx, [{ x: 36, y: 68 }, { x: 30, y: 86 }], rng, 2, PAL.dragonDeep);
    line(ctx, [{ x: 50, y: 70 }, { x: 50, y: 88 }], rng, 2, PAL.dragonDeep);
    line(ctx, [{ x: 64, y: 68 }, { x: 70, y: 86 }], rng, 2, PAL.dragonDeep);
    shape(ctx, ellipsePts(58, 58, 20, 10, 12), rng, { fill: PAL.dragon, lw: 2.8 });
    shape(ctx, ellipsePts(34, 54, 14, 12, 12), rng, { fill: PAL.dragonHi, lw: 2.6 });
    eye(ctx, rng, 28, 52, 4.4, -0.3, 0, 0.55);
    eye(ctx, rng, 40, 52, 4.4, -0.25, 0, 0.55);
    line(ctx, [{ x: 26, y: 46 }, { x: 18, y: 36 }], rng, 1.8, PAL.dragonDeep);
    line(ctx, [{ x: 34, y: 44 }, { x: 30, y: 32 }], rng, 1.8, PAL.dragonDeep);
  };
}

function drawShellSnail(step: 0 | 1): Drawer {
  return (ctx, rng) => {
    ground(ctx, rng, 50, 90, 34);
    const bob = step === 0 ? 0 : 2;
    shape(ctx, ellipsePts(58, 52 + bob, 22, 20, 16), rng, { fill: PAL.snailDeep, lw: 3 });
    shape(ctx, ellipsePts(58, 52 + bob, 14, 12, 14), rng, { fill: PAL.snail, lw: 2.2, sketch: false });
    shape(ctx, ellipsePts(58, 52 + bob, 6, 5, 10), rng, { fill: PAL.snailHi, lw: 1.6, sketch: false });
    shape(ctx, ellipsePts(32, 66, 18, 10, 12), rng, { fill: PAL.snailHi, lw: 2.6 });
    line(ctx, [{ x: 24, y: 58 }, { x: 20, y: 44 }], rng, 2, PAL.snailDeep);
    line(ctx, [{ x: 32, y: 58 }, { x: 34, y: 42 }], rng, 2, PAL.snailDeep);
    eye(ctx, rng, 20, 42, 3.2, -0.2, 0, 0.5);
    eye(ctx, rng, 34, 40, 3.2, -0.15, 0, 0.5);
  };
}

function drawGlowWorm(step: 0 | 1): Drawer {
  return (ctx, rng) => {
    ground(ctx, rng, 50, 90, 32);
    const bob = step === 0 ? 0 : 2;
    shape(ctx, ellipsePts(66, 62 + bob, 14, 12, 12), rng, { fill: PAL.glowDeep, lw: 2.6 });
    shape(ctx, ellipsePts(50, 58 + bob, 15, 13, 12), rng, { fill: PAL.glow, lw: 2.8 });
    shape(ctx, ellipsePts(34, 54 + bob, 15, 14, 12), rng, { fill: PAL.glowHi, lw: 2.8 });
    ctx.save();
    ctx.globalAlpha = 0.35;
    shape(ctx, ellipsePts(50, 56, 28, 20, 14), rng, { fill: PAL.glowHi, stroke: 'none' });
    ctx.restore();
    eye(ctx, rng, 28, 52 + bob, 3.8, -0.3, 0, 0.5);
    eye(ctx, rng, 40, 52 + bob, 3.8, -0.25, 0, 0.5);
  };
}

const DRAWERS: Record<SpriteName, Drawer> = {
  wall0: drawWall(0),
  wall1: drawWall(1),
  wall2: drawWall(2),
  shooter: drawShooter,
  trap: drawTrap,
  blob: drawBlob,
  beetleA: drawBeetle(0),
  beetleB: drawBeetle(1),
  rollerBody: drawRollerBody,
  rollerWheel: drawRollerWheel,
  bastion0: drawBastion(0),
  bastion1: drawBastion(1),
  bastion2: drawBastion(2),
  pogoA: drawPogo(false),
  pogoB: drawPogo(true),
  crabWalk: drawCrab(false),
  crabChomp: drawCrab(true),
  missiler: drawMissiler,
  sticky: drawSticky,
  twin: drawTwin,
  spike0: drawSpikeWall(0),
  spike1: drawSpikeWall(1),
  spike2: drawSpikeWall(2),
  wisp: drawWisp,
  skitter: drawSkitter,
  moth: drawMoth,
  flyingAntA: drawFlyingAnt(true),
  flyingAntB: drawFlyingAnt(false),
  lobber: drawLobber,
  smacker: drawSmacker(false),
  smackerPunch: drawSmacker(true),
  ice: drawIce,
  haillobber: drawHailLobber,
  frostfist: drawFrostFist(false),
  frostfistPunch: drawFrostFist(true),
  crashlobber: drawCrashLobber,
  glacier: drawGlacier,
  skybastion: drawSkyBastion,
  fortfist: drawFortFist(false),
  fortfistPunch: drawFortFist(true),
  frostrepeater: drawFrostRepeater,
  skyrepeater: drawSkyRepeater,
  brawler: drawBrawler(false),
  brawlerPunch: drawBrawler(true),
  permafrost: drawPermafrost,
  goolobber: drawGooLobber,
  stickyslammer: drawStickySlammer(false),
  stickyslammerPunch: drawStickySlammer(true),
  blizzard: drawBlizzard,
  twinlobber: drawTwinLobber,
  megasmacker: drawMegaSmacker(false),
  megasmackerPunch: drawMegaSmacker(true),
  leechA: drawLeech(0),
  leechB: drawLeech(1),
  spikebrick: drawSpikeBrick,
  thornfort: drawThornFort,
  quillshooter: drawQuillShooter,
  burrlobber: drawBurrLobber,
  spikedfist: drawSpikedFist(false),
  spikedfistPunch: drawSpikedFist(true),
  iciclespike: drawIcicleSpike,
  razorgoo: drawRazorGoo,
  megaspikes: drawMegaSpikes,
  bumbleA: drawBumble(true),
  bumbleB: drawBumble(false),
  stink: drawStink,
  fleaA: drawFlea(true),
  fleaB: drawFlea(false),
  quillStud: drawQuillStud,
  burrStud: drawBurrStud,
  missile: drawMissile,
  brickIcon: drawBrickIcon,
  heart: drawHeart,
  heartEmpty: drawHeartEmpty,
  flag: drawFlag,
  stud: drawStud,
  iceStud: drawIceStud,
  kingCrabWalk: drawKingCrab(false),
  kingCrabChomp: drawKingCrab(true),
  skyHornetA: drawSkyHornet(true),
  skyHornetB: drawSkyHornet(false),
  magmaQueenA: drawMagmaQueen(0),
  magmaQueenB: drawMagmaQueen(1),
  sapBeetleA: drawSapBeetle(0),
  sapBeetleB: drawSapBeetle(1),
  gatherer: drawGatherer,
  blaster: drawBlaster,
  spring: drawSpring(false),
  springPunch: drawSpring(true),
  vaultwall: drawVaultWall,
  coinshooter: drawCoinShooter,
  skyharvester: drawSkyHarvester,
  goldknuckle: drawGoldKnuckle(false),
  goldknucklePunch: drawGoldKnuckle(true),
  frostbank: drawFrostBank,
  spikemint: drawSpikeMint,
  stickymint: drawStickyMint,
  turbogatherer: drawTurboGatherer,
  jackpotmine: drawJackpotMine,
  skybank: drawSkyBank(false),
  skybankPunch: drawSkyBank(true),
  blastwall: drawBlastWall,
  boomshooter: drawBoomShooter,
  mortarlobber: drawMortarLobber,
  boomfist: drawBoomFist(false),
  boomfistPunch: drawBoomFist(true),
  cryomine: drawCryoMine,
  shrapnelmine: drawShrapnelMine,
  stickybomb: drawStickyBomb,
  megablaster: drawMegaBlaster,
  flakspring: drawFlakSpring(false),
  flakspringPunch: drawFlakSpring(true),
  bouncerfort: drawBouncerFort,
  antiairturret: drawAntiAirTurret,
  springlobber: drawSpringLobber,
  doublepuncher: drawDoublePuncher(false),
  doublepuncherPunch: drawDoublePuncher(true),
  frostspring: drawFrostSpring,
  spikespring: drawSpikeSpring(false),
  spikespringPunch: drawSpikeSpring(true),
  snarespring: drawSnareSpring,
  superspring: drawSuperSpring(false),
  superspringPunch: drawSuperSpring(true),
  ironHornetA: drawIronHornet(true),
  ironHornetB: drawIronHornet(false),
  shellTank: drawShellTank,
  thief: drawThief,
  hopperA: drawHopper(true),
  hopperB: drawHopper(false),
  splitMite: drawSplitMite,
  miniMite: drawMiniMite,
  tingling: drawTingling,
  corroding: drawCorroding,
  shockwall: drawZapWall(),
  sparkrepeater: drawZapGun(PAL.zapBlue, PAL.blueTop, PAL.zapDeep, true),
  stormlobber: drawZapLob(),
  thunderfist: drawZapFist(false),
  thunderfistPunch: drawZapFist(true),
  frostvolt: drawZapGun(PAL.ice, PAL.iceTop, PAL.iceSide),
  voltspikes: drawFloorZap(),
  staticglue: drawGlueZap(),
  sparkbank: drawBank(PAL.zap, PAL.zapHi, '#d4b03a', true),
  empmine: drawMineZap(),
  zapspring: drawZapSpring(false),
  zapspringPunch: drawZapSpring(true),
  acidwall: drawAcidWall(),
  venomrepeater: drawAcidGun(true),
  acidmortar: drawAcidLob(),
  meltknuckle: drawAcidFist(false),
  meltknucklePunch: drawAcidFist(true),
  slushacid: drawAcidGun(),
  acidspikes: drawFloorAcid(),
  acidpuddle: drawGlueAcid(),
  acidmint: drawBank(PAL.acid, PAL.acidHi, PAL.acidDeep, false),
  meltbomb: drawMineAcid(),
  acidspring: drawAcidSpring(false),
  acidspringPunch: drawAcidSpring(true),
  acidzapper: drawZapGun(PAL.acid, PAL.acidHi, PAL.acidDeep, true),
  voltcannon: drawZapGun(PAL.zap, PAL.zapHi, '#d4b03a', true),
  acidblaster: drawAcidGun(true),
  zapStud: drawZapStud,
  acidStud: drawAcidStud,
  lakeLiceA: drawLakeLice(0),
  lakeLiceB: drawLakeLice(1),
  metalAntA: drawMetalAnt(0),
  metalAntB: drawMetalAnt(1),
  missilefort: drawMissileFort,
  tripleshot: drawTripleShot,
  megafortress: drawMegaFortress,
  elementcannon: drawElementCannon,
  frostmortar: drawFrostMortar,
  spikedbruiser: drawSpikedBruiser,
  coinbastion: drawCoinBastion,
  hazardfloor: drawHazardFloor,
  stormsky: drawStormSky,
  meltcrusher: drawMeltCrusher,
  megagatherer: drawMegaGatherer,
  frozenrazor: drawFrozenRazor,
  bricktrick: drawBrickTrick,
  bricktrickOpen: drawBrickTrickOpen,
  trickwall: drawTrickMerge(PAL.trick, PAL.trickHi, PAL.trickDeep, 'wall'),
  trickshot: drawTrickMerge(PAL.blue, PAL.blueTop, PAL.blueSide, 'gun'),
  tricklob: drawTrickMerge(PAL.orange, PAL.orangeHi, PAL.orangeDark, 'lob'),
  trickpunch: drawTrickMerge(PAL.red, PAL.redTop, PAL.redSide, 'fist'),
  frosttrick: drawTrickMerge(PAL.ice, PAL.iceTop, PAL.iceSide, 'ice'),
  spiketrick: drawTrickMerge(PAL.steel, PAL.steelHi, PAL.steelDark, 'spike'),
  gluetrick: drawTrickMerge(PAL.yellow, PAL.yellowHi, PAL.goldDark, 'glue'),
  trickbank: drawTrickMerge(PAL.gold, PAL.goldHi, PAL.goldDark, 'bank'),
  trickbomb: drawTrickMerge(PAL.bomb, PAL.bombHi, PAL.grayDark, 'bomb'),
  trickspring: drawTrickMerge(PAL.spring, PAL.springHi, PAL.greenDark, 'spring'),
  zaptrick: drawTrickMerge(PAL.zapBlue, PAL.blueTop, PAL.zapDeep, 'zap'),
  melttrick: drawTrickMerge(PAL.acid, PAL.acidHi, PAL.acidDeep, 'acid'),
  doubletrick: drawTrickMerge(PAL.trick, PAL.trickHi, PAL.trickDeep, 'twin'),
  xrayA: drawXray(0),
  xrayB: drawXray(1),
  boomerang: drawBoomerangBrick,
  magnet: drawMagnetBrick,
  boomerangStud: drawBoomerangStud,
  boomerangfort: drawBoomMerge(PAL.red, PAL.redTop, PAL.redSide, 'wall'),
  boomerangshooter: drawBoomMerge(PAL.blue, PAL.blueTop, PAL.blueSide, 'gun'),
  skyboomerang: drawBoomMerge(PAL.orange, PAL.orangeHi, PAL.orangeDark, 'lob'),
  boomerangfist: drawBoomMerge(PAL.red, PAL.redTop, PAL.redSide, 'fist'),
  frostboomerang: drawBoomMerge(PAL.ice, PAL.iceTop, PAL.iceSide, 'ice'),
  spikyboomerang: drawBoomMerge(PAL.steel, PAL.steelHi, PAL.steelDark, 'spike'),
  stickyboomerang: drawBoomMerge(PAL.yellow, PAL.yellowHi, PAL.goldDark, 'glue'),
  boomerangbank: drawBoomMerge(PAL.gold, PAL.goldHi, PAL.goldDark, 'bank'),
  boomboomerang: drawBoomMerge(PAL.bomb, PAL.bombHi, PAL.grayDark, 'bomb'),
  springboomerang: drawBoomMerge(PAL.spring, PAL.springHi, PAL.greenDark, 'spring'),
  zapboomerang: drawBoomMerge(PAL.zapBlue, PAL.blueTop, PAL.zapDeep, 'zap'),
  acidboomerang: drawBoomMerge(PAL.acid, PAL.acidHi, PAL.acidDeep, 'acid'),
  trickboomerang: drawBoomMerge(PAL.trick, PAL.trickHi, PAL.trickDeep, 'trick'),
  twinboomerang: drawBoomMerge(PAL.boom, PAL.boomHi, PAL.boomDeep, 'twin'),
  magnetwall: drawMagnetMerge(PAL.red, PAL.redTop, PAL.redSide, 'wall'),
  magnetshooter: drawMagnetMerge(PAL.blue, PAL.blueTop, PAL.blueSide, 'gun'),
  magnetlobber: drawMagnetMerge(PAL.orange, PAL.orangeHi, PAL.orangeDark, 'lob'),
  magnetfist: drawMagnetMerge(PAL.red, PAL.redTop, PAL.redSide, 'fist'),
  frostmagnet: drawMagnetMerge(PAL.ice, PAL.iceTop, PAL.iceSide, 'ice'),
  spikymagnet: drawMagnetMerge(PAL.steel, PAL.steelHi, PAL.steelDark, 'spike'),
  stickymagnet: drawMagnetMerge(PAL.yellow, PAL.yellowHi, PAL.goldDark, 'glue'),
  magnetbank: drawMagnetMerge(PAL.gold, PAL.goldHi, PAL.goldDark, 'bank'),
  magnetmine: drawMagnetMerge(PAL.bomb, PAL.bombHi, PAL.grayDark, 'bomb'),
  magnetspring: drawMagnetMerge(PAL.spring, PAL.springHi, PAL.greenDark, 'spring'),
  zapmagnet: drawMagnetMerge(PAL.zapBlue, PAL.blueTop, PAL.zapDeep, 'zap'),
  acidmagnet: drawMagnetMerge(PAL.acid, PAL.acidHi, PAL.acidDeep, 'acid'),
  trickmagnet: drawMagnetMerge(PAL.trick, PAL.trickHi, PAL.trickDeep, 'trick'),
  megamagnet: drawMagnetMerge(PAL.magnet, PAL.magnetHi, PAL.magnetDeep, 'twin'),
  magnetboomerang: drawMagnetBoomerang,
  bubbleBug: drawBubbleBug,
  tunnelWormA: drawTunnelWorm(0),
  tunnelWormB: drawTunnelWorm(1),
  medicMothA: drawMedicMoth(0),
  medicMothB: drawMedicMoth(1),
  rocketRoachA: drawRocketRoach(0),
  rocketRoachB: drawRocketRoach(1),
  mirrorBeetleA: drawMirrorBeetle(0),
  mirrorBeetleB: drawMirrorBeetle(1),
  snowBeetleA: drawSnowBeetle(0),
  snowBeetleB: drawSnowBeetle(1),
  webSpiderA: drawWebSpider(0),
  webSpiderB: drawWebSpider(1),
  ghostGnatA: drawGhostGnat(0),
  ghostGnatB: drawGhostGnat(1),
  glueSlugA: drawGlueSlug(0),
  glueSlugB: drawGlueSlug(1),
  ramRhinoA: drawRamRhino(0),
  ramRhinoB: drawRamRhino(1),
  bugKingA: drawBugKing(0, false),
  bugKingB: drawBugKing(1, false),
  bugKingCrackA: drawBugKing(0, true),
  bugKingCrackB: drawBugKing(1, true),
  laser: drawLaserBrick,
  repair: drawRepairBrick,
  laserfort: drawLaserMerge(PAL.red, PAL.redTop, PAL.redSide, 'wall'),
  lasershooter: drawLaserMerge(PAL.blue, PAL.blueTop, PAL.blueSide, 'gun'),
  skylaser: drawLaserMerge(PAL.orange, PAL.orangeHi, PAL.orangeDark, 'lob'),
  laserfist: drawLaserMerge(PAL.red, PAL.redTop, PAL.redSide, 'fist'),
  frostlaser: drawLaserMerge(PAL.ice, PAL.iceTop, PAL.iceSide, 'ice'),
  spikylaser: drawLaserMerge(PAL.steel, PAL.steelHi, PAL.steelDark, 'spike'),
  stickylaser: drawLaserMerge(PAL.yellow, PAL.yellowHi, PAL.goldDark, 'glue'),
  laserbank: drawLaserMerge(PAL.gold, PAL.goldHi, PAL.goldDark, 'bank'),
  lasermine: drawLaserMerge(PAL.bomb, PAL.bombHi, PAL.grayDark, 'bomb'),
  springlaser: drawLaserMerge(PAL.spring, PAL.springHi, PAL.greenDark, 'spring'),
  zaplaser: drawLaserMerge(PAL.zapBlue, PAL.blueTop, PAL.zapDeep, 'zap'),
  acidlaser: drawLaserMerge(PAL.acid, PAL.acidHi, PAL.acidDeep, 'acid'),
  tricklaser: drawLaserMerge(PAL.trick, PAL.trickHi, PAL.trickDeep, 'trick'),
  laserboomerang: drawLaserMerge(PAL.boom, PAL.boomHi, PAL.boomDeep, 'boom'),
  lasermagnet: drawLaserMerge(PAL.magnet, PAL.magnetHi, PAL.magnetDeep, 'magnet'),
  repairfort: drawRepairMerge(PAL.red, PAL.redTop, PAL.redSide, 'wall'),
  repairshooter: drawRepairMerge(PAL.blue, PAL.blueTop, PAL.blueSide, 'gun'),
  repairlobber: drawRepairMerge(PAL.orange, PAL.orangeHi, PAL.orangeDark, 'lob'),
  repairfist: drawRepairMerge(PAL.red, PAL.redTop, PAL.redSide, 'fist'),
  frostrepair: drawRepairMerge(PAL.ice, PAL.iceTop, PAL.iceSide, 'ice'),
  spikyrepair: drawRepairMerge(PAL.steel, PAL.steelHi, PAL.steelDark, 'spike'),
  stickyrepair: drawRepairMerge(PAL.yellow, PAL.yellowHi, PAL.goldDark, 'glue'),
  repairbank: drawRepairMerge(PAL.gold, PAL.goldHi, PAL.goldDark, 'bank'),
  repairmine: drawRepairMerge(PAL.bomb, PAL.bombHi, PAL.grayDark, 'bomb'),
  springrepair: drawRepairMerge(PAL.spring, PAL.springHi, PAL.greenDark, 'spring'),
  zaprepair: drawRepairMerge(PAL.zapBlue, PAL.blueTop, PAL.zapDeep, 'zap'),
  acidrepair: drawRepairMerge(PAL.acid, PAL.acidHi, PAL.acidDeep, 'acid'),
  trickrepair: drawRepairMerge(PAL.trick, PAL.trickHi, PAL.trickDeep, 'trick'),
  repairboomerang: drawRepairMerge(PAL.boom, PAL.boomHi, PAL.boomDeep, 'boom'),
  repairmagnet: drawRepairMerge(PAL.magnet, PAL.magnetHi, PAL.magnetDeep, 'magnet'),
  repairlaser: drawRepairLaser,
  boomerangstorm: drawBoomerangStorm,
  supermagnet: drawSuperMagnet,
  prismlaser: drawPrismLaser,
  meltdownlaser: drawMeltdownLaser,
  lasercastle: drawLaserCastle,
  starblaster: drawStarBlaster,
  spikepit: drawSpikePit,
  surpriseparty: drawSurpriseParty,
  fixitfactory: drawFixItFactory,
  skysweeper: drawSkySweeper,
  iceknight: drawIceKnight,
  thundertrick: drawThunderTrick,
  termiteA: drawTermite(0),
  termiteB: drawTermite(1),
  smokeBugA: drawSmokeBug(0),
  smokeBugB: drawSmokeBug(1),
  balloonBugA: drawBalloonBug(0),
  balloonBugB: drawBalloonBug(1),
  bombBeetleA: drawBombBeetle(0),
  bombBeetleB: drawBombBeetle(1),
  dizzyDragonflyA: drawDizzyDragonfly(0),
  dizzyDragonflyB: drawDizzyDragonfly(1),
  shellSnailA: drawShellSnail(0),
  shellSnailB: drawShellSnail(1),
  glowWormA: drawGlowWorm(0),
  glowWormB: drawGlowWorm(1),
};

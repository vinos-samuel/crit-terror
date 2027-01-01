import { COLS, ROWS, toolsOnPage, type ToolKind, type ToolPage } from './config';

export interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface Layout {
  W: number;
  H: number;
  portrait: boolean;
  banner: Rect;
  livesPill: Rect;
  bricksPill: Rect;
  wavePill: Rect;
  pauseBtn: Rect;
  fortress: Rect;
  lawn: Rect;
  rift: Rect;
  cellW: number;
  cellH: number;
  tools: Record<ToolKind, Rect>;
  toolSlots: Rect[];
  toolSlots2: Rect[];
  toolSlots3: Rect[];
  toolSlots4: Rect[];
  pageFlip: Rect;
  startBtn: Rect;
  sellBtn: Rect;
  hint: { x: number; y: number; w: number };
  duo?: boolean;
  bugSlots?: Rect[];
  bugPageFlip?: Rect;
  rowBtns?: Rect[];
  slimeBar?: Rect;
  houseBar?: Rect;
}

const r = (x: number, y: number, w: number, h: number): Rect => ({ x, y, w, h });

function nSlots(count: number, x0: number, y: number, w: number, h: number, gap: number): Rect[] {
  return Array.from({ length: count }, (_, i) => r(x0 + i * (w + gap), y, w, h));
}

function toolsFromSlots(page1: Rect[], page2: Rect[], page3: Rect[], page4: Rect[]): Record<ToolKind, Rect> {
  const tools = {} as Record<ToolKind, Rect>;
  toolsOnPage(0).forEach((kind, i) => {
    tools[kind] = page1[i];
  });
  toolsOnPage(1).forEach((kind, i) => {
    tools[kind] = page2[i];
  });
  toolsOnPage(2).forEach((kind, i) => {
    tools[kind] = page3[i];
  });
  toolsOnPage(3).forEach((kind, i) => {
    tools[kind] = page4[i];
  });
  return tools;
}

function landscape(): Layout {
  const cellW = 94;
  const cellH = 86;
  // Three pages of five. Wider buttons stay clear of the flip and start controls.
  const slots = nSlots(5, 8, 578, 164, 118, 6);
  const slots2 = nSlots(5, 8, 578, 164, 118, 6);
  const slots3 = nSlots(5, 8, 578, 164, 118, 6);
  const slots4 = nSlots(2, 8, 578, 250, 118, 10);
  return {
    W: 1280,
    H: 720,
    portrait: false,
    banner: r(16, 10, 560, 96),
    livesPill: r(596, 24, 150, 68),
    bricksPill: r(760, 24, 172, 68),
    wavePill: r(946, 24, 204, 68),
    pauseBtn: r(1164, 24, 96, 68),
    fortress: r(0, 104, 236, 470),
    lawn: r(236, 118, cellW * COLS, cellH * ROWS),
    rift: r(236 + cellW * COLS, 96, 1280 - (236 + cellW * COLS), 474),
    cellW,
    cellH,
    tools: toolsFromSlots(slots, slots2, slots3, slots4),
    toolSlots: slots,
    toolSlots2: slots2,
    toolSlots3: slots3,
    toolSlots4: slots4,
    pageFlip: r(868, 586, 72, 104),
    startBtn: r(1088, 586, 184, 104),
    sellBtn: r(1088, 546, 184, 36),
    hint: { x: 640, y: 556, w: 820 },
  };
}

/** Portrait design is 720 wide; taller phones get a taller design so nothing is letterboxed. */
function portrait(aspect: number): Layout {
  const H = Math.round(Math.min(1600, Math.max(1180, 720 / aspect)));
  const extra = H - 1180;
  const grow = Math.min(extra * 0.45, 110);
  const rest = extra - grow;
  const cellW = 69;
  const cellH = 90 + grow / ROWS;
  const lawnX = 56;
  const top = 18 + rest * 0.2;
  const pillsY = top + 120;
  const lawnY = pillsY + 108 + rest * 0.1;
  const lawnH = cellH * ROWS;
  const toolsY = lawnY + lawnH + 70 + rest * 0.15;
  const toolH = 196 + rest * 0.2;
  const startY = toolsY + toolH + 28 + rest * 0.1;
  const slots = nSlots(5, 6, toolsY, 102, toolH, 4);
  const slots2 = nSlots(5, 6, toolsY, 102, toolH, 4);
  const slots3 = nSlots(5, 6, toolsY, 102, toolH, 4);
  const slots4 = nSlots(2, 6, toolsY, 262, toolH, 8);
  return {
    W: 720,
    H,
    portrait: true,
    banner: r(60, top, 600, 104),
    livesPill: r(16, pillsY, 150, 66),
    bricksPill: r(176, pillsY, 172, 66),
    wavePill: r(358, pillsY, 238, 66),
    pauseBtn: r(606, pillsY, 98, 66),
    fortress: r(0, lawnY - 20, lawnX, lawnH + 40),
    lawn: r(lawnX, lawnY, cellW * COLS, lawnH),
    rift: r(lawnX + cellW * COLS, lawnY - 20, 720 - (lawnX + cellW * COLS), lawnH + 40),
    cellW,
    cellH,
    tools: toolsFromSlots(slots, slots2, slots3, slots4),
    toolSlots: slots,
    toolSlots2: slots2,
    toolSlots3: slots3,
    toolSlots4: slots4,
    pageFlip: r(548, toolsY + 28, 72, toolH - 56),
    startBtn: r(150, startY, 420, 104),
    sellBtn: r(16, startY, 124, 104),
    hint: { x: 360, y: lawnY + lawnH + 36, w: 680 },
  };
}

function duoLandscape(): Layout {
  const cellW = 76;
  const cellH = 82;
  const lawnX = 250;
  const lawnY = 112;
  const slots = Array.from({ length: 5 }, (_, i) => r(8, 112 + i * 102, 148, 96));
  const slots4 = Array.from({ length: 2 }, (_, i) => r(8, 112 + i * 168, 148, 156));
  const bugSlots = Array.from({ length: 3 }, (_, i) => r(1056, 176 + i * 138, 212, 130));
  const riftX = lawnX + cellW * COLS;
  const rowBtns = Array.from({ length: ROWS }, (_, i) => r(riftX, lawnY + i * cellH, 118, cellH));
  return {
    W: 1280,
    H: 720,
    portrait: false,
    duo: true,
    banner: r(300, 8, 420, 52),
    livesPill: r(168, 10, 150, 52),
    bricksPill: r(730, 10, 168, 52),
    wavePill: r(908, 10, 200, 52),
    pauseBtn: r(1168, 10, 100, 52),
    fortress: r(158, 96, 92, 456),
    lawn: r(lawnX, lawnY, cellW * COLS, cellH * ROWS),
    rift: r(lawnX + cellW * COLS, lawnY - 16, 118, cellH * ROWS + 32),
    cellW,
    cellH,
    tools: toolsFromSlots(slots, slots, slots, slots4),
    toolSlots: slots,
    toolSlots2: slots,
    toolSlots3: slots,
    toolSlots4: slots4,
    pageFlip: r(8, 628, 148, 80),
    startBtn: r(0, 0, 0, 0),
    sellBtn: r(0, 0, 0, 0),
    hint: { x: 640, y: 96, w: 520 },
    bugSlots,
    bugPageFlip: r(1056, 596, 212, 56),
    rowBtns,
    slimeBar: r(1056, 78, 212, 88),
    houseBar: r(lawnX + cellW * COLS - 8, lawnY - 40, 124, 28),
  };
}

function duoPortrait(aspect: number): Layout {
  const base = portrait(aspect);
  const bugSlots = Array.from({ length: 3 }, (_, i) => r(8 + i * 176, base.lawn.y + base.lawn.h + 8, 168, 78));
  const rowBtns = Array.from({ length: ROWS }, (_, i) =>
    r(base.lawn.x + base.lawn.w + 2, base.lawn.y + i * base.cellH + 4, Math.max(36, base.rift.w - 4), base.cellH - 8),
  );
  return {
    ...base,
    duo: true,
    startBtn: r(0, 0, 0, 0),
    sellBtn: r(0, 0, 0, 0),
    bugSlots,
    bugPageFlip: r(368, base.lawn.y + base.lawn.h + 8, 160, 64),
    rowBtns,
    slimeBar: r(360, base.livesPill.y, 200, 66),
    houseBar: r(base.lawn.x, base.lawn.y - 28, base.lawn.w, 22),
  };
}

export function pickLayout(viewW: number, viewH: number): Layout {
  const aspect = viewW / viewH;
  return aspect < 0.9 ? portrait(aspect) : landscape();
}

export function pickDuoLayout(viewW: number, viewH: number): Layout {
  const aspect = viewW / viewH;
  return aspect < 0.9 ? duoPortrait(aspect) : duoLandscape();
}

export function hit(rect: Rect, x: number, y: number, pad = 0) {
  return x >= rect.x - pad && x <= rect.x + rect.w + pad && y >= rect.y - pad && y <= rect.y + rect.h + pad;
}

export function cellAt(L: Layout, x: number, y: number): { row: number; col: number } | null {
  const col = Math.floor((x - L.lawn.x) / L.cellW);
  const row = Math.floor((y - L.lawn.y) / L.cellH);
  if (col < 0 || col >= COLS || row < 0 || row >= ROWS) return null;
  return { row, col };
}

export function toolRect(L: Layout, kind: ToolKind, page: ToolPage): Rect | null {
  const list = toolsOnPage(page);
  const i = list.indexOf(kind);
  if (i < 0) return null;
  const slots = page === 0 ? L.toolSlots : page === 1 ? L.toolSlots2 : page === 2 ? L.toolSlots3 : L.toolSlots4;
  return slots[i] ?? null;
}

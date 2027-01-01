import '@fontsource/luckiest-guy/400.css';
import '@fontsource/patrick-hand/400.css';
import './style.css';
import { almanacLayout, legoButtonRect, pageCount, pageSize, tabCount, type AlmanacTab } from './almanac';
import { LEVELS, LEVEL_IDS, MERGE_CUE, TOWERS, nextLevelId, nextToolPage, toolsOnPage, type AnyMergeKind, type LevelId, type TowerKind } from './config';
import { mulberry32 } from './ink';
import { cellAt, hit, toolRect } from './layout';
import {
  chooserLayout,
  duoTrophyLayout,
  teamPickLayout,
  teamTrophyLayout,
  howtoLayout,
  modeLayout,
  overlayExtra,
  overlayLayout,
  perkCardLayout,
  Renderer,
  titleLayout,
  type Effect,
  type ViewState,
} from './render';
import { battleBugsOnPage, duoBugCost, duoBugsOnPage, isDuoBug, nextBattleBugPage, nextDuoBugPage } from './duo';
import { comboFor, isBattleBoss } from './combos';
import { PERKS } from './endless';
import {
  bankCarry,
  campaignScore,
  endlessScore,
  isLevelUnlocked,
  loadRecords,
  recordEndless,
  recordLevel,
  type RunOutcome,
} from './score';
import { Game, makeEndlessBossShowcase, makeEndlessPerksShowcase, makeShowcase, type GameEvent } from './sim';
import {
  awardWaveCash,
  canAffordUpgrade,
  loadWallet,
  tryUpgrade,
  upgradeCost,
  legoLevel,
  MAX_LEGO_LEVEL,
  WAVE_CASH,
} from './wallet';
import { ALMANAC_LEGOS } from './almanac';

const canvas = document.querySelector<HTMLCanvasElement>('#game')!;
const renderer = new Renderer(canvas);

const view: ViewState = {
  screen: 'modes',
  game: new Game(),
  paused: false,
  selected: null,
  hover: null,
  hoverUi: null,
  effects: [],
  toast: null,
  shakeT: 0,
  denyTool: null,
  time: 0,
  hold: false,
  records: loadRecords(),
  outcome: null,
  freezeFx: false,
  reveal: null,
  toolPage: 0,
  sheetKind: 'king',
  almanacOpen: false,
  almanacTab: 'legos',
  almanacIndex: 0,
  almanacPage: 0,
  almanacHeldPause: false,
  wallet: loadWallet(),
  duo: false,
  selectedBug: null,
  bugPage: 0,
  denyBug: null,
  mockup: null,
  comboPreview: null,
  comboPop: null,
  teamLevel: 'MEDIUM',
  p1Bricks: 140,
  p2Bricks: 160,
  toolPageP2: 0,
  selectedP2: null,
};

function newGame(level?: LevelId, endless?: boolean) {
  const end = endless ?? (level === undefined && view.game.endless);
  const id: LevelId = end ? 3 : (level ?? view.game.levelId);
  const carry = end ? 0 : (view.records.carry?.[id] ?? 0);
  view.game = new Game(Math.random, id, end, carry, view.wallet.levels);
  view.paused = false;
  view.selected = null;
  view.effects = [];
  view.toast = null;
  view.shakeT = 0;
  view.hold = false;
  view.outcome = null;
  view.freezeFx = false;
  view.reveal = null;
  view.toolPage = 0;
  view.almanacOpen = false;
  view.almanacHeldPause = false;
  view.screen = 'play';
  view.duo = false;
  view.selectedBug = null;
  view.bugPage = 0;
  renderer.setDuoMode(false);
  renderer.setTheme(view.game.theme);
  if (view.game.carried > 0) toast(`+${view.game.carried} bricks from the last level!`, 2.4);
}

function newDuoGame() {
  view.game = new Game(Math.random, 2, false, 0, view.wallet.levels, true);
  view.paused = false;
  view.selected = null;
  view.selectedBug = null;
  view.effects = [];
  view.toast = null;
  view.shakeT = 0;
  view.hold = false;
  view.outcome = null;
  view.freezeFx = false;
  view.reveal = null;
  view.toolPage = 0;
  view.bugPage = 0;
  view.almanacOpen = false;
  view.almanacHeldPause = false;
  view.duo = true;
  view.screen = 'play';
  renderer.setDuoMode(true);
  renderer.setTheme(view.game.theme);
}

function startBugBattle() {
  view.game = new Game(Math.random, 2, false, 0, view.wallet.levels);
  view.game.beginBattle();
  view.paused = false;
  view.selected = null;
  view.selectedBug = null;
  view.selectedP2 = null;
  view.effects = [];
  view.toast = null;
  view.hold = false;
  view.outcome = null;
  view.toolPage = 0;
  view.bugPage = 0;
  view.comboPreview = null;
  view.comboPop = null;
  view.duo = false;
  view.screen = 'play';
  view.mockup = 'legoTurn';
  view.almanacOpen = false;
  renderer.setMockup('legoTurn');
  renderer.setTheme('lawn');
}

function showTeamPick() {
  view.mockup = 'teamPick';
  view.screen = 'modes';
  view.duo = false;
  view.paused = false;
  view.hold = true;
  view.almanacOpen = false;
  renderer.setMockup('teamPick');
  renderer.setTheme('lawn');
}

function startTeamUp(level: 'EASY' | 'MEDIUM' | 'BOSS' = view.teamLevel) {
  view.game = new Game(Math.random, 1, false, 0, view.wallet.levels);
  view.game.beginTeam(level);
  view.teamLevel = level;
  view.paused = false;
  view.selected = null;
  view.selectedP2 = null;
  view.selectedBug = null;
  view.effects = [];
  view.toast = null;
  view.hold = false;
  view.outcome = null;
  view.toolPage = 0;
  view.toolPageP2 = 0;
  view.duo = false;
  view.screen = 'play';
  view.mockup = 'team';
  view.almanacOpen = false;
  renderer.setMockup('team');
  renderer.setTheme('lawn');
}

function goHome() {
  view.screen = 'modes';
  view.paused = false;
  view.duo = false;
  view.mockup = null;
  view.selectedP2 = null;
  view.almanacOpen = false;
  view.almanacHeldPause = false;
  view.selected = null;
  view.selectedBug = null;
  renderer.setMockup(null);
  renderer.setDuoMode(false);
}

function showChooser() {
  view.mockup = 'chooser';
  view.screen = 'modes';
  view.duo = false;
  view.paused = false;
  view.hold = true;
  view.almanacOpen = false;
  renderer.setMockup('chooser');
  renderer.setTheme('lawn');
}

function showBattleMock() {
  const g = new Game(mulberry32(4), 2, false, 0, view.wallet.levels, true);
  g.bricks = 800;
  g.slime = 48;
  g.houseHp = 2680;
  g.place('shooter', 0, 1);
  g.place('wall', 1, 3);
  g.place('shooter', 2, 1);
  g.place('lobber', 2, 2);
  g.place('wall', 3, 4);
  g.place('ice', 4, 1);
  g.insertEnemy('blob', 1, 6.4, { age: 1.1 });
  g.insertEnemy('beetle', 3, 5.6, { age: 0.9 });
  g.insertEnemy('roller', 4, 7.2, { age: 0.7 });
  g.bricks = 180;
  g.drainEvents();
  view.game = g;
  view.mockup = 'battle';
  view.duo = true;
  view.screen = 'play';
  view.hold = true;
  view.paused = false;
  view.selected = 'shooter';
  view.selectedBug = 'blob';
  view.toolPage = 0;
  view.bugPage = 0;
  view.effects = [];
  renderer.setMockup('battle');
  renderer.setTheme('lawn');
}

function showTurnMock(kind: 'legoTurn' | 'bugTurn' | 'fight') {
  const g = new Game(mulberry32(6), 2, false, 0, view.wallet.levels, true);
  g.bricks = 800;
  g.place('shooter', 0, 1);
  g.place('wall', 1, 1);
  g.place('shooter', 1, 1);
  g.place('lobber', 2, 2);
  g.place('wall', 2, 0);
  g.place('ice', 3, 1);
  g.place('blaster', 3, 2);
  if (kind !== 'legoTurn') {
    g.insertEnemy('blob', 0, 6.4, { age: 1 });
    g.insertEnemy('beetle', 1, 7.2, { age: 0.8 });
    g.insertEnemy('roller', 4, 6.6, { age: 0.7 });
  }
  g.drainEvents();
  view.game = g;
  view.mockup = kind;
  view.duo = true;
  view.screen = 'play';
  view.hold = true;
  view.paused = false;
  view.selected = kind === 'legoTurn' ? 'laser' : 'shooter';
  view.selectedBug = null;
  view.toolPage = kind === 'legoTurn' ? 3 : 0;
  view.bugPage = 0;
  view.effects = [];
  renderer.setMockup(kind);
  renderer.setTheme('lawn');
}

function showComboSheet() {
  view.mockup = 'combos';
  view.screen = 'play';
  view.duo = false;
  view.hold = true;
  view.paused = false;
  renderer.setMockup('combos');
  renderer.setTheme('lawn');
}

function showTeamMock(trophy = false) {
  const g = new Game(mulberry32(5), 2, false, 0, view.wallet.levels);
  g.lives = 3;
  g.bricks = 160;
  g.place('shooter', 0, 1);
  g.place('wall', 0, 3);
  g.place('lobber', 1, 1);
  g.place('shooter', 2, 2);
  g.place('wall', 3, 4);
  g.place('smacker', 3, 1);
  g.place('ice', 4, 1);
  g.place('trap', 4, 5);
  g.insertEnemy('blob', 0, 6.8, { age: 1 });
  g.insertEnemy('beetle', 2, 5.4, { age: 1.2 });
  g.insertEnemy('roller', 4, 7.1, { age: 0.8 });
  g.phase = 'wave';
  g.drainEvents();
  view.game = g;
  view.mockup = trophy ? 'trophy' : 'team';
  view.duo = false;
  view.screen = 'play';
  view.hold = true;
  view.paused = false;
  view.selected = 'wall';
  view.selectedBug = null;
  view.toolPage = 0;
  view.toolPageP2 = 0;
  view.p1Bricks = 140;
  view.p2Bricks = 160;
  view.teamLevel = 'MEDIUM';
  view.effects = [];
  renderer.setMockup(view.mockup);
  renderer.setTheme('lawn');
}

function toast(text: string, dur = 1.6) {
  view.toast = { text, t: 0, dur };
}

function addEffect(fx: Omit<Effect, 't'>) {
  view.effects.push({ ...fx, t: 0 });
}

function selectTool(kind: TowerKind) {
  view.selected = view.selected === kind ? null : kind;
  if (view.selected && view.game.bricks < TOWERS[kind].cost) {
    view.denyTool = { kind, t: 0.4 };
    toast(`Need ${TOWERS[kind].cost - view.game.bricks} more bricks`);
  }
}

function tryBattlePlace(row: number, col: number) {
  const kind = view.selected;
  if (!kind) {
    toast('Pick a Lego first');
    return;
  }
  const res = view.game.place(kind, row, col);
  if (res === 'triple') toast('Two pieces only! Triples sit this battle out.');
  else if (res === 'side') toast('Legos stay on the left 4 columns');
  else if (res === 'occupied') toast('That spot is taken');
  else if (res === 'bricks') toast(`Need ${TOWERS[kind].cost - view.game.bricks} more points`);
}

function comboOffer(row: number, col: number) {
  const kind = view.selectedBug;
  if (!kind) return null;
  const here = view.game.plan.find((spot) => spot.row === row && spot.col === col);
  if (!here || here.combo || isBattleBoss(here.kind) || isBattleBoss(kind)) return null;
  return comboFor(here.kind, kind) ?? null;
}

function placeBattleBug(row: number, col: number, pointerType: string) {
  const kind = view.selectedBug;
  if (!kind) {
    toast('Pick a bug first');
    return;
  }
  const offer = comboOffer(row, col);
  if (offer && pointerType !== 'mouse') {
    const same = view.comboPreview?.row === row && view.comboPreview?.col === col;
    if (!same) {
      view.comboPreview = { row, col, name: offer.name };
      return;
    }
  }
  const res = view.game.placeBattleBug(kind, row, col);
  if (res === 'ok' && offer) {
    view.comboPreview = null;
    view.comboPop = { row, col, name: offer.name, t: 0 };
  } else if (res === 'ok') {
    view.comboPreview = null;
  }
  if (res === 'points') toast('Not enough points');
  else if (res === 'combo') toast('Those two bugs do not make a combo');
  else if (res === 'boss') toast('Only one boss');
  else if (res === 'full') toast('That square already has a combo or a boss');
  else if (res === 'side') toast('Bugs stay on the right 5 columns');
}

function placeTeamCell(row: number, col: number) {
  const player: 1 | 2 = row <= 2 ? 1 : 2;
  const kind = player === 1 ? view.selected : view.selectedP2;
  if (!kind) {
    toast(player === 1 ? 'Player 1: pick a Lego' : 'Player 2: pick a Lego');
    return;
  }
  const res = view.game.placeTeam(player, kind, row, col);
  const pile = player === 1 ? view.game.bricks : view.game.p2Bricks;
  if (res === 'side') toast(player === 1 ? 'Player 1 builds on the top 3 rows' : 'Player 2 builds on the bottom 2 rows');
  else if (res === 'occupied') toast('That spot is taken');
  else if (res === 'bricks') toast(`Need ${TOWERS[kind].cost - pile} more bricks`);
}

function tryPlace(row: number, col: number) {
  const g = view.game;
  const kind = view.selected;
  if (!kind) {
    const tw = g.grid[row][col];
    toast(tw ? `That's a ${TOWERS[tw.kind].label}!` : 'Pick a tower from the toolbar first');
    return;
  }
  const res = g.place(kind, row, col);
  if (res === 'occupied') toast('That spot is taken');
  else if (res === 'scorched') toast('SCORCHED! Wait until the wave ends');
  else if (res === 'bricks') {
    view.denyTool = { kind, t: 0.4 };
    toast(`Need ${TOWERS[kind].cost - g.bricks} more bricks`);
  }
}

function startWave() {
  const g = view.game;
  if (g.awaitingPerk) return;
  if (g.phase === 'ready' || g.phase === 'intermission') g.startWave();
}

function pickPerk(index: number) {
  const g = view.game;
  const id = g.perkChoices[index];
  if (!g.pickPerk(index) || !id) return;
  toast(`${PERKS[id].name}!`, 1.8);
  addEffect({
    kind: 'word',
    text: PERKS[id].name.toUpperCase() + '!',
    x: renderer.L.lawn.x + renderer.L.lawn.w / 2,
    y: renderer.L.lawn.y + renderer.L.lawn.h / 2,
    dur: 1.4,
    size: renderer.L.portrait ? 48 : 56,
    rot: -0.05,
    color: '#fff3a6',
  });
}

function handleEvents(events: GameEvent[]) {
  const L = renderer.L;
  const laneY = (row: number) => L.lawn.y + (row + 0.55) * L.cellH;
  const size = Math.min(L.cellW, L.cellH);
  for (const e of events) {
    switch (e.type) {
      case 'hit':
        if (e.smash && e.shell) {
          addEffect({
            kind: 'word',
            text: 'CRACK!',
            x: L.lawn.x + e.x * L.cellW,
            y: laneY(e.row) - size * 0.55,
            dur: 0.7,
            size: size * 0.38,
            rot: -0.08,
            color: '#ffb15a',
          });
          addEffect({
            kind: 'pop',
            x: L.lawn.x + e.x * L.cellW,
            y: laneY(e.row) - size * 0.1,
            dur: 0.34,
            size: size * 0.42,
          });
        } else if (e.zap) {
          addEffect({
            kind: 'word',
            text: 'ZAP!',
            x: L.lawn.x + e.x * L.cellW,
            y: laneY(e.row) - size * 0.55,
            dur: 0.7,
            size: size * 0.36,
            rot: -0.08,
            color: '#fff3a0',
          });
          addEffect({
            kind: 'pop',
            x: L.lawn.x + e.x * L.cellW,
            y: laneY(e.row) - size * 0.1,
            dur: 0.34,
            size: size * 0.42,
          });
        } else if (e.melt) {
          addEffect({
            kind: 'word',
            text: 'MELT!',
            x: L.lawn.x + e.x * L.cellW,
            y: laneY(e.row) - size * 0.55,
            dur: 0.7,
            size: size * 0.36,
            rot: 0.08,
            color: '#c8f08a',
          });
          addEffect({
            kind: 'pop',
            x: L.lawn.x + e.x * L.cellW,
            y: laneY(e.row) - size * 0.1,
            dur: 0.34,
            size: size * 0.42,
          });
        } else if (e.steam) {
          addEffect({
            kind: 'word',
            text: 'STEAM!',
            x: L.lawn.x + e.x * L.cellW,
            y: laneY(e.row) - size * 0.55,
            dur: 0.7,
            size: size * 0.36,
            rot: -0.08,
            color: '#c8f2ff',
          });
          addEffect({
            kind: 'pop',
            x: L.lawn.x + e.x * L.cellW,
            y: laneY(e.row) - size * 0.1,
            dur: 0.34,
            size: size * 0.42,
          });
        } else if (e.smash) {
          addEffect({
            kind: 'word',
            text: 'SMACK!',
            x: L.lawn.x + e.x * L.cellW,
            y: laneY(e.row) - size * 0.5,
            dur: 0.55,
            size: size * 0.3,
            rot: 0.08,
            color: '#f4a19a',
          });
          addEffect({
            kind: 'pop',
            x: L.lawn.x + e.x * L.cellW,
            y: laneY(e.row) - size * 0.08,
            dur: 0.22,
            size: size * 0.2,
          });
        } else if (e.missile && e.shell) {
          addEffect({
            kind: 'word',
            text: 'CRACK!',
            x: L.lawn.x + e.x * L.cellW,
            y: laneY(e.row) - size * 0.55,
            dur: 0.7,
            size: size * 0.38,
            rot: -0.08,
            color: '#ffb15a',
          });
          addEffect({
            kind: 'pop',
            x: L.lawn.x + e.x * L.cellW,
            y: laneY(e.row) - size * 0.1,
            dur: 0.34,
            size: size * 0.42,
          });
        } else {
          addEffect({
            kind: 'pop',
            x: L.lawn.x + (e.x - 0.15) * L.cellW,
            y: laneY(e.row) - size * 0.05,
            dur: e.missile ? 0.16 : 0.22,
            size: size * (e.missile ? 0.1 : 0.16),
            gray: e.armored || e.missile,
          });
        }
        break;
      case 'kill':
        addEffect({
          kind: 'word',
          text: 'POP!',
          x: L.lawn.x + e.x * L.cellW,
          y: laneY(e.row) - size * 0.2,
          dur: 0.7,
          size: size * 0.3,
          rot: (Math.random() - 0.5) * 0.4,
          color:
            e.kind === 'beetle'
              ? '#cbb8f0'
              : e.kind === 'roller'
                ? '#fde99a'
                : e.kind === 'pogo'
                  ? '#ffc2a1'
                  : e.kind === 'crab'
                    ? '#f4a19a'
                    : e.kind === 'wisp'
                      ? '#d5e4f2'
                      : e.kind === 'skitter'
                        ? '#8ea0e0'
                        : e.kind === 'moth'
                          ? '#f7c6de'
                          : e.kind === 'flyingAnt'
                            ? '#d7eef8'
                            : e.kind === 'leech'
                              ? '#ffb15a'
                              : e.kind === 'bumble'
                                ? '#f2c43a'
                                : e.kind === 'stink'
                                  ? '#b6e08a'
                                  : e.kind === 'flea'
                                    ? '#d98462'
                                    : e.kind === 'ironHornet'
                                      ? '#c5ced6'
                                      : e.kind === 'shellTank'
                                        ? '#93a56a'
                                        : e.kind === 'thief'
                                          ? '#8a74a0'
                                          : e.kind === 'hopper'
                                            ? '#a6e07a'
                                            : e.kind === 'splitMite' || e.kind === 'miniMite'
                                              ? '#cbb8f0'
                                              : '#c8ec9f',
        });
        addEffect({
          kind: 'float',
          text: `+${e.reward}`,
          x: L.lawn.x + e.x * L.cellW,
          y: laneY(e.row) - size * 0.6,
          dur: 1,
          size: size * 0.26,
        });
        break;
      case 'leak':
        view.shakeT = 0.45;
        addEffect({
          kind: 'word',
          text: 'OUCH!',
          x: L.fortress.x + Math.max(L.fortress.w * 0.5, 60),
          y: laneY(e.row),
          dur: 1.1,
          size: 40,
          rot: -0.15,
          color: '#f4a19a',
        });
        toast(
          view.duo
            ? 'A bug reached the fort! Player Two wins!'
            : view.game.lives > 0
              ? `A critter got in! ${view.game.lives} ${view.game.lives === 1 ? 'life' : 'lives'} left`
              : 'The fort has fallen!',
        );
        break;
      case 'sent':
        addEffect({
          kind: 'word',
          text: 'SENT!',
          x: L.lawn.x + L.lawn.w - 90,
          y: laneY(e.row) - size * 0.15,
          dur: 1.6,
          size: size * 0.28,
          rot: -0.06,
          color: '#f0c43a',
        });
        break;
      case 'houseHit':
        addEffect({
          kind: 'word',
          text: 'HIT!',
          x: L.rift.x + L.rift.w * 0.45,
          y: laneY(e.row) - size * 0.2,
          dur: 0.55,
          size: size * 0.28,
          rot: 0.08,
          color: '#ffb15a',
        });
        break;
      case 'place':
        addEffect({
          kind: 'puff',
          x: L.lawn.x + (e.col + 0.5) * L.cellW,
          y: L.lawn.y + (e.row + 0.88) * L.cellH,
          dur: 0.45,
          size: size * 0.4,
        });
        addEffect({
          kind: 'word',
          text: 'SNAP!',
          x: L.lawn.x + (e.col + 0.5) * L.cellW,
          y: L.lawn.y + (e.row + 0.05) * L.cellH,
          dur: 0.5,
          size: size * 0.17,
          rot: (Math.random() - 0.5) * 0.3,
          color: '#ffffff',
        });
        break;
      case 'merge': {
        const mx = L.lawn.x + (e.col + 0.5) * L.cellW;
        const my = L.lawn.y + (e.row + 0.38) * L.cellH;
        const gap = Math.max(124, size * 1.5);
        const [top, bottom] = MERGE_CUE[e.into];
        const colors: Record<AnyMergeKind, [string, string]> = {
          bastion: ['#fff3a6', '#ffd7a8'],
          missiler: ['#ffb15a', '#fff3a6'],
          sticky: ['#f8d55a', '#fff6c2'],
          twin: ['#a3c2f5', '#fff3a6'],
          spike: ['#f4a19a', '#d5dde6'],
          haillobber: ['#c8f2ff', '#fff3a6'],
          frostfist: ['#c8f2ff', '#f4a19a'],
          crashlobber: ['#ffb15a', '#f4a19a'],
          glacier: ['#c8f2ff', '#a3c2f5'],
          skybastion: ['#ffd7a8', '#fff3a6'],
          fortfist: ['#f4a19a', '#ffd7a8'],
          frostrepeater: ['#c8f2ff', '#a3c2f5'],
          skyrepeater: ['#a3c2f5', '#ffd7a8'],
          brawler: ['#f4a19a', '#a3c2f5'],
          permafrost: ['#c8f2ff', '#fff6c2'],
          goolobber: ['#f8d55a', '#ffd7a8'],
          stickyslammer: ['#f8d55a', '#f4a19a'],
          blizzard: ['#c8f2ff', '#fff3a6'],
          twinlobber: ['#ffd7a8', '#fff3a6'],
          megasmacker: ['#f4a19a', '#fff3a6'],
          thornfort: ['#d5dde6', '#f4a19a'],
          quillshooter: ['#d5dde6', '#f4a19a'],
          burrlobber: ['#f4a19a', '#d5dde6'],
          spikedfist: ['#f4a19a', '#fff3a6'],
          iciclespike: ['#c8f2ff', '#d5dde6'],
          razorgoo: ['#f8d55a', '#f4a19a'],
          megaspikes: ['#d5dde6', '#f4a19a'],
          vaultwall: ['#ffe27a', '#fff3a6'],
          coinshooter: ['#ffe27a', '#a3c2f5'],
          skyharvester: ['#ffe27a', '#ffd7a8'],
          goldknuckle: ['#ffe27a', '#f4a19a'],
          frostbank: ['#c8f2ff', '#ffe27a'],
          spikemint: ['#ffe27a', '#d5dde6'],
          stickymint: ['#f8d55a', '#ffe27a'],
          turbogatherer: ['#ffe27a', '#fff3a6'],
          jackpotmine: ['#ffe27a', '#ffb15a'],
          skybank: ['#ffe27a', '#b6e08a'],
          blastwall: ['#f4a19a', '#ffb15a'],
          boomshooter: ['#ffb15a', '#f4a19a'],
          mortarlobber: ['#ffb15a', '#fff3a6'],
          boomfist: ['#f4a19a', '#ffb15a'],
          cryomine: ['#c8f2ff', '#ffb15a'],
          shrapnelmine: ['#d5dde6', '#f4a19a'],
          stickybomb: ['#f8d55a', '#ffb15a'],
          megablaster: ['#f4a19a', '#fff3a6'],
          flakspring: ['#ffb15a', '#b6e08a'],
          bouncerfort: ['#b6e08a', '#f4a19a'],
          antiairturret: ['#a3c2f5', '#b6e08a'],
          springlobber: ['#ffd7a8', '#b6e08a'],
          doublepuncher: ['#f4a19a', '#fff3a6'],
          frostspring: ['#c8f2ff', '#b6e08a'],
          spikespring: ['#d5dde6', '#b6e08a'],
          snarespring: ['#f8d55a', '#b6e08a'],
          superspring: ['#b6e08a', '#fff3a6'],
          shockwall: ['#fff3a0', '#5aa0f0'],
          sparkrepeater: ['#fff3a0', '#a3c2f5'],
          stormlobber: ['#5aa0f0', '#fff3a0'],
          thunderfist: ['#fff3a0', '#f4a19a'],
          frostvolt: ['#c8f2ff', '#fff3a0'],
          voltspikes: ['#fff3a0', '#d5dde6'],
          staticglue: ['#fff3a0', '#f8d55a'],
          sparkbank: ['#fff3a0', '#e8b423'],
          empmine: ['#5aa0f0', '#fff3a0'],
          zapspring: ['#fff3a0', '#b6e08a'],
          acidwall: ['#c8f08a', '#f4a19a'],
          venomrepeater: ['#c8f08a', '#a3c2f5'],
          acidmortar: ['#c8f08a', '#ffd7a8'],
          meltknuckle: ['#c8f08a', '#f4a19a'],
          slushacid: ['#c8f2ff', '#c8f08a'],
          acidspikes: ['#c8f08a', '#d5dde6'],
          acidpuddle: ['#c8f08a', '#f8d55a'],
          acidmint: ['#c8f08a', '#e8b423'],
          meltbomb: ['#c8f08a', '#f4a19a'],
          acidspring: ['#c8f08a', '#b6e08a'],
          acidzapper: ['#c8f08a', '#fff3a0'],
          voltcannon: ['#fff3a0', '#5aa0f0'],
          acidblaster: ['#c8f08a', '#7dbe4a'],
          missilefort: ['#ffb15a', '#fff3a6'],
          tripleshot: ['#a3c2f5', '#fff3a6'],
          megafortress: ['#f4a19a', '#d5dde6'],
          elementcannon: ['#c8f2ff', '#fff3a0'],
          frostmortar: ['#c8f2ff', '#ffb15a'],
          spikedbruiser: ['#f4a19a', '#d5dde6'],
          coinbastion: ['#ffe27a', '#a3c2f5'],
          hazardfloor: ['#f8d55a', '#ffb15a'],
          stormsky: ['#5aa0f0', '#b6e08a'],
          meltcrusher: ['#c8f08a', '#ffb15a'],
          megagatherer: ['#ffe27a', '#fff3a6'],
          frozenrazor: ['#c8f2ff', '#f8d55a'],
          boomerangstorm: ['#ffd08a', '#fff3a6'],
          supermagnet: ['#f0a0aa', '#fff3a6'],
          prismlaser: ['#9aeff8', '#c8f2ff'],
          meltdownlaser: ['#c8f08a', '#9aeff8'],
          lasercastle: ['#f4a19a', '#9aeff8'],
          starblaster: ['#a3c2f5', '#ffd08a'],
          spikepit: ['#d5dde6', '#f8d55a'],
          surpriseparty: ['#e8b8f0', '#ffb15a'],
          fixitfactory: ['#ffe27a', '#b6e08a'],
          skysweeper: ['#ffd7a8', '#ffd08a'],
          iceknight: ['#c8f2ff', '#b6e08a'],
          thundertrick: ['#fff3a0', '#e8b8f0'],
          trickwall: ['#e8b8f0', '#f4a19a'],
          trickshot: ['#e8b8f0', '#a3c2f5'],
          tricklob: ['#e8b8f0', '#ffd7a8'],
          trickpunch: ['#e8b8f0', '#f4a19a'],
          frosttrick: ['#c8f2ff', '#e8b8f0'],
          spiketrick: ['#d5dde6', '#e8b8f0'],
          gluetrick: ['#f8d55a', '#e8b8f0'],
          trickbank: ['#ffe27a', '#e8b8f0'],
          trickbomb: ['#ffb15a', '#e8b8f0'],
          trickspring: ['#b6e08a', '#e8b8f0'],
          zaptrick: ['#fff3a0', '#e8b8f0'],
          melttrick: ['#c8f08a', '#e8b8f0'],
          doubletrick: ['#e8b8f0', '#fff3a6'],
          boomerangfort: ['#ffd08a', '#f4a19a'],
          boomerangshooter: ['#ffd08a', '#a3c2f5'],
          skyboomerang: ['#ffd7a8', '#ffd08a'],
          boomerangfist: ['#ffd08a', '#f4a19a'],
          frostboomerang: ['#c8f2ff', '#ffd08a'],
          spikyboomerang: ['#d5dde6', '#ffd08a'],
          stickyboomerang: ['#f8d55a', '#ffd08a'],
          boomerangbank: ['#ffe27a', '#ffd08a'],
          boomboomerang: ['#ffb15a', '#ffd08a'],
          springboomerang: ['#b6e08a', '#ffd08a'],
          zapboomerang: ['#fff3a0', '#ffd08a'],
          acidboomerang: ['#c8f08a', '#ffd08a'],
          trickboomerang: ['#e8b8f0', '#ffd08a'],
          twinboomerang: ['#ffd08a', '#fff3a6'],
          magnetwall: ['#f0a0aa', '#f4a19a'],
          magnetshooter: ['#f0a0aa', '#a3c2f5'],
          magnetlobber: ['#f0a0aa', '#ffd7a8'],
          magnetfist: ['#f0a0aa', '#f4a19a'],
          frostmagnet: ['#c8f2ff', '#f0a0aa'],
          spikymagnet: ['#d5dde6', '#f0a0aa'],
          stickymagnet: ['#f8d55a', '#f0a0aa'],
          magnetbank: ['#ffe27a', '#f0a0aa'],
          magnetmine: ['#ffb15a', '#f0a0aa'],
          magnetspring: ['#b6e08a', '#f0a0aa'],
          zapmagnet: ['#fff3a0', '#f0a0aa'],
          acidmagnet: ['#c8f08a', '#f0a0aa'],
          trickmagnet: ['#e8b8f0', '#f0a0aa'],
          megamagnet: ['#f0a0aa', '#fff3a6'],
          magnetboomerang: ['#f0a0aa', '#ffd08a'],
          laserfort: ['#9aeff8', '#f4a19a'],
          lasershooter: ['#9aeff8', '#a3c2f5'],
          skylaser: ['#9aeff8', '#ffd7a8'],
          laserfist: ['#9aeff8', '#f4a19a'],
          frostlaser: ['#c8f2ff', '#9aeff8'],
          spikylaser: ['#d5dde6', '#9aeff8'],
          stickylaser: ['#f8d55a', '#9aeff8'],
          laserbank: ['#ffe27a', '#9aeff8'],
          lasermine: ['#ffb15a', '#9aeff8'],
          springlaser: ['#b6e08a', '#9aeff8'],
          zaplaser: ['#fff3a0', '#9aeff8'],
          acidlaser: ['#c8f08a', '#9aeff8'],
          tricklaser: ['#e8b8f0', '#9aeff8'],
          laserboomerang: ['#ffd08a', '#9aeff8'],
          lasermagnet: ['#f0a0aa', '#9aeff8'],
          repairfort: ['#b6e08a', '#f4a19a'],
          repairshooter: ['#b6e08a', '#a3c2f5'],
          repairlobber: ['#b6e08a', '#ffd7a8'],
          repairfist: ['#b6e08a', '#f4a19a'],
          frostrepair: ['#c8f2ff', '#b6e08a'],
          spikyrepair: ['#d5dde6', '#b6e08a'],
          stickyrepair: ['#f8d55a', '#b6e08a'],
          repairbank: ['#ffe27a', '#b6e08a'],
          repairmine: ['#ffb15a', '#b6e08a'],
          springrepair: ['#b6e08a', '#fff3a6'],
          zaprepair: ['#fff3a0', '#b6e08a'],
          acidrepair: ['#c8f08a', '#b6e08a'],
          trickrepair: ['#e8b8f0', '#b6e08a'],
          repairboomerang: ['#ffd08a', '#b6e08a'],
          repairmagnet: ['#f0a0aa', '#b6e08a'],
          repairlaser: ['#b6e08a', '#9aeff8'],
        };
        addEffect({
          kind: 'puff',
          x: mx,
          y: L.lawn.y + (e.row + 0.88) * L.cellH,
          dur: 0.55,
          size: size * 0.62,
        });
        addEffect({
          kind: 'word',
          text: top,
          x: mx,
          y: my,
          dur: 1.7,
          size: size * 0.42,
          rot: 0.05,
          color: colors[e.into][0],
        });
        addEffect({
          kind: 'word',
          text: bottom,
          x: mx,
          y: my - gap,
          dur: 1.85,
          size: size * 0.32,
          rot: -0.06,
          color: colors[e.into][1],
        });
        break;
      }
      case 'crunch':
        addEffect({
          kind: 'word',
          text: 'CRUNCH!',
          x: L.lawn.x + (e.col + 0.5) * L.cellW,
          y: L.lawn.y + (e.row + 0.4) * L.cellH,
          dur: 0.9,
          size: size * 0.28,
          rot: 0.12,
          color: '#f4a19a',
        });
        break;
      case 'revive':
        addEffect({
          kind: 'word',
          text: 'AGAIN!',
          x: L.lawn.x + e.x * L.cellW,
          y: laneY(e.row) - size * 0.35,
          dur: 0.8,
          size: size * 0.28,
          rot: -0.08,
          color: '#c8ec9f',
        });
        break;
      case 'hop':
        addEffect({
          kind: 'word',
          text: e.kind === 'pogo' || e.kind === 'flea' ? 'BOING!' : 'HOP!',
          x: L.lawn.x + e.x * L.cellW,
          y: laneY(e.row) - size * 0.85,
          dur: 0.55,
          size: size * 0.22,
          rot: 0.08,
          color: e.kind === 'pogo' || e.kind === 'flea' ? '#ffc2a1' : '#fde99a',
        });
        break;
      case 'shrug':
        addEffect({
          kind: 'word',
          text: 'NOPE!',
          x: L.lawn.x + e.x * L.cellW,
          y: laneY(e.row) - size * 0.7,
          dur: 0.6,
          size: size * 0.22,
          rot: -0.1,
          color: '#f8d55a',
        });
        break;
      case 'stab':
        addEffect({
          kind: 'word',
          text: 'STAB!',
          x: L.lawn.x + e.x * L.cellW,
          y: laneY(e.row) - size * 0.95,
          dur: 0.55,
          size: size * 0.22,
          rot: -0.12,
          color: '#f4a19a',
        });
        break;
      case 'poke':
        addEffect({
          kind: 'word',
          text: Math.random() > 0.5 ? 'OUCH!' : 'POKE!',
          x: L.lawn.x + e.x * L.cellW,
          y: laneY(e.row) - size * 0.9,
          dur: 0.5,
          size: size * 0.2,
          rot: 0.1,
          color: '#d5dde6',
        });
        break;
      case 'buzz':
        addEffect({
          kind: 'word',
          text: 'BUZZ!',
          x: L.lawn.x + e.x * L.cellW,
          y: laneY(e.row) - size * 0.95,
          dur: 0.55,
          size: size * 0.22,
          rot: -0.08,
          color: '#f2c43a',
        });
        break;
      case 'crush':
        addEffect({
          kind: 'word',
          text: 'CRUSH!',
          x: L.lawn.x + (e.col + 0.5) * L.cellW,
          y: L.lawn.y + (e.row + 0.35) * L.cellH,
          dur: 0.7,
          size: size * 0.28,
          rot: 0.1,
          color: '#f4a19a',
        });
        break;
      case 'swoop':
        addEffect({
          kind: 'word',
          text: 'SWOOP!',
          x: L.lawn.x + e.x * L.cellW,
          y: laneY(e.row) - size * 0.95,
          dur: 0.55,
          size: size * 0.24,
          rot: -0.08,
          color: '#f2c43a',
        });
        break;
      case 'spawn':
        addEffect({
          kind: 'word',
          text: 'SPAWN!',
          x: L.lawn.x + (e.x + 0.85) * L.cellW,
          y: Math.min(L.lawn.y + L.lawn.h - 18, Math.max(L.lawn.y + 18, laneY(e.row) + size * 0.12)),
          dur: 0.7,
          size: size * 0.18,
          rot: 0.08,
          color: '#ffb15a',
        });
        break;
      case 'freeze':
      case 'web':
        break;
      case 'fade':
        break;
      case 'beam':
      case 'repair':
      case 'smoke':
      case 'glow':
      case 'hide':
      case 'drop':
      case 'zigzag':
        break;
      case 'boomblast':
        addEffect({
          kind: 'word',
          text: 'KABOOM!',
          x: L.lawn.x + e.x * L.cellW,
          y: laneY(e.row) - size * 0.35,
          dur: 0.7,
          size: size * 0.28,
          rot: 0.08,
          color: '#ffb15a',
        });
        addEffect({
          kind: 'pop',
          x: L.lawn.x + e.x * L.cellW,
          y: laneY(e.row) - size * 0.1,
          dur: 0.34,
          size: size * 0.42,
        });
        break;
      case 'slugheal':
        addEffect({
          kind: 'word',
          text: 'HEAL!',
          x: L.lawn.x + e.x * L.cellW,
          y: laneY(e.row) - size * 0.95,
          dur: 0.55,
          size: size * 0.22,
          rot: 0.06,
          color: '#c8f08a',
        });
        break;
      case 'smash':
        addEffect({
          kind: 'word',
          text: 'SMASH!',
          x: L.lawn.x + (e.col + 0.5) * L.cellW,
          y: L.lawn.y + (e.row + 0.3) * L.cellH,
          dur: 0.7,
          size: size * 0.26,
          rot: -0.1,
          color: '#ffd08a',
        });
        break;
      case 'crown':
        addEffect({
          kind: 'word',
          text: 'CRACK!',
          x: L.lawn.x + e.x * L.cellW,
          y: laneY(e.row) - size * 1.05,
          dur: 0.75,
          size: size * 0.28,
          rot: 0.08,
          color: '#ffb15a',
        });
        break;
      case 'zap':
        addEffect({
          kind: 'word',
          text: 'ZAP!',
          x: L.lawn.x + (e.col + 0.5) * L.cellW,
          y: L.lawn.y + (e.row + 0.3) * L.cellH,
          dur: 0.7,
          size: size * 0.26,
          rot: -0.1,
          color: '#cbb8f0',
        });
        break;
      case 'scorch':
        addEffect({
          kind: 'word',
          text: 'SCORCHED!',
          x: L.lawn.x + (e.col + 0.5) * L.cellW,
          y: L.lawn.y + (e.row + 0.35) * L.cellH,
          dur: 0.9,
          size: size * 0.2,
          rot: 0.06,
          color: '#ffb15a',
        });
        break;
      case 'bossDown':
        addEffect({
          kind: 'word',
          text: 'BOSS DOWN! +100',
          x: L.lawn.x + L.lawn.w / 2,
          y: L.lawn.y + L.lawn.h / 2,
          dur: 1.8,
          size: L.portrait ? 42 : 52,
          rot: -0.05,
          color: '#fff3a6',
        });
        break;
      case 'sell':
        addEffect({
          kind: 'float',
          text: `+${e.refund}`,
          x: L.lawn.x + (e.col + 0.5) * L.cellW,
          y: L.lawn.y + (e.row + 0.3) * L.cellH,
          dur: 1,
          size: size * 0.28,
        });
        break;
      case 'perk':
        break;
      case 'gather':
        addEffect({
          kind: 'float',
          text: `+${e.amount}`,
          x: L.lawn.x + (e.col + 0.5) * L.cellW,
          y: L.lawn.y + (e.row + 0.2) * L.cellH,
          dur: 1,
          size: size * 0.28,
        });
        break;
      case 'kaboom':
        addEffect({
          kind: 'word',
          text: 'KABOOM!',
          x: L.lawn.x + (e.col + 0.5) * L.cellW,
          y: L.lawn.y + (e.row + 0.35) * L.cellH,
          dur: 0.8,
          size: size * 0.32,
          rot: -0.08,
          color: '#ffb15a',
        });
        addEffect({
          kind: 'pop',
          x: L.lawn.x + (e.col + 0.5) * L.cellW,
          y: L.lawn.y + (e.row + 0.55) * L.cellH,
          dur: 0.4,
          size: size * 0.5,
        });
        break;
      case 'boing':
        addEffect({
          kind: 'word',
          text: 'BOING!',
          x: L.lawn.x + e.x * L.cellW,
          y: laneY(e.row) - size * 0.95,
          dur: 0.55,
          size: size * 0.24,
          rot: 0.08,
          color: '#b6e08a',
        });
        break;
      case 'yoink':
        addEffect({
          kind: 'word',
          text: 'YOINK!',
          x: L.lawn.x + e.x * L.cellW,
          y: laneY(e.row) - size * 0.95,
          dur: 0.6,
          size: size * 0.24,
          rot: -0.1,
          color: '#cbb8f0',
        });
        break;
      case 'tricked':
        addEffect({
          kind: 'word',
          text: 'TRICKED!',
          x: L.lawn.x + (e.col + 0.5) * L.cellW,
          y: Math.max(L.lawn.y + 10, L.lawn.y + e.row * L.cellH - 8),
          dur: 0.85,
          size: size * 0.22,
          rot: -0.08,
          color: '#e8b8f0',
        });
        addEffect({
          kind: 'pop',
          x: L.lawn.x + e.x * L.cellW,
          y: laneY(e.row) - size * 0.08,
          dur: 0.28,
          size: size * 0.28,
        });
        break;
      case 'split':
        addEffect({
          kind: 'word',
          text: 'SPLIT!',
          x: L.lawn.x + e.x * L.cellW,
          y: laneY(e.row) - size * 0.9,
          dur: 0.7,
          size: size * 0.26,
          rot: 0.08,
          color: '#cbb8f0',
        });
        break;
      case 'puff':
        addEffect({
          kind: 'word',
          text: 'PUFF!',
          x: L.lawn.x + e.x * L.cellW,
          y: laneY(e.row) - size * 0.95,
          dur: 0.6,
          size: size * 0.22,
          rot: 0.08,
          color: '#b6e08a',
        });
        addEffect({
          kind: 'puff',
          x: L.lawn.x + e.x * L.cellW,
          y: laneY(e.row) - size * 0.1,
          dur: 0.45,
          size: size * 0.5,
        });
        break;
      case 'waveStart':
        if (e.wave === 0 && view.game.endless) toast('Endless! Every critter can show up. How far can you go?');
        else if (view.game.endless && (e.wave + 1) % 5 === 0) toast('Boss wave! Crack the giant bug.');
        else if (view.game.endless && e.wave === 5) toast('Hot waves! Tiles can scorch, and Sap Beetles zap towers.');
        else if (e.wave === 0 && view.game.levelId > 1) toast(view.game.level.intro);
        addEffect({
          kind: 'word',
          text: !view.game.endless && e.wave === view.game.totalWaves - 1 ? 'FINAL WAVE!' : `WAVE ${e.wave + 1}!`,
          x: L.lawn.x + L.lawn.w / 2,
          y: L.lawn.y + L.lawn.h / 2,
          dur: 1.6,
          size: L.portrait ? 64 : 76,
          rot: -0.06,
          color: '#fde99a',
        });
        break;
      case 'waveClear':
        if (view.duo || view.game.battle || view.game.team) break;
        view.wallet = awardWaveCash(view.wallet);
        if (e.bonus > 0) {
          addEffect({
            kind: 'word',
            text: 'WAVE CLEAR!',
            x: L.lawn.x + L.lawn.w / 2,
            y: L.lawn.y + L.lawn.h / 2 - 30,
            dur: 1.8,
            size: L.portrait ? 56 : 68,
            rot: 0.05,
            color: '#c8ec9f',
          });
          addEffect({
            kind: 'float',
            text: `+${e.bonus}`,
            x: L.lawn.x + L.lawn.w / 2,
            y: L.lawn.y + L.lawn.h / 2 + 50,
            dur: 1.6,
            size: 40,
          });
        }
        addEffect({
          kind: 'cash',
          text: `+$${WAVE_CASH}`,
          x: L.lawn.x + L.lawn.w / 2,
          y: L.lawn.y + L.lawn.h * 0.38,
          dur: 1.8,
          size: L.portrait ? 48 : 58,
          rot: -0.05,
          color: '#f0c43a',
        });
        break;
      case 'bricks':
        addEffect({
          kind: 'float',
          text: `+${e.amount}`,
          x: L.bricksPill.x + L.bricksPill.w * 0.62,
          y: L.bricksPill.y + L.bricksPill.h + 26,
          dur: 0.9,
          size: 22,
        });
        break;
    }
  }
}

// ---------- input ----------

function commitOutcome() {
  if (view.outcome || view.duo || view.game.duo || view.game.battle || view.game.team) return;
  const g = view.game;
  if (g.endless) {
    if (g.phase !== 'lost') return;
    const score = endlessScore({
      lives: g.lives,
      bricks: g.bricks,
      wavesCleared: g.waveIndex,
      towersBuilt: g.towersBuilt,
      bastionsBuilt: g.bastionsBuilt,
    });
    const wave = g.waveIndex + 1;
    const rec = recordEndless(view.records, wave, score);
    view.records = rec.records;
    view.outcome = {
      score,
      stars: 0,
      wave,
      bestScore: rec.best.score,
      bestStars: 0,
      bestWave: rec.best.wave,
      newScore: rec.newScore,
      newWave: rec.newWave,
    } satisfies RunOutcome;
    return;
  }
  if (g.phase !== 'won') return;
  const scored = campaignScore({
    lives: g.lives,
    bricks: g.bricks,
    wavesCleared: g.waveIndex + 1,
    towersBuilt: g.towersBuilt,
    bastionsBuilt: g.bastionsBuilt,
  });
  const rec = recordLevel(view.records, g.levelId, scored.score, scored.stars);
  view.records = bankCarry(rec.records, g.levelId, g.bricks).records;
  if (rec.revealed) view.reveal = rec.revealed;
  view.outcome = {
    score: scored.score,
    stars: scored.stars,
    wave: g.waveIndex + 1,
    bestScore: rec.best.score,
    bestStars: rec.best.stars,
    bestWave: 0,
    newScore: rec.isNew,
    newWave: false,
    revealed: rec.revealed,
  };
}

function clampAlmanac() {
  const L = renderer.L;
  const pages = pageCount(L, view.almanacTab);
  view.almanacPage = Math.max(0, Math.min(view.almanacPage, pages - 1));
  const max = tabCount(view.almanacTab) - 1;
  view.almanacIndex = Math.max(0, Math.min(view.almanacIndex, max));
}

function openAlmanac() {
  view.almanacOpen = true;
  clampAlmanac();
  if (view.screen === 'play' && !view.paused) {
    view.paused = true;
    view.almanacHeldPause = true;
  } else {
    view.almanacHeldPause = false;
  }
}

function closeAlmanac() {
  if (!view.almanacOpen) return;
  view.almanacOpen = false;
  if (view.almanacHeldPause) view.paused = false;
  view.almanacHeldPause = false;
}

function upgradeSelectedLego() {
  if (view.almanacTab !== 'legos') return;
  const kind = ALMANAC_LEGOS[view.almanacIndex];
  if (!kind) return;
  const level = legoLevel(view.wallet.levels, kind);
  if (level >= MAX_LEGO_LEVEL) return;
  const cost = upgradeCost(level);
  if (view.wallet.cash < cost) {
    toast(`Need $${cost} to upgrade`);
    return;
  }
  const result = tryUpgrade(view.wallet, kind);
  if (!result.ok) return;
  view.wallet = result.wallet;
  view.game.setUpgrades(view.wallet.levels);
  toast(`${TOWERS[kind].label} is now LVL ${level + 1}!`, 1.6);
}

function setAlmanacTab(tab: AlmanacTab) {
  view.almanacTab = tab;
  view.almanacPage = 0;
  view.almanacIndex = 0;
}

function turnAlmanacPage(dir: number) {
  const pages = pageCount(renderer.L, view.almanacTab);
  if (pages <= 1) return;
  view.almanacPage = (view.almanacPage + dir + pages) % pages;
  const start = view.almanacPage * pageSize(renderer.L, view.almanacTab);
  view.almanacIndex = start;
}

function almanacTargetAt(x: number, y: number): string | null {
  const A = almanacLayout(renderer.L, view.almanacTab, view.almanacPage);
  if (hit(A.close, x, y, 6)) return 'almanac-close';
  if (hit(A.tabs.legos, x, y, 4)) return 'almanac-tab-legos';
  if (hit(A.tabs.merges, x, y, 4)) return 'almanac-tab-merges';
  if (hit(A.tabs.triples, x, y, 4)) return 'almanac-tab-triples';
  if (hit(A.tabs.bugs, x, y, 4)) return 'almanac-tab-bugs';
  if (A.paged && hit(A.prev, x, y, 6)) return 'almanac-prev';
  if (A.paged && hit(A.next, x, y, 6)) return 'almanac-next';
  const start = view.almanacPage * pageSize(renderer.L, view.almanacTab);
  for (let i = 0; i < A.tiles.length; i++) {
    if (hit(A.tiles[i], x, y, 4)) return `almanac-tile-${start + i}`;
  }
  if (view.almanacTab === 'legos' && hit(A.upgradeBtn, x, y, 6)) return 'almanac-upgrade';
  if (hit(A.book, x, y, 0)) return 'almanac-book';
  return 'almanac-outside';
}

function uiTargetAt(x: number, y: number): string | null {
  const L = renderer.L;
  if (view.almanacOpen) return almanacTargetAt(x, y);
  if (view.screen !== 'sheet' && view.screen !== 'howto' && !view.duo && hit(legoButtonRect(L, view.screen === 'play' ? 'play' : 'title'), x, y, 6)) {
    if (view.screen === 'title' || view.screen === 'modes') return 'lego';
    const g = view.game;
    if (g.phase !== 'won' && g.phase !== 'lost' && !g.awaitingPerk) return 'lego';
  }
  if (view.mockup === 'chooser') {
    const C = chooserLayout(L);
    if (hit(C.team, x, y, 6)) return 'team-up';
    if (hit(C.battle, x, y, 6)) return 'bug-battle';
    if (hit(C.back, x, y, 6)) return 'chooser-back';
    return null;
  }
  if (view.mockup === 'teamPick') {
    const P = teamPickLayout(L);
    if (hit(P.easy, x, y, 6)) return 'team-easy';
    if (hit(P.medium, x, y, 6)) return 'team-medium';
    if (hit(P.boss, x, y, 6)) return 'team-boss';
    if (hit(P.back, x, y, 6)) return 'team-pick-back';
    return null;
  }
  if (view.screen === 'modes') {
    const M = modeLayout(L);
    if (hit(M.single, x, y, 6)) return 'single';
    if (hit(M.duo, x, y, 6)) return 'double';
    return null;
  }
  if (view.screen === 'howto') {
    const H = howtoLayout(L);
    if (hit(H.play, x, y, 6)) return 'howto-play';
    if (hit(H.back, x, y, 6)) return 'howto-back';
    return null;
  }
  if (view.screen === 'title') {
    const title = titleLayout(L);
    if (hit(title.endless, x, y, 6)) return 'endless';
    for (let i = 0; i < title.levels.length; i++) if (hit(title.levels[i], x, y, 6)) return `level${LEVEL_IDS[i]}`;
    return null;
  }
  const g = view.game;
  if (view.game.battle || view.game.team || view.mockup === 'trophy') {
    if (view.mockup === 'trophy' || view.game.phase === 'won' || view.game.phase === 'lost') {
      const T = teamTrophyLayout(L);
      if (hit(T.again, x, y, 6)) return 'party-again';
      if (hit(T.home, x, y, 6)) return 'party-home';
      return null;
    }
    if (view.paused) {
      for (const b of overlayLayout(L, 'pause', overlayExtra(view.game)).buttons) if (hit(b.rect, x, y, 6)) return b.id;
      return null;
    }
    if (hit(L.pauseBtn, x, y, 6)) return 'pause';
    if (view.game.team) {
      if (hit(L.pageFlip, x, y, 8)) return 'page';
      if (L.pageFlipP2 && hit(L.pageFlipP2, x, y, 8)) return 'page-p2';
      if (L.giftP1 && hit(L.giftP1, x, y, 6)) return 'gift-p1';
      if (L.giftP2 && hit(L.giftP2, x, y, 6)) return 'gift-p2';
      const start = L.startTeam ?? L.startBtn;
      if ((view.game.phase === 'ready' || view.game.phase === 'intermission') && hit(start, x, y, 6)) return 'team-start';
      for (const k of toolsOnPage(view.toolPage)) {
        const rect = L.toolSlots[toolsOnPage(view.toolPage).indexOf(k)];
        if (rect && hit(rect, x, y, 8)) return `p1-${k}`;
      }
      for (const k of toolsOnPage(view.toolPageP2)) {
        const rect = L.toolSlots2[toolsOnPage(view.toolPageP2).indexOf(k)];
        if (rect && hit(rect, x, y, 8)) return `p2-${k}`;
      }
      return null;
    }
    if (view.game.battleTurn === 'lego') {
      if (hit(L.pageFlip, x, y, 8)) return 'page';
      if (L.doneBtn && hit(L.doneBtn, x, y, 6)) return 'battle-done';
      for (const k of toolsOnPage(view.toolPage)) {
        const rect = toolRect(L, k, view.toolPage);
        if (rect && hit(rect, x, y, 8)) return k;
      }
      return null;
    }
    if (view.game.battleTurn === 'bug') {
      if (L.bugPageFlip && hit(L.bugPageFlip, x, y, 8)) return 'bug-page';
      if (L.doneBtn && hit(L.doneBtn, x, y, 6)) return 'battle-done';
      const bugs = battleBugsOnPage(view.bugPage);
      for (let i = 0; i < bugs.length; i++) {
        const rect = L.bugSlots?.[i];
        if (rect && hit(rect, x, y, 8)) return `bug-${bugs[i]}`;
      }
      return null;
    }
    return null;
  }
  if (view.mockup === 'battle' || view.mockup === 'team' || view.mockup === 'legoTurn' || view.mockup === 'bugTurn' || view.mockup === 'fight') {
    if (hit(L.pauseBtn, x, y, 6)) return 'mockup-back';
    return null;
  }
  if (view.duo && (g.phase === 'won' || g.phase === 'lost')) {
    const T = duoTrophyLayout(L);
    if (hit(T.again, x, y, 6)) return 'duo-again';
    if (hit(T.home, x, y, 6)) return 'duo-home';
    return null;
  }
  if (g.phase === 'won' || g.phase === 'lost' || view.paused) {
    const kind = g.phase === 'won' || g.phase === 'lost' ? g.phase : 'pause';
    for (const b of overlayLayout(L, kind, overlayExtra(g)).buttons) if (hit(b.rect, x, y, 6)) return b.id;
    return null;
  }
  if (view.duo) {
    if (hit(L.pauseBtn, x, y, 6)) return 'pause';
    if (hit(L.pageFlip, x, y, 8)) return 'page';
    if (L.bugPageFlip && hit(L.bugPageFlip, x, y, 8)) return 'bug-page';
    for (const k of toolsOnPage(view.toolPage)) {
      const rect = toolRect(L, k, view.toolPage);
      if (rect && hit(rect, x, y, 8)) return k;
    }
    const bugs = duoBugsOnPage(view.bugPage);
    for (let i = 0; i < bugs.length; i++) {
      const rect = L.bugSlots?.[i];
      if (rect && hit(rect, x, y, 8)) return `bug-${bugs[i]}`;
    }
    if (view.selectedBug) {
      for (let i = 0; i < (L.rowBtns?.length ?? 0); i++) {
        if (hit(L.rowBtns![i], x, y, 2)) return `row-${i}`;
      }
    }
    return null;
  }
  if (g.awaitingPerk) {
    const cards = perkCardLayout(L).cards;
    for (let i = 0; i < cards.length; i++) if (hit(cards[i], x, y, 6)) return `perk${i}`;
    return null;
  }
  if (hit(L.pauseBtn, x, y, 6)) return 'pause';
  if (g.endless && hit(L.sellBtn, x, y, 6)) return 'sell';
  if (hit(L.startBtn, x, y, 6)) return 'start';
  if (hit(L.pageFlip, x, y, 8)) return 'page';
  for (const k of toolsOnPage(view.toolPage)) {
    const rect = toolRect(L, k, view.toolPage);
    if (rect && hit(rect, x, y, 8)) return k;
  }
  return null;
}

function onPointerDown(ev: PointerEvent) {
  ev.preventDefault();
  const { x, y } = renderer.toDesign(ev.clientX, ev.clientY);
  const target = uiTargetAt(x, y);
  switch (target) {
    case 'lego':
      openAlmanac();
      return;
    case 'almanac-close':
    case 'almanac-outside':
      closeAlmanac();
      return;
    case 'almanac-tab-legos':
      setAlmanacTab('legos');
      return;
    case 'almanac-tab-merges':
      setAlmanacTab('merges');
      return;
    case 'almanac-tab-triples':
      setAlmanacTab('triples');
      return;
    case 'almanac-tab-bugs':
      setAlmanacTab('bugs');
      return;
    case 'almanac-prev':
      turnAlmanacPage(-1);
      return;
    case 'almanac-next':
      turnAlmanacPage(1);
      return;
    case 'almanac-book':
      return;
    case 'almanac-upgrade':
      upgradeSelectedLego();
      return;
    case 'single':
      view.screen = 'title';
      return;
    case 'double':
      showChooser();
      return;
    case 'team-up':
      showTeamPick();
      return;
    case 'team-easy':
      startTeamUp('EASY');
      return;
    case 'team-medium':
      startTeamUp('MEDIUM');
      return;
    case 'team-boss':
      startTeamUp('BOSS');
      return;
    case 'team-pick-back':
      showChooser();
      return;
    case 'bug-battle':
      startBugBattle();
      return;
    case 'party-again':
      if (view.game.battle) startBugBattle();
      else startTeamUp(view.teamLevel);
      return;
    case 'party-home':
      showChooser();
      return;
    case 'battle-done':
      if (view.game.battleTurn === 'lego') {
        view.game.finishLegoTurn();
        view.selected = null;
        view.mockup = 'bugTurn';
        renderer.setMockup('bugTurn');
      } else if (view.game.battleTurn === 'bug') {
        view.game.startBattleFight();
        view.selectedBug = null;
        view.mockup = 'fight';
        renderer.setMockup('fight');
      }
      return;
    case 'page-p2':
      view.toolPageP2 = nextToolPage(view.toolPageP2);
      view.selectedP2 = null;
      return;
    case 'gift-p1':
      if (!view.game.giftTeam(1)) toast('Need 20 bricks to gift');
      return;
    case 'gift-p2':
      if (!view.game.giftTeam(2)) toast('Need 20 bricks to gift');
      return;
    case 'team-start':
      view.game.startTeamWave();
      return;
    case 'chooser-back':
      goHome();
      return;
    case 'mockup-back':
      showChooser();
      return;
    case 'howto-play':
      newDuoGame();
      return;
    case 'howto-back':
      view.screen = 'modes';
      return;
    case 'duo-again':
      newDuoGame();
      return;
    case 'duo-home':
      goHome();
      return;
    case 'bug-page':
      view.bugPage = view.game.battle ? nextBattleBugPage(view.bugPage) : nextDuoBugPage(view.bugPage);
      view.selectedBug = null;
      return;
    case 'endless':
      newGame(3, true);
      return;
    case 'next': {
      const next = nextLevelId(view.game.levelId);
      if (next) newGame(next);
      return;
    }
    case 'restart':
      if (view.game.battle) startBugBattle();
      else if (view.game.team) startTeamUp(view.teamLevel);
      else newGame();
      return;
    case 'menu':
      if (view.duo || view.game.battle || view.game.team) {
        showChooser();
        return;
      }
      view.screen = 'title';
      view.paused = false;
      view.almanacOpen = false;
      view.almanacHeldPause = false;
      return;
    case 'resume':
    case 'pause':
      view.paused = !view.paused;
      return;
    case 'start':
      startWave();
      return;
    case 'sell':
      view.game.toggleSell();
      view.selected = null;
      return;
    case 'page':
      view.toolPage = nextToolPage(view.toolPage);
      view.selected = null;
      return;
    case 'perk0':
      pickPerk(0);
      return;
    case 'perk1':
      pickPerk(1);
      return;
    case 'perk2':
      pickPerk(2);
      return;
    default:
      if (target?.startsWith('level')) {
        const id = Number(target.slice(5)) as LevelId;
        if (isLevelUnlocked(view.records, id)) newGame(id);
        return;
      }
      if (target?.startsWith('p1-')) {
        const kind = target.slice(3) as TowerKind;
        view.selected = view.selected === kind ? null : kind;
        return;
      }
      if (target?.startsWith('p2-')) {
        const kind = target.slice(3) as TowerKind;
        view.selectedP2 = view.selectedP2 === kind ? null : kind;
        return;
      }
      if (target && (view.game.toolOrder as readonly string[]).includes(target)) {
        selectTool(target as TowerKind);
        return;
      }
      if (target === 'bug-page' && view.game.battle) {
        view.bugPage = nextBattleBugPage(view.bugPage);
        view.selectedBug = null;
        return;
      }
      if (target?.startsWith('bug-') && target !== 'bug-page') {
        const kind = target.slice(4);
        if (view.game.battle && (isDuoBug(kind as never) || isBattleBoss(kind as never))) {
          view.selectedBug = view.selectedBug === kind ? null : (kind as typeof view.selectedBug);
          return;
        }
        if (isDuoBug(kind as never)) {
          view.selectedBug = view.selectedBug === kind ? null : (kind as typeof view.selectedBug);
          if (view.selectedBug && view.game.slime < duoBugCost(view.selectedBug)) {
            toast(`Need ${duoBugCost(view.selectedBug) - Math.floor(view.game.slime)} more slime`);
          }
        }
        return;
      }
      if (target?.startsWith('row-')) {
        sendSelectedBug(Number(target.slice(4)));
        return;
      }
      if (target?.startsWith('almanac-tile-')) {
        view.almanacIndex = Number(target.slice('almanac-tile-'.length));
        return;
      }
  }
  if (view.screen !== 'play' || view.paused) return;
  const g = view.game;
  if (g.phase === 'won' || g.phase === 'lost' || g.awaitingPerk) return;
  const cell = cellAt(renderer.L, x, y);
  if (cell) {
    view.hover = ev.pointerType === 'mouse' ? cell : null;
    if (view.game.battle) {
      if (view.game.battleTurn === 'lego') {
        if (cell.col >= 4) return;
        tryBattlePlace(cell.row, cell.col);
      } else if (view.game.battleTurn === 'bug') {
        if (cell.col < 4) return;
        placeBattleBug(cell.row, cell.col, ev.pointerType);
      }
      if (ev.pointerType !== 'mouse') view.hover = null;
      return;
    }
    if (view.game.team) {
      placeTeamCell(cell.row, cell.col);
      if (ev.pointerType !== 'mouse') view.hover = null;
      return;
    }
    if (view.duo) {
      if (view.selected) tryPlace(cell.row, cell.col);
      else if (view.selectedBug) sendSelectedBug(cell.row);
      else tryPlace(cell.row, cell.col);
      if (ev.pointerType !== 'mouse') view.hover = null;
      return;
    }
    if (g.sellMode) {
      if (!g.sell(cell.row, cell.col)) toast('Tap a tower to sell it');
      return;
    }
    tryPlace(cell.row, cell.col);
    if (ev.pointerType !== 'mouse') view.hover = null;
  }
}

function sendSelectedBug(row: number) {
  const kind = view.selectedBug;
  if (!kind) {
    toast('Pick a bug first, then tap a row');
    return;
  }
  const res = view.game.sendBug(kind, row);
  view.hover = null;
  if (res === 'slime') toast(`Need ${duoBugCost(kind)} slime`);
  else if (res === 'wait') toast('Wait a moment before sending another bug');
}

function onPointerMove(ev: PointerEvent) {
  const { x, y } = renderer.toDesign(ev.clientX, ev.clientY);
  if (ev.pointerType !== 'mouse') return;
  view.hoverUi = uiTargetAt(x, y);
  view.hover = view.screen === 'play' ? cellAt(renderer.L, x, y) : null;
  if (view.game.battle && view.game.battleTurn === 'bug' && view.hover) {
    const offer = comboOffer(view.hover.row, view.hover.col);
    view.comboPreview = offer ? { row: view.hover.row, col: view.hover.col, name: offer.name } : null;
  } else if (view.game.battleTurn !== 'bug') {
    view.comboPreview = null;
  }
  canvas.style.cursor = view.hoverUi || (view.hover && (view.selected || view.selectedBug)) ? 'pointer' : 'default';
}

let swipeX = 0;
let swipeY = 0;
let swiping = false;

canvas.addEventListener('pointerdown', (ev) => {
  swipeX = ev.clientX;
  swipeY = ev.clientY;
  swiping = view.almanacOpen;
  onPointerDown(ev);
});
canvas.addEventListener('pointerup', (ev) => {
  if (!swiping || !view.almanacOpen) {
    swiping = false;
    return;
  }
  const dx = ev.clientX - swipeX;
  const dy = ev.clientY - swipeY;
  swiping = false;
  if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.2) turnAlmanacPage(dx < 0 ? 1 : -1);
});
canvas.addEventListener('pointermove', onPointerMove);
canvas.addEventListener(
  'wheel',
  (ev) => {
    if (!view.almanacOpen) return;
    ev.preventDefault();
    if (Math.abs(ev.deltaY) < 8 && Math.abs(ev.deltaX) < 8) return;
    turnAlmanacPage(ev.deltaY > 0 || ev.deltaX > 0 ? 1 : -1);
  },
  { passive: false },
);
canvas.addEventListener('pointerleave', () => {
  view.hover = null;
  view.hoverUi = null;
  view.comboPreview = null;
});
function blockBrowserTouch(ev: TouchEvent) {
  if (ev.cancelable) ev.preventDefault();
}
canvas.addEventListener('touchstart', blockBrowserTouch, { passive: false });
canvas.addEventListener('touchmove', blockBrowserTouch, { passive: false });
canvas.addEventListener('touchend', blockBrowserTouch, { passive: false });
window.addEventListener(
  'gesturestart',
  (ev) => {
    ev.preventDefault();
  },
  { passive: false },
);
canvas.addEventListener('contextmenu', (e) => {
  e.preventDefault();
  if (view.screen !== 'play' || view.paused || view.game.awaitingPerk) return;
  const { x, y } = renderer.toDesign(e.clientX, e.clientY);
  const cell = cellAt(renderer.L, x, y);
  if (!cell || !view.game.endless) return;
  if (!view.game.sellMode) view.game.toggleSell();
  if (!view.game.sell(cell.row, cell.col)) view.game.sellMode = false;
});

window.addEventListener('keydown', (e) => {
  if (view.almanacOpen) {
    if (e.key === 'Escape' || e.key === 'p' || e.key === 'P') {
      closeAlmanac();
      return;
    }
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      turnAlmanacPage(1);
      return;
    }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      turnAlmanacPage(-1);
      return;
    }
    return;
  }
  if (view.screen === 'modes') {
    if (e.key === 'Enter' || e.key === '1') view.screen = 'title';
    else if (e.key === '2') showChooser();
    return;
  }
  if (view.screen === 'howto') {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      newDuoGame();
    } else if (e.key === 'Escape') view.screen = 'modes';
    return;
  }
  if (view.screen === 'title') {
    if (e.key === 'Enter') newGame(1);
    else if (e.key >= '1' && e.key <= '9') {
      const id = Number(e.key) as LevelId;
      if (isLevelUnlocked(view.records, id)) newGame(id);
    } else if (e.key === '0') newGame(3, true);
    return;
  }
  const g = view.game;
  if (view.duo && (g.phase === 'won' || g.phase === 'lost')) {
    if (e.key === 'Enter' || e.key === 'r' || e.key === 'R') newDuoGame();
    else if (e.key === 'Escape') goHome();
    return;
  }
  if (g.phase === 'won' || g.phase === 'lost') {
    if (e.key === 'n' || e.key === 'N') {
      const next = nextLevelId(g.levelId);
      if (g.phase === 'won' && !g.endless && next) newGame(next);
      else if (g.phase === 'won' && !g.endless) newGame(3, true);
      return;
    }
    if (e.key === 'Enter' || e.key === 'r' || e.key === 'R') newGame();
    return;
  }
  if (g.awaitingPerk) {
    if (e.key === '1') pickPerk(0);
    else if (e.key === '2') pickPerk(1);
    else if (e.key === '3') pickPerk(2);
    return;
  }
  if (e.key === 'Escape' && g.sellMode) {
    g.sellMode = false;
    return;
  }
  if (e.key === 'x' || e.key === 'X') {
    if (g.endless) {
      g.toggleSell();
      view.selected = null;
    }
    return;
  }
  if (e.key === 'p' || e.key === 'P' || e.key === 'Escape') {
    view.paused = !view.paused;
    return;
  }
  if (view.paused) return;
  if (e.key === 'Tab' || e.key === 'q' || e.key === 'Q') {
    e.preventDefault();
    view.toolPage = nextToolPage(view.toolPage);
    view.selected = null;
    return;
  }
  const tools = toolsOnPage(view.toolPage);
  if (e.key === '1' && tools[0]) selectTool(tools[0]);
  else if (e.key === '2' && tools[1]) selectTool(tools[1]);
  else if (e.key === '3' && tools[2]) selectTool(tools[2]);
  else if (e.key === '4' && tools[3]) selectTool(tools[3]);
  else if (e.key === '5' && tools[4]) selectTool(tools[4]);
  if (view.duo) return;
  if (e.key === ' ' || e.key === 'Enter') {
    e.preventDefault();
    startWave();
  }
});

document.addEventListener('visibilitychange', () => {
  if (document.hidden && view.screen === 'play') {
    const p = view.game.phase;
    if (p !== 'won' && p !== 'lost') view.paused = true;
  }
});

// ---------- loop ----------

let last = performance.now();
function frame(now: number) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  view.time += dt;
  if (view.screen === 'play' && !view.paused && !view.hold) {
    view.game.update(dt);
    handleEvents(view.game.drainEvents());
    commitOutcome();
    if (view.game.team && (view.game.phase === 'won' || view.game.phase === 'lost') && view.mockup !== 'trophy') {
      view.mockup = 'trophy';
      renderer.setMockup('trophy');
    }
  }
  if (!view.freezeFx) {
    for (const fx of view.effects) fx.t += dt;
    view.effects = view.effects.filter((fx) => fx.t < fx.dur);
  }
  if (view.toast) {
    view.toast.t += dt;
    if (view.toast.t >= view.toast.dur) view.toast = null;
  }
  if (view.comboPop) {
    view.comboPop.t += dt;
    if (view.comboPop.t >= 1.1) view.comboPop = null;
  }
  view.shakeT = Math.max(0, view.shakeT - dt);
  if (view.denyTool) {
    view.denyTool.t -= dt;
    if (view.denyTool.t <= 0) view.denyTool = null;
  }
  if (view.denyBug) {
    view.denyBug.t -= dt;
    if (view.denyBug.t <= 0) view.denyBug = null;
  }
  renderer.render(view);
  requestAnimationFrame(frame);
}

let resizeRaf = 0;
window.addEventListener('resize', () => {
  cancelAnimationFrame(resizeRaf);
  resizeRaf = requestAnimationFrame(() => {
    renderer.resize();
    if (view.almanacOpen) clampAlmanac();
  });
});

/** Dev-only fast campaign, used by `?shot=win` to reach the real win screen. */
function rushCampaign(level: LevelId, rng: () => number) {
  const g = new Game(rng, level);
  const rows = [2, 1, 3, 0, 4];
  const plan: Array<readonly [TowerKind, number, number]> = [];
  for (const col of [0, 1]) for (const row of rows) plan.push(['shooter', row, col]);
  for (const row of rows) plan.push(['wall', row, 4]);
  for (const row of rows) plan.push(['trap', row, 6]);
  let t = 0;
  while (g.phase !== 'won' && g.phase !== 'lost' && t < 900) {
    if (g.phase === 'ready' || g.phase === 'intermission') {
      for (const [kind, row, col] of plan) {
        if (g.grid[row][col]) continue;
        if (g.place(kind, row, col) !== 'ok') break;
      }
      if (g.phase === 'ready') g.startWave();
    }
    for (let i = 0; i < 8; i++) g.update(0.05);
    t += 0.4;
  }
  g.drainEvents();
  return g;
}

async function boot() {
  const fontsReady = Promise.all([
    document.fonts.load('40px "Luckiest Guy"'),
    document.fonts.load('24px "Patrick Hand"'),
  ]).catch(() => undefined);
  await Promise.race([fontsReady, new Promise((r) => setTimeout(r, 2500))]);
  renderer.resize();
  const params = new URLSearchParams(location.search);
  const shot = params.get('shot');
  const scene = params.get('scene');
  if (scene === 'endless-boss' || shot === 'endless-boss') {
    view.game = makeEndlessBossShowcase();
    view.screen = 'play';
    view.hold = true;
    view.paused = false;
    renderer.setTheme('quarry');
    handleEvents([
      { type: 'swoop', row: 2, x: 6.1 },
      { type: 'zap', row: 3, col: 4 },
      { type: 'scorch', row: 0, col: 3 },
      { type: 'scorch', row: 4, col: 6 },
    ]);
    for (const fx of view.effects) fx.t = Math.min(0.22, fx.dur * 0.18);
    view.freezeFx = true;
  } else if (scene === 'endless-perks' || shot === 'endless-perks') {
    view.game = makeEndlessPerksShowcase();
    view.screen = 'play';
    view.hold = true;
    view.paused = false;
    renderer.setTheme('quarry');
  } else if (shot === 'king-sheet') {
    view.screen = 'sheet';
    view.hold = true;
  } else if (shot === 'sparks-sheet') {
    view.screen = 'sheet';
    view.sheetKind = 'sparks';
    view.hold = true;
  } else if (shot === 'sparks-merges') {
    view.screen = 'sheet';
    view.sheetKind = 'merges';
    view.hold = true;
  } else if (shot === 'triples2-sheet') {
    view.screen = 'sheet';
    view.sheetKind = 'triples2';
    view.hold = true;
  } else if (shot === 'triples2-board') {
    const g = new Game(mulberry32(24), 2);
    g.bricks = 4000;
    const plant = (a: TowerKind, b: TowerKind, c: TowerKind, row: number, col: number) => {
      g.place(a, row, col);
      g.place(b, row, col);
      g.place(c, row, col);
    };
    plant('boomerang', 'boomerang', 'boomerang', 0, 1);
    plant('magnet', 'magnet', 'magnet', 1, 1);
    plant('laser', 'ice', 'tingling', 2, 1);
    plant('laser', 'repair', 'wall', 3, 1);
    plant('magnet', 'spikebrick', 'trap', 4, 2);
    plant('repair', 'gatherer', 'wall', 2, 3);
    plant('boomerang', 'lobber', 'spring', 0, 3);
    plant('repair', 'smacker', 'ice', 1, 3);
    g.insertEnemy('blob', 2, 6.2, { age: 1.1 });
    g.insertEnemy('flyingAnt', 0, 6.6, { age: 0.8 });
    g.insertEnemy('beetle', 1, 5.8, { age: 0.9, hp: 90 });
    g.insertEnemy('roller', 3, 6.4, { age: 0.6 });
    g.insertEnemy('lakeLice', 2, 7.2, { age: 0.5 });
    g.startWave();
    g.drainEvents();
    view.game = g;
    view.screen = 'play';
    view.hold = false;
    view.paused = false;
    renderer.setTheme('lawn');
  } else if (shot === 'triples2-banner') {
    const g = new Game(mulberry32(25), 2);
    g.bricks = 800;
    g.place('laser', 2, 3);
    g.place('ice', 2, 3);
    g.place('tingling', 2, 3);
    g.place('shooter', 1, 1);
    g.insertEnemy('blob', 2, 6.4, { age: 1 });
    g.drainEvents();
    view.game = g;
    view.screen = 'play';
    view.hold = true;
    view.paused = false;
    renderer.setTheme('lawn');
    handleEvents([{ type: 'merge', row: 2, col: 3, paid: 50, into: 'prismlaser' }]);
    for (const fx of view.effects) fx.t = Math.min(0.24, fx.dur * 0.2);
    view.freezeFx = true;
  } else if (shot === '2' || shot === '3' || shot === '4' || shot === '5' || shot === '6' || shot === '7' || shot === '8' || shot === '9' || shot === '10' || shot === '11' || shot === '12' || shot === '13' || shot === '14' || shot === '15') {
    const level = Number(shot) as 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15;
    view.game = makeShowcase(level);
    view.screen = 'play';
    view.hold = true;
    view.paused = false;
    renderer.setTheme(LEVELS[level].theme);
    if (level === 7) {
      handleEvents([
        { type: 'hit', row: 1, x: 3.35, armored: false, missile: false, shell: true, smash: true },
        { type: 'hit', row: 4, x: 3.4, armored: false, missile: false, shell: true, smash: true },
      ]);
      for (const fx of view.effects) fx.t = Math.min(0.2, fx.dur * 0.18);
      view.freezeFx = true;
    }
    if (level === 8) {
      handleEvents([
        { type: 'hit', row: 2, x: 5.2, armored: false, missile: false, shell: false, steam: true },
        { type: 'hit', row: 3, x: 3.45, armored: false, missile: false, shell: true, smash: true },
        { type: 'merge', row: 1, col: 1, paid: 50, into: 'haillobber' },
      ]);
      for (const fx of view.effects) fx.t = Math.min(0.2, fx.dur * 0.18);
      view.freezeFx = true;
    }
    if (level === 9) {
      handleEvents([
        { type: 'poke', row: 2, x: 4.5 },
        { type: 'buzz', row: 0, x: 6.8 },
        { type: 'puff', row: 1, x: 4.55 },
      ]);
      for (const fx of view.effects) fx.t = Math.min(0.2, fx.dur * 0.18);
      view.freezeFx = true;
    }
    if (level === 13) {
      view.toolPage = 2;
      handleEvents([
        { type: 'pop', row: 2, x: 5.1 },
        { type: 'burrow', row: 3, x: 4.55 },
        { type: 'yank', row: 1, x: 4.8 },
      ]);
      for (const fx of view.effects) fx.t = Math.min(0.2, fx.dur * 0.18);
      view.freezeFx = true;
    }
    if (level === 15) {
      view.toolPage = 3;
    }
    if (level === 14) {
      view.toolPage = 1;
      handleEvents([
        { type: 'slugheal', row: 3, x: 5.2 },
        { type: 'spawn', row: 2, x: 6.8 },
      ]);
      for (const fx of view.effects) fx.t = Math.min(0.2, fx.dur * 0.18);
      view.freezeFx = true;
    }
    if (level === 12) {
      view.toolPage = 2;
      handleEvents([{ type: 'tricked', row: 1, col: 2, x: 2.7 }]);
      for (const fx of view.effects) fx.t = Math.min(0.2, fx.dur * 0.18);
      view.freezeFx = true;
    }
    if (level === 11) {
      view.toolPage = 1;
      handleEvents([
        { type: 'hit', row: 2, x: 5.2, armored: false, missile: false, shell: false, zap: true },
        { type: 'hit', row: 1, x: 4.55, armored: false, missile: false, shell: true, melt: true },
      ]);
      for (const fx of view.effects) fx.t = Math.min(0.2, fx.dur * 0.18);
      view.freezeFx = true;
    }
    if (level === 10) {
      view.toolPage = 1;
      handleEvents([
        { type: 'boing', row: 2, x: 3.55 },
        { type: 'kaboom', row: 1, col: 5 },
        { type: 'yoink', row: 3, x: 4.55, amount: 5 },
        { type: 'gather', row: 0, col: 1, amount: 10 },
      ]);
      for (const fx of view.effects) fx.t = Math.min(0.2, fx.dur * 0.18);
      view.freezeFx = true;
    }
  } else if (import.meta.env.DEV && shot === 'merge') {
    const g = new Game(mulberry32(3), 3);
    g.place('shooter', 1, 1);
    g.place('wall', 2, 4);
    g.place('shooter', 2, 4);
    g.place('trap', 3, 6);
    g.insertEnemy('pogo', 2, 7.1, { age: 0.5 });
    g.drainEvents();
    view.game = g;
    view.screen = 'play';
    view.hold = true;
    view.paused = false;
    view.selected = 'shooter';
    renderer.setTheme('quarry');
    handleEvents([{ type: 'merge', row: 2, col: 4, paid: 50, into: 'bastion' }]);
    for (const fx of view.effects) fx.t = Math.min(0.28, fx.dur * 0.22);
    view.freezeFx = true;
  } else if (import.meta.env.DEV && shot === 'missiler') {
    const g = new Game(mulberry32(6), 6);
    g.place('wall', 0, 4);
    g.place('trap', 2, 2);
    g.place('shooter', 2, 2);
    g.place('shooter', 1, 1);
    g.insertEnemy('moth', 2, 5.6, { age: 1.2, hp: 48 });
    g.insertEnemy('moth', 1, 7.4, { age: 0.6 });
    g.insertEnemy('moth', 0, 6.2, { age: 0.9 });
    g.insertEnemy('beetle', 3, 6.8, { age: 1 });
    g.studs.push({ id: 9101, row: 2, x: 4.1, missile: true });
    g.drainEvents();
    view.game = g;
    view.screen = 'play';
    view.hold = true;
    view.paused = false;
    view.selected = 'trap';
    renderer.setTheme('sky');
    handleEvents([
      { type: 'merge', row: 2, col: 2, paid: 50, into: 'missiler' },
      { type: 'hit', row: 2, x: 5.6, armored: false, missile: true, shell: true },
    ]);
    for (const fx of view.effects) fx.t = Math.min(0.22, fx.dur * 0.18);
    view.freezeFx = true;
  } else if (import.meta.env.DEV && shot === 'triples') {
    const g = new Game(mulberry32(12), 2);
    g.bricks = 2000;
    const plant = (a: TowerKind, b: TowerKind, c: TowerKind, row: number, col: number) => {
      g.place(a, row, col);
      g.place(b, row, col);
      g.place(c, row, col);
    };
    plant('wall', 'shooter', 'trap', 0, 1);
    plant('shooter', 'shooter', 'shooter', 1, 1);
    plant('wall', 'wall', 'wall', 2, 1);
    plant('ice', 'tingling', 'corroding', 3, 1);
    plant('lobber', 'blaster', 'ice', 4, 1);
    plant('smacker', 'spring', 'spikebrick', 0, 3);
    plant('wall', 'gatherer', 'shooter', 1, 3);
    plant('trap', 'spikebrick', 'blaster', 2, 3);
    plant('lobber', 'spring', 'tingling', 3, 3);
    plant('smacker', 'corroding', 'blaster', 4, 3);
    plant('gatherer', 'gatherer', 'gatherer', 2, 5);
    plant('ice', 'trap', 'spikebrick', 1, 5);
    g.insertEnemy('blob', 2, 6.4, { age: 1.1 });
    g.insertEnemy('beetle', 1, 7.1, { age: 0.8 });
    g.insertEnemy('roller', 3, 5.8, { age: 0.6 });
    g.startWave();
    g.drainEvents();
    view.game = g;
    view.screen = 'play';
    view.hold = false;
    view.paused = false;
    renderer.setTheme('lawn');
  } else if (import.meta.env.DEV && shot === 'merges') {
    const g = new Game(mulberry32(9), 2);
    g.bricks = 800;
    g.place('wall', 1, 2);
    g.place('trap', 1, 2);
    g.place('shooter', 2, 4);
    g.place('shooter', 2, 4);
    g.place('trap', 3, 3);
    g.place('shooter', 3, 3);
    g.insertEnemy('blob', 1, 3.4, { age: 1.2, slowT: 0.8 });
    g.insertEnemy('roller', 2, 6.2, { age: 0.7 });
    g.insertEnemy('beetle', 3, 5.5, { age: 1.4 });
    g.drainEvents();
    view.game = g;
    view.screen = 'play';
    view.hold = true;
    view.paused = false;
    renderer.setTheme('lawn');
    handleEvents([
      { type: 'merge', row: 1, col: 2, paid: 30, into: 'sticky' },
      { type: 'merge', row: 2, col: 4, paid: 50, into: 'twin' },
      { type: 'merge', row: 3, col: 3, paid: 50, into: 'missiler' },
    ]);
    for (const fx of view.effects) fx.t = Math.min(0.24, fx.dur * 0.2);
    view.freezeFx = true;
  } else if (import.meta.env.DEV && shot === 'unlock') {
    view.records = {
      levels: {
        1: { score: 2140, stars: 2 },
        2: { score: 2480, stars: 2 },
        3: { score: 2710, stars: 2 },
      },
      unlockedLevel: 4,
      critters: ['blob', 'beetle', 'roller', 'pogo', 'crab', 'wisp'],
    };
    view.reveal = 'wisp';
    view.screen = 'title';
    view.duo = false;
  } else if (import.meta.env.DEV && shot === 'winreveal') {
    const g = new Game(mulberry32(4), 3);
    g.phase = 'won';
    g.lives = 2;
    g.bricks = 90;
    g.waveIndex = LEVELS[3].waves.length - 1;
    view.game = g;
    view.screen = 'play';
    view.hold = true;
    view.paused = false;
    view.records = {
      levels: {
        1: { score: 2140, stars: 2 },
        2: { score: 2480, stars: 2 },
        3: { score: 2710, stars: 2 },
      },
      unlockedLevel: 4,
      critters: ['blob', 'beetle', 'roller', 'pogo', 'crab', 'wisp'],
    };
    view.reveal = 'wisp';
    view.outcome = {
      score: 2710,
      stars: 2,
      wave: 6,
      bestScore: 2710,
      bestStars: 2,
      bestWave: 0,
      newScore: true,
      newWave: false,
      revealed: 'wisp',
    };
    renderer.setTheme('quarry');
  } else if (import.meta.env.DEV && shot === 'win') {
    view.game = rushCampaign(1, mulberry32(4));
    view.screen = 'play';
    view.hold = true;
    view.paused = false;
    renderer.setTheme(view.game.theme);
    commitOutcome();
  } else if (import.meta.env.DEV && shot === 'endless') {
    newGame(3, true);
    view.hold = true;
  } else if (shot === 'dp2-chooser') {
    showChooser();
  } else if (shot === 'dp2-battle') {
    showBattleMock();
  } else if (shot === 'dp2-team') {
    showTeamMock();
  } else if (shot === 'dp2-trophy') {
    showTeamMock(true);
  } else if (shot === 'dp3-chooser') {
    showChooser();
  } else if (shot === 'dp3-lego-turn') {
    showTurnMock('legoTurn');
  } else if (shot === 'dp3-bug-turn') {
    showTurnMock('bugTurn');
  } else if (shot === 'dp3-battle') {
    showTurnMock('fight');
  } else if (shot === 'dp3-combos') {
    showComboSheet();
  }
  document.body.classList.add('ready');
  requestAnimationFrame((t) => {
    last = t;
    frame(t);
  });
}

function cssRect(r: { x: number; y: number; w: number; h: number }) {
  return {
    x: renderer.offX + r.x * renderer.scale,
    y: renderer.offY + r.y * renderer.scale,
    w: r.w * renderer.scale,
    h: r.h * renderer.scale,
  };
}

function uiSnapshot() {
  const L = renderer.L;
  const targets: Record<string, { x: number; y: number; w: number; h: number }> = {};
  if (view.mockup === 'chooser') {
    const C = chooserLayout(L);
    targets['team-up'] = cssRect(C.team);
    targets['bug-battle'] = cssRect(C.battle);
    targets['chooser-back'] = cssRect(C.back);
  } else if (view.mockup === 'teamPick') {
    const P = teamPickLayout(L);
    targets['team-easy'] = cssRect(P.easy);
    targets['team-medium'] = cssRect(P.medium);
    targets['team-boss'] = cssRect(P.boss);
    targets['team-pick-back'] = cssRect(P.back);
  } else if (view.mockup === 'trophy' || ((view.game.battle || view.game.team) && (view.game.phase === 'won' || view.game.phase === 'lost'))) {
    const T = teamTrophyLayout(L);
    targets['party-again'] = cssRect(T.again);
    targets['party-home'] = cssRect(T.home);
  } else if ((view.game.battle || view.game.team) && view.paused && view.screen === 'play') {
    for (const b of overlayLayout(L, 'pause', overlayExtra(view.game)).buttons) targets[b.id] = cssRect(b.rect);
  } else if (view.game.battle && view.screen === 'play') {
    targets.pause = cssRect(L.pauseBtn);
    targets.lawn = cssRect(L.lawn);
    if (L.doneBtn && view.game.battleTurn !== 'fight') targets.done = cssRect(L.doneBtn);
    if (view.game.battleTurn === 'lego') {
      targets.page = cssRect(L.pageFlip);
      for (const k of toolsOnPage(view.toolPage)) {
        const rect = toolRect(L, k, view.toolPage);
        if (rect) targets[k] = cssRect(rect);
      }
    }
    if (view.game.battleTurn === 'bug') {
      if (L.bugPageFlip) targets['bug-page'] = cssRect(L.bugPageFlip);
      battleBugsOnPage(view.bugPage).forEach((kind, i) => {
        const rect = L.bugSlots?.[i];
        if (rect) targets[`bug-${kind}`] = cssRect(rect);
      });
    }
  } else if (view.game.team && view.screen === 'play') {
    targets.pause = cssRect(L.pauseBtn);
    targets.lawn = cssRect(L.lawn);
    targets.page = cssRect(L.pageFlip);
    if (L.pageFlipP2) targets['page-p2'] = cssRect(L.pageFlipP2);
    if (L.giftP1) targets['gift-p1'] = cssRect(L.giftP1);
    if (L.giftP2) targets['gift-p2'] = cssRect(L.giftP2);
    const start = L.startTeam ?? L.startBtn;
    if (view.game.phase === 'ready' || view.game.phase === 'intermission') targets['team-start'] = cssRect(start);
    toolsOnPage(view.toolPage).forEach((k, i) => {
      if (L.toolSlots[i]) targets[`p1-${k}`] = cssRect(L.toolSlots[i]);
    });
    toolsOnPage(view.toolPageP2).forEach((k, i) => {
      if (L.toolSlots2[i]) targets[`p2-${k}`] = cssRect(L.toolSlots2[i]);
    });
  } else if (view.screen === 'modes') {
    const M = modeLayout(L);
    targets.single = cssRect(M.single);
    targets.double = cssRect(M.duo);
  } else if (view.screen === 'howto') {
    const H = howtoLayout(L);
    targets['howto-play'] = cssRect(H.play);
    targets['howto-back'] = cssRect(H.back);
  } else if (view.screen === 'title') {
    const title = titleLayout(L);
    targets.endless = cssRect(title.endless);
    targets.lego = cssRect(legoButtonRect(L, 'title'));
    title.levels.forEach((rect, i) => {
      targets[`level${i + 1}`] = cssRect(rect);
    });
  } else if (view.duo && (view.game.phase === 'won' || view.game.phase === 'lost')) {
    const T = duoTrophyLayout(L);
    targets['duo-again'] = cssRect(T.again);
    targets['duo-home'] = cssRect(T.home);
  } else if (view.screen === 'play') {
    for (const k of toolsOnPage(view.toolPage)) {
      const rect = toolRect(L, k, view.toolPage);
      if (rect) targets[k] = cssRect(rect);
    }
    targets.page = cssRect(L.pageFlip);
    targets.lawn = cssRect(L.lawn);
    if (!view.duo) targets.lego = cssRect(legoButtonRect(L, 'play'));
    if (view.duo) {
      duoBugsOnPage(view.bugPage).forEach((kind, i) => {
        const rect = L.bugSlots?.[i];
        if (rect) targets[`bug-${kind}`] = cssRect(rect);
      });
      if (L.bugPageFlip) targets['bug-page'] = cssRect(L.bugPageFlip);
      L.rowBtns?.forEach((rect, i) => {
        targets[`row-${i}`] = cssRect(rect);
      });
      const lawn = L.lawn;
      targets.lawn = cssRect(lawn);
    } else {
      targets.start = cssRect(L.startBtn);
    }
  }
  if (view.almanacOpen) {
    const A = almanacLayout(L, view.almanacTab, view.almanacPage);
    targets['almanac-close'] = cssRect(A.close);
    targets['almanac-tab-legos'] = cssRect(A.tabs.legos);
    targets['almanac-tab-merges'] = cssRect(A.tabs.merges);
    targets['almanac-tab-triples'] = cssRect(A.tabs.triples);
    targets['almanac-tab-bugs'] = cssRect(A.tabs.bugs);
    if (A.paged) {
      targets['almanac-prev'] = cssRect(A.prev);
      targets['almanac-next'] = cssRect(A.next);
    }
    A.tiles.forEach((rect, i) => {
      targets[`almanac-tile-${view.almanacPage * pageSize(L, view.almanacTab) + i}`] = cssRect(rect);
    });
  }
  return {
    screen: view.screen,
    duo: view.duo,
    battle: view.game.battle,
    team: view.game.team,
    turn: view.game.battleTurn,
    bugPoints: view.game.bugPoints,
    p2Bricks: view.game.p2Bricks,
    plan: view.game.plan.length,
    towers: view.game.towersBuilt,
    phase: view.game.phase,
    bricks: view.game.bricks,
    slime: view.game.slime,
    houseHp: view.game.houseHp,
    selected: view.selected,
    selectedBug: view.selectedBug,
    toolPage: view.toolPage,
    almanacOpen: view.almanacOpen,
    almanacTab: view.almanacTab,
    records: view.records,
    wallet: view.wallet,
    targets,
  };
}

Object.assign(window, { __critUi: uiSnapshot });
if (new URLSearchParams(location.search).get('e2e') === '1') {
  Object.assign(window, {
    __critE2E: {
      finish(winner: 1 | 2) {
        if (view.game.battle || view.game.team) {
          view.game.phase = winner === 1 ? 'won' : 'lost';
          if (winner === 2) view.game.lives = 0;
          return;
        }
        if (!view.duo) return;
        if (winner === 1) {
          view.game.houseHp = 0;
          view.game.phase = 'won';
        } else {
          view.game.lives = 0;
          view.game.phase = 'lost';
        }
      },
    },
  });
}
if (import.meta.env.DEV) Object.assign(window, { __brick: { view, renderer, canAffordUpgrade } });

boot();

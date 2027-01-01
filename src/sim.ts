import {
  COLS,
  BUMBLE_ZIP,
  BUMBLE_ZIP_DUR,
  BURR_DAMAGE,
  CRASH_SHELL,
  CRASH_SOFT,
  ENDLESS_START_BRICKS,
  ENEMIES,
  BLAST_AOE,
  BLAST_SHELL,
  BLAST_SOFT,
  BLAST_WALL_AOE,
  BLAST_WALL_SHELL,
  BLAST_WALL_SOFT,
  BOOM_FIST_SHELL,
  BOOM_FIST_SOFT,
  BOOM_SHOT_SHELL,
  BOOM_SHOT_SOFT,
  CRYO_MINE_LAVA,
  FLAK_SPRING_SHELL,
  FLAK_SPRING_SOFT,
  GATHER_EVERY,
  MEGA_GATHER_EVERY,
  MEGA_FORTRESS_DPS,
  TRIPLE_SHOT_COOLDOWN,
  FROST_MORTAR_SOFT,
  FROST_MORTAR_SHELL,
  FROST_MORTAR_LAVA,
  SPIKED_BRUISER_SOFT,
  SPIKED_BRUISER_SHELL,
  SPIKED_BRUISER_SPRING_SOFT,
  SPIKED_BRUISER_SPRING_SHELL,
  MELT_CRUSHER_SOFT,
  MELT_CRUSHER_SHELL,
  MELT_CRUSHER_METAL,
  HAZARD_FLOOR_DPS,
  HAZARD_FLOOR_AOE,
  HAZARD_FLOOR_SOFT,
  HAZARD_FLOOR_SHELL,
  FROZEN_RAZOR_DPS,
  FROZEN_RAZOR_LAVA_DPS,
  ELEMENT_CANNON_COOLDOWN,
  STORM_SKY_COOLDOWN,
  HOPPER_HOP_DIST,
  HOPPER_HOP_DUR,
  MEGA_BLAST_AOE,
  MEGA_BLAST_SHELL,
  MEGA_BLAST_SOFT,
  MORTAR_SHELL,
  MORTAR_SOFT,
  SHRAPNEL_POKE_DUR,
  SPIKE_SPRING_SHELL,
  SPRING_AHEAD,
  SPRING_COOLDOWN,
  SPRING_SHELL,
  SPRING_SOFT,
  STICKY_BOMB_AOE,
  STICKY_BOMB_ARM,
  SUPER_SPRING_COOLDOWN,
  SUPER_SPRING_SHELL,
  SUPER_SPRING_SOFT,
  THIEF_STEAL,
  THIEF_STEAL_EVERY,
  TURBO_GATHER_EVERY,
  FLEA_HOP_DIST,
  FLEA_HOP_DUR,
  FROST_PUNCH_LAVA,
  FROST_PUNCH_SHELL,
  FROST_PUNCH_SOFT,
  FROST_REPEATER_COOLDOWN,
  GLACIER_DPS,
  GLACIER_LAVA_DPS,
  GLUE_LINGER,
  HAIL_LOB_DAMAGE,
  ICE_CHILL,
  ICE_CHILL_DUR,
  ICE_COOLDOWN,
  ICE_DAMAGE,
  ICE_LAVA_DAMAGE,
  ICICLE_DAMAGE,
  ICICLE_LAVA_DAMAGE,
  MEGA_COOLDOWN,
  MEGA_SHELL,
  MEGA_SOFT,
  MEGA_SPIKES_DPS,
  PERMAFROST_DPS,
  PERMAFROST_LAVA_DPS,
  PERMAFROST_SLOW,
  QUILL_DAMAGE,
  RAZOR_GOO_DPS,
  SPIKE_BRICK_DPS,
  SPIKE_DPS,
  SPIKED_FIST_SHELL,
  SPIKED_FIST_SOFT,
  STINK_DUR,
  STINK_TICK,
  THORN_FORT_DPS,
  ZAP_COOLDOWN,
  ZAP_DAMAGE,
  ZAP_WATER_DAMAGE,
  SPARK_REPEATER_COOLDOWN,
  VOLT_CANNON_COOLDOWN,
  VOLT_CANNON_DAMAGE,
  VOLT_CANNON_WATER,
  STORM_LOB_DAMAGE,
  STORM_LOB_WATER,
  THUNDER_FIST_SOFT,
  THUNDER_FIST_SHELL,
  THUNDER_FIST_WATER,
  SHOCK_WALL_DPS,
  SHOCK_WALL_WATER_DPS,
  VOLT_SPIKES_DPS,
  VOLT_SPIKES_WATER_DPS,
  STATIC_GLUE_DPS,
  STATIC_GLUE_WATER_DPS,
  EMP_MINE_SOFT,
  EMP_MINE_SHELL,
  EMP_MINE_WATER,
  ZAP_SPRING_SOFT,
  ZAP_SPRING_SHELL,
  FROST_VOLT_DAMAGE,
  FROST_VOLT_WATER,
  ACID_COOLDOWN,
  ACID_SOFT,
  ACID_SHELL,
  ACID_METAL,
  VENOM_REPEATER_COOLDOWN,
  ACID_BLASTER_COOLDOWN,
  ACID_BLASTER_SOFT,
  ACID_BLASTER_SHELL,
  ACID_BLASTER_METAL,
  BOOMERANG_COOLDOWN,
  BOOMERANG_DAMAGE,
  BOOMERANG_SPEED,
  BUBBLE_HITS,
  MAGNET_COOLDOWN,
  MAGNET_HOLD,
  MAGNET_YANK,
  MEDIC_HEAL,
  MEDIC_HEAL_EVERY,
  MEDIC_HEAL_RANGE,
  MEGA_MAGNET_COOLDOWN,
  MEGA_MAGNET_HOLD,
  MEGA_MAGNET_YANK,
  MIRROR_DEFLECT,
  SNOW_FREEZE_DUR,
  SNOW_BLAST,
  WEB_DUR,
  WEB_TICK,
  SPIDER_SMACK,
  GNAT_SHOW,
  GNAT_FADE,
  GNAT_ZAP,
  SLUG_HEAL,
  SLUG_HEAL_EVERY,
  SLUG_ACID,
  RHINO_CHARGE,
  RHINO_SMASH,
  KING_SUMMON_CAP,
  KING_SUMMON_EVERY,
  KING_CROWN_ARMOR,
  KING_SMACK,
  LASER_COOLDOWN,
  LASER_DAMAGE,
  REPAIR_HEAL,
  REPAIR_HEAL_EVERY,
  BOOMERANG_STORM_COOLDOWN,
  SUPER_MAGNET_COOLDOWN,
  SUPER_MAGNET_YANK,
  SUPER_MAGNET_HOLD,
  PRISM_LASER_DAMAGE,
  PRISM_LASER_WATER,
  MELTDOWN_LASER_DAMAGE,
  MELTDOWN_LASER_SHELL,
  MELTDOWN_LASER_METAL,
  SPIKE_PIT_DPS,
  FIXIT_HEAL,
  FIXIT_HEAL_EVERY,
  SKY_SWEEPER_DAMAGE,
  ICE_KNIGHT_SOFT,
  ICE_KNIGHT_SHELL,
  ICE_KNIGHT_LAVA,
  SURPRISE_PARTY_SOFT,
  SURPRISE_PARTY_SHELL,
  THUNDER_TRICK_SOFT,
  THUNDER_TRICK_SHELL,
  THUNDER_TRICK_WATER,
  THUNDER_TRICK_AOE,
  TERMITE_DPS,
  SMOKE_DUR,
  SMOKE_EVERY,
  BOMB_BEETLE_BLAST,
  BOMB_BEETLE_SPLASH,
  DRAGONFLY_ZIG,
  SNAIL_HIDE,
  SNAIL_HIDE_ARMOR,
  SNAIL_SMACK,
  GLOW_RANGE,
  GLOW_SPEED,
  ROCKET_RAGE_CAP,
  ROCKET_RAGE_STEP,
  TWIN_BOOMERANG_COOLDOWN,
  ACID_MORTAR_SOFT,
  ACID_MORTAR_SHELL,
  ACID_MORTAR_METAL,
  MELT_KNUCKLE_SOFT,
  MELT_KNUCKLE_SHELL,
  MELT_KNUCKLE_METAL,
  ACID_WALL_DPS,
  ACID_WALL_SHELL_DPS,
  ACID_WALL_METAL_DPS,
  ACID_SPIKES_DPS,
  ACID_SPIKES_SHELL_DPS,
  ACID_SPIKES_METAL_DPS,
  ACID_PUDDLE_DPS,
  ACID_PUDDLE_SHELL_DPS,
  ACID_PUDDLE_METAL_DPS,
  MELT_BOMB_SOFT,
  MELT_BOMB_SHELL,
  MELT_BOMB_METAL,
  ACID_SPRING_SOFT,
  ACID_SPRING_SHELL,
  SLUSH_ACID_DAMAGE,
  SLUSH_ACID_SHELL,
  SLUSH_ACID_METAL,
  TRICK_SOFT,
  TRICK_SHELL,
  DOUBLE_TRICK_SOFT,
  DOUBLE_TRICK_SHELL,
  TRICK_RANGE,
  TRICK_REVEAL,
  TRICK_COOLDOWN,
  DOUBLE_TRICK_COOLDOWN,
  carryBonus,
  GLUE_SLOW,
  HOP_DIST,
  HOP_DUR,
  INTERMISSION,
  LEVELS,
  LOB_DAMAGE,
  LOB_SPEED,
  LOBBER_COOLDOWN,
  MISSILE_COOLDOWN,
  MISSILE_SHELL,
  MISSILE_SOFT,
  MISSILE_SPEED,
  POGO_HOP_DIST,
  POGO_HOP_DUR,
  REVIVE_HP,
  REVIVE_PAUSE,
  REVIVE_SPEED,
  ROWS,
  SHOOTER_COOLDOWN,
  SMACK_AHEAD,
  SMACK_SHELL,
  SMACK_SOFT,
  SMACKER_COOLDOWN,
  START_LIVES,
  STUD_DAMAGE,
  STUD_SPEED,
  TOWERS,
  isBlasterKind,
  isBoomerangKind,
  isElectricKind,
  isFloorKind,
  isFlyerSnag,
  isGatherKind,
  isLaserKind,
  isMagnetKind,
  isMineKind,
  isRepairKind,
  isSpikeFloor,
  isSpringKind,
  isToolKind,
  isTrapKind,
  isTrickKind,
  TRICKLE_AMOUNT,
  TRICKLE_EVERY,
  WAVE_BONUS,
  endlessWave,
  mergeInto,
  mergeParents,
  type EnemyKind,
  type LevelId,
  type AnyMergeKind,
  type Theme,
  type ToolKind,
  type TowerKind,
} from './config';
import {
  defaultLevels,
  gatherAmount,
  jackpotAmount,
  scaledHp,
  statMul,
  trapChipDps,
  trapSlow,
  type LegoLevels,
} from './wallet';
import {
  BARBED_SLOW,
  BARBED_SLOW_DUR,
  BOSS_KILL_BONUS,
  BRICK_FACTORY_BONUS,
  ICE_PERK_MUL,
  LOB_PERK_MUL,
  MAX_HEARTS,
  RISKY_BRICKS,
  RISKY_SPEED,
  SAP_ZAP_DUR,
  SELL_RATE,
  SELL_RATE_RECYCLER,
  drawPerks,
  endlessDpsMul,
  endlessHpMul,
  endlessKillReward,
  endlessSpeedMul,
  isBossKind,
  perkWaveDue,
  sellRefund,
  type PerkId,
} from './endless';
import {
  DUO_BRICK_AMOUNT,
  DUO_BRICK_EVERY,
  DUO_HOUSE_BOOM,
  DUO_HOUSE_HP,
  DUO_HOUSE_LOB,
  DUO_HOUSE_MISSILE,
  DUO_HOUSE_PUNCH,
  DUO_HOUSE_STUD,
  DUO_ROW_GAP,
  DUO_SEND_GAP,
  DUO_SLIME_MAX,
  DUO_SLIME_RATE,
  DUO_SPEED_MUL,
  DUO_START_BRICKS,
  DUO_START_SLIME,
  duoBugCost,
  isDuoBug,
} from './duo';
import { BATTLE_BUDGET, BATTLE_HP_MUL, BATTLE_SPEED_MUL, COMBO_HP_MUL, LEGO_COLS, bossCost, comboById, comboFor, isBattleBoss } from './combos';
import { TEAM_GIFT, TEAM_START_P1, TEAM_START_P2, TEAM_WAVES, type TeamLevel } from './team';

function gatherEvery(kind: TowerKind) {
  if (kind === 'megagatherer') return MEGA_GATHER_EVERY;
  if (kind === 'turbogatherer') return TURBO_GATHER_EVERY;
  return GATHER_EVERY;
}

export interface Tower {
  id: number;
  kind: TowerKind;
  row: number;
  col: number;
  hp: number;
  maxHp: number;
  cooldown: number;
  recoil: number;
  hitT: number;
  placedT: number;
  /** Second timer for towers that both shoot and punch. */
  punchCd: number;
  /** Seconds left on a Stink Bug puff. Floor traps ignore this. */
  stinkT: number;
  /** Seconds left on a Sap Beetle zap. Floor traps ignore this. */
  zapT: number;
  /** Seconds until the next Brick-Gatherer payout. */
  gatherT: number;
  /** Seconds a mine has been armed after a walker stepped on it. */
  mineT: number;
  /** Brick Trick disguise. Ordinary bugs walk past while this is true. */
  disguised: boolean;
  /** Seconds left before a revealed Brick Trick can hide again. */
  trickCd: number;
  /** Seconds left in the revealed pose after a surprise hit. */
  revealT: number;
  /** Seconds until the next boomerang throw. */
  boomCd: number;
  /** Seconds until the next magnet yank. */
  magnetT: number;
  /** Seconds left frozen by a Snow Beetle. The Lego stops working. */
  freezeT: number;
  /** Seconds left wrapped by a Web Spider. The Lego attacks more slowly. */
  webT: number;
  /** Seconds until the next Laser Brick beam. */
  laserCd: number;
  /** Seconds left on the visible laser beam. */
  beamT: number;
  /** Seconds until the next Repair Brick pulse. */
  repairT: number;
  /** Seconds left on the visible repair sparkle. */
  repairFlash: number;
}

export interface Enemy {
  id: number;
  kind: EnemyKind;
  row: number;
  /** Center position in column units; the lawn spans 0..COLS. */
  x: number;
  hp: number;
  maxHp: number;
  slowT: number;
  /** Seconds left on a light ice chill. */
  chillT: number;
  eating: boolean;
  hitT: number;
  age: number;
  /** True after a Soft Blob has used its one revival. */
  revived: boolean;
  /** Seconds left in the "popping back up" pause. */
  reviveT: number;
  /** Speed multiplier. Revived blobs scurry. */
  rage: number;
  /** Seconds left in a hop arc. 0 when on the ground. */
  hopT: number;
  hopMax: number;
  /** Lane column that already showed the beetle's glue shrug. */
  shrugCol: number;
  /** True after the first STAB! from the Spike Wall currently holding this critter. */
  poked: boolean;
  /** True after the first frost tick from the Glacier or Permafrost currently holding this critter. */
  frosted: boolean;
  /** True after Bumble Buzz used its first-hit zip. */
  buzzed: boolean;
  /** Seconds left in the Bumble zip. */
  buzzT: number;
  /** True after the first floor-spike poke on the current plate. */
  spiked: boolean;
  /** Magma Queen spawn flags. */
  spawned60: boolean;
  spawned30: boolean;
  /** Seconds left in a Sky Hornet dive burst. */
  swoopT: number;
  /** Seconds until the next Sky Hornet swoop. */
  swoopCd: number;
  /** True after a Sap Beetle zapped the tower it is chewing. */
  zapped: boolean;
  /** Seconds until a Brick Thief can steal again. */
  stealT: number;
  /** Hits left on a Bubble Bug shield. */
  bubbleHits: number;
  /** True after a Tunnel Worm has used its one burrow. */
  burrowed: boolean;
  /** Tower id the worm is currently diving under. -1 when surfaced. */
  burrowId: number;
  /** Seconds until a Medic Moth heals again. */
  healT: number;
  /** Seconds left held by a Magnet Brick. */
  holdT: number;
  /** True after a Snow Beetle froze the Lego it is chewing. */
  froze: boolean;
  /** Tower id this Snow Beetle froze. -1 when none. */
  freezeId: number;
  /** True after a Web Spider wrapped the Lego it is chewing. */
  webbed: boolean;
  /** Tower id this Web Spider wrapped. -1 when none. */
  webId: number;
  /** Seconds left in the current Ghost Gnat fade or show window. */
  fadeT: number;
  /** True while a Ghost Gnat is faded and ordinary shots miss. */
  faded: boolean;
  /** Seconds until a Glue Slug can heal again. */
  slugHealT: number;
  /** True while a Glue Slug just healed on a Sticky Trap. */
  healing: boolean;
  /** True while a Ram Rhino still has its one charge. */
  charging: boolean;
  /** True after a Ram Rhino used or wasted its charge. */
  charged: boolean;
  /** True after a Smacker cracked the Bug King crown. */
  crownCracked: boolean;
  /** Seconds until Bug King calls in another small bug. */
  summonT: number;
  /** How many small bugs this Bug King has already called. */
  summons: number;
  /** Balloon Bug pulled down by a Magnet Brick. */
  grounded: boolean;
  /** Seconds until the next Smoke Bug puff. */
  smokeT: number;
  /** True after a Bomb Beetle has exploded. */
  boomed: boolean;
  /** Seconds until the next Dizzy Dragonfly row hop. */
  zigT: number;
  zigDir: number;
  /** Seconds left hiding in a Shell Snail shell. */
  hideT: number;
  /** Bug Battle combo id. Null for a normal bug. */
  combo: string | null;
}

export interface BattlePlan {
  row: number;
  col: number;
  kind: EnemyKind;
  combo: string | null;
  paid: number;
}

export interface Stud {
  id: number;
  row: number;
  x: number;
  missile?: boolean;
  /** Lobbed stud. Flies a high arc and can hit Flying Ants. */
  lob?: boolean;
  lobT?: number;
  lobDur?: number;
  lobFrom?: number;
  lobTo?: number;
  lobTarget?: number;
  ice?: boolean;
  glue?: boolean;
  crash?: boolean;
  quill?: boolean;
  burr?: boolean;
  icicle?: boolean;
  boom?: boolean;
  mortar?: boolean;
  frostmortar?: boolean;
  zap?: boolean;
  acid?: boolean;
  volt?: boolean;
  acidblast?: boolean;
  frostvolt?: boolean;
  slushacid?: boolean;
  storm?: boolean;
  acidmortar?: boolean;
  spark?: boolean;
  venom?: boolean;
  dual?: boolean;
  /** Tower that fired this shot, so upgrade damage can scale on hit. */
  src?: TowerKind;
  /** Boomerang that hits every bug in the lane out and back. */
  boomerang?: boolean;
  boomDir?: 1 | -1;
  boomHome?: number;
  boomMax?: number;
  boomOut?: number[];
  boomBack?: number[];
  iceBoom?: boolean;
  zapBoom?: boolean;
  acidBoom?: boolean;
  skyBoom?: boolean;
}

export type GameEvent =
  | {
      type: 'hit';
      row: number;
      x: number;
      armored: boolean;
      missile: boolean;
      shell: boolean;
      smash?: boolean;
      steam?: boolean;
      zap?: boolean;
      melt?: boolean;
    }
  | { type: 'kill'; row: number; x: number; reward: number; kind: EnemyKind }
  | { type: 'leak'; row: number }
  | { type: 'place'; row: number; col: number; kind: TowerKind }
  | { type: 'merge'; row: number; col: number; paid: number; into: AnyMergeKind }
  | { type: 'crunch'; row: number; col: number }
  | { type: 'waveStart'; wave: number }
  | { type: 'waveClear'; wave: number; bonus: number }
  | { type: 'bricks'; amount: number }
  | { type: 'revive'; row: number; x: number }
  | { type: 'hop'; row: number; x: number; kind: EnemyKind }
  | { type: 'shrug'; row: number; x: number }
  | { type: 'stab'; row: number; x: number }
  | { type: 'poke'; row: number; x: number }
  | { type: 'buzz'; row: number; x: number }
  | { type: 'puff'; row: number; x: number }
  | { type: 'crush'; row: number; col: number }
  | { type: 'swoop'; row: number; x: number }
  | { type: 'spawn'; row: number; x: number }
  | { type: 'zap'; row: number; col: number }
  | { type: 'scorch'; row: number; col: number }
  | { type: 'bossDown'; reward: number }
  | { type: 'sell'; row: number; col: number; refund: number }
  | { type: 'perk'; id: PerkId }
  | { type: 'gather'; row: number; col: number; amount: number }
  | { type: 'kaboom'; row: number; col: number }
  | { type: 'boing'; row: number; x: number }
  | { type: 'yoink'; row: number; x: number; amount: number }
  | { type: 'split'; row: number; x: number }
  | { type: 'tricked'; row: number; col: number; x: number }
  | { type: 'pop'; row: number; x: number }
  | { type: 'burrow'; row: number; x: number }
  | { type: 'heal'; row: number; x: number }
  | { type: 'yank'; row: number; x: number }
  | { type: 'deflect'; row: number; x: number }
  | { type: 'freeze'; row: number; col: number }
  | { type: 'web'; row: number; col: number }
  | { type: 'fade'; row: number; x: number }
  | { type: 'slugheal'; row: number; x: number }
  | { type: 'charge'; row: number; x: number }
  | { type: 'smash'; row: number; col: number }
  | { type: 'crown'; row: number; x: number }
  | { type: 'houseHit'; row: number; damage: number; hp: number }
  | { type: 'sent'; row: number; kind: EnemyKind }
  | { type: 'beam'; row: number; col: number }
  | { type: 'repair'; row: number; col: number }
  | { type: 'smoke'; row: number; x: number }
  | { type: 'drop'; row: number; x: number }
  | { type: 'boomblast'; row: number; x: number }
  | { type: 'zigzag'; row: number; x: number }
  | { type: 'hide'; row: number; x: number }
  | { type: 'glow'; row: number; x: number };

export type Phase = 'ready' | 'wave' | 'intermission' | 'won' | 'lost';
export type PlaceCheck = 'ok' | 'occupied' | 'bricks' | 'blocked' | 'scorched' | 'triple' | 'side';

interface Spawn {
  t: number;
  kind: EnemyKind;
  row: number;
}

// Wave 1 teaches the game: critters stick to the middle lanes so a starter stash covers them.
const FIRST_WAVE_ROWS = [2, 1, 3, 2, 1, 3];

const LIGHT: EnemyKind[] = [
  'blob',
  'roller',
  'pogo',
  'wisp',
  'skitter',
  'moth',
  'flyingAnt',
  'bumble',
  'flea',
  'sapBeetle',
  'ironHornet',
  'thief',
  'hopper',
  'splitMite',
  'miniMite',
  'medicMoth',
  'rocketRoach',
  'ghostGnat',
  'balloonBug',
  'dizzyDragonfly',
  'glowWorm',
];
const HEAVY: EnemyKind[] = ['beetle', 'crab', 'leech', 'stink', 'shellTank', 'lakeLice', 'metalAnt', 'xray', 'bubbleBug', 'tunnelWorm', 'mirrorBeetle', 'snowBeetle', 'webSpider', 'glueSlug', 'ramRhino', 'termite', 'smokeBug', 'bombBeetle', 'shellSnail'];
const BOSSES: EnemyKind[] = ['kingCrab', 'skyHornet', 'magmaQueen', 'bugKing'];

export class Game {
  bricks: number;
  lives = START_LIVES;
  waveIndex = 0;
  phase: Phase = 'ready';
  grid: (Tower | null)[][];
  enemies: Enemy[] = [];
  studs: Stud[] = [];
  events: GameEvent[] = [];
  intermissionT = 0;
  time = 0;
  readonly levelId: LevelId;
  /**
   * Infinite quarry waves. Uses Level 3 powers, map, and critter mods.
   * The roster is the full critter list (see `endlessWave`), not the title unlocks.
   */
  readonly endless: boolean;
  /** Shared-screen Double Player. Legos vs bugs. Does not touch campaign saves. */
  readonly duo: boolean;
  /** Curtain Bug Battle. Does not touch campaign saves. */
  battle = false;
  /** Team Up. Two brick piles, shared hearts. Does not touch campaign saves. */
  team = false;
  battleTurn: 'lego' | 'bug' | 'fight' = 'lego';
  plan: BattlePlan[] = [];
  bugPoints = 0;
  p2Bricks = 0;
  teamLevel: TeamLevel = 'EASY';
  slime = 0;
  houseHp = 0;
  houseMax = DUO_HOUSE_HP;
  private sendGap = 0;
  private rowGap: number[] = [0, 0, 0, 0, 0];
  private duoBrickT = 0;
  /** Pieces snapped onto empty squares. A merge does not increment this. */
  towersBuilt = 0;
  /**
   * Merges (Bastion, Missiler, Sticky Barricade, Twin Shot, Spike Wall, and the Level 8 recipes).
   * The dropped piece is counted here, not in `towersBuilt`.
   * Scoring still reads this field — every merge pays the old Bastion thrift penalty.
   */
  bastionsBuilt = 0;
  /** Campaign carry added on top of this level's stash. Endless is always 0. */
  readonly carried: number;
  /** Endless scorched tiles for the current wave. Campaign stays all false. */
  scorched: boolean[][];
  sellMode = false;
  awaitingPerk = false;
  perkChoices: PerkId[] = [];
  iceMul = 1;
  lobMul = 1;
  sellRate = SELL_RATE;
  trickleBonus = 0;
  barbed = false;
  recycler = false;
  nextWaveSpeed = 1;
  perkIceStacks = 0;
  perkLobStacks = 0;
  perkFactoryStacks = 0;
  /** Persistent Lego upgrade levels. LVL 1 keeps every stat identical to the un-upgraded lawn. */
  upgrades: LegoLevels = defaultLevels();
  private spawns: Spawn[] = [];
  private waveTime = 0;
  private trickleT = 0;
  private nextId = 1;
  private rng: () => number;
  private crushToast = 0;
  /** Damage multiplier for the tower currently dealing a hit. */
  private hitMul = 1;
  /** Seconds of Smoke Bug smoke left in each row. Ordinary shots miss while this is up. */
  smokeRow: number[] = [0, 0, 0, 0, 0];

  constructor(
    rng: () => number = Math.random,
    levelId: LevelId = 1,
    endless = false,
    carryIn = 0,
    upgrades?: LegoLevels,
    duo = false,
  ) {
    this.rng = rng;
    this.duo = duo;
    this.endless = duo ? false : endless;
    this.levelId = duo ? 2 : endless ? 3 : levelId;
    this.carried = duo || endless ? 0 : carryBonus(carryIn);
    this.bricks = duo ? DUO_START_BRICKS : (endless ? ENDLESS_START_BRICKS : LEVELS[this.levelId].startBricks) + this.carried;
    this.grid = Array.from({ length: ROWS }, () => Array<Tower | null>(COLS).fill(null));
    this.scorched = Array.from({ length: ROWS }, () => Array<boolean>(COLS).fill(false));
    if (upgrades) this.upgrades = { ...defaultLevels(), ...upgrades };
    if (duo) {
      this.lives = 1;
      this.slime = DUO_START_SLIME;
      this.houseHp = DUO_HOUSE_HP;
      this.houseMax = DUO_HOUSE_HP;
      this.phase = 'wave';
    }
  }

  /** Apply Almanac upgrades to towers already on the lawn. */
  setUpgrades(upgrades: LegoLevels) {
    this.upgrades = { ...defaultLevels(), ...upgrades };
    for (const t of this.towers()) this.refreshTowerHp(t);
  }

  private towerHp(kind: TowerKind) {
    return scaledHp(kind, this.upgrades);
  }

  private dmgMul(kind: TowerKind) {
    return statMul(kind, this.upgrades);
  }

  private refreshTowerHp(t: Tower) {
    const nextMax = this.towerHp(t.kind);
    if (!Number.isFinite(nextMax)) {
      t.hp = nextMax;
      t.maxHp = nextMax;
      return;
    }
    const ratio = Number.isFinite(t.maxHp) && t.maxHp > 0 ? t.hp / t.maxHp : 1;
    t.maxHp = nextMax;
    t.hp = Math.min(nextMax, Math.max(1, Math.round(ratio * nextMax)));
  }

  private withMul(kind: TowerKind | undefined, fn: () => void) {
    const prev = this.hitMul;
    this.hitMul = kind ? this.dmgMul(kind) : 1;
    try {
      fn();
    } finally {
      this.hitMul = prev;
    }
  }

  get level() {
    return LEVELS[this.levelId];
  }

  get theme(): Theme {
    return this.level.theme;
  }

  get toolOrder(): ToolKind[] {
    return this.level.tools;
  }

  get totalWaves() {
    return this.endless ? Number.POSITIVE_INFINITY : this.level.waves.length;
  }

  get remaining() {
    return this.spawns.length + this.enemies.length;
  }

  towers(): Tower[] {
    const out: Tower[] = [];
    for (const row of this.grid) for (const t of row) if (t) out.push(t);
    return out;
  }

  canPlace(kind: TowerKind, row: number, col: number): PlaceCheck {
    if (this.phase === 'won' || this.phase === 'lost') return 'blocked';
    if (!isToolKind(kind)) return 'blocked';
    if (!this.toolOrder.includes(kind)) return 'blocked';
    if (row < 0 || row >= ROWS || col < 0 || col >= COLS) return 'blocked';
    if (this.battle && (this.battleTurn !== 'lego' || col >= LEGO_COLS)) return 'side';
    const existing = this.grid[row][col];
    if (!existing && this.scorched[row][col]) return 'scorched';
    if (existing && !mergeInto(kind, existing.kind, this.team || this.level.extraMerges)) return 'occupied';
    if (this.battle && existing && mergeParents(existing.kind)) return 'triple';
    if (this.bricks < TOWERS[kind].cost) return 'bricks';
    return 'ok';
  }

  place(kind: TowerKind, row: number, col: number): PlaceCheck {
    const check = this.canPlace(kind, row, col);
    if (check !== 'ok') return check;
    const existing = this.grid[row][col];
    const cost = TOWERS[kind].cost;
    this.bricks -= cost;
    const into = existing ? mergeInto(kind, existing.kind, this.level.extraMerges) : null;
    if (existing && into) {
      existing.kind = into;
      existing.hp = this.towerHp(into);
      existing.maxHp = existing.hp;
      existing.cooldown = 0.25;
      existing.punchCd = 0.2;
      existing.stinkT = 0;
      existing.zapT = 0;
      existing.freezeT = 0;
      existing.webT = 0;
      existing.recoil = 0;
      existing.hitT = 0;
      existing.placedT = 0;
      existing.gatherT = gatherEvery(into);
      existing.mineT = 0;
      existing.disguised = isTrickKind(into);
      existing.trickCd = 0;
      existing.revealT = 0;
      existing.boomCd = 0.2;
      existing.magnetT = 0.3;
      existing.laserCd = 0.25;
      existing.beamT = 0;
      existing.repairT = 0.2;
      existing.repairFlash = 0;
      this.bastionsBuilt++;
      this.events.push({ type: 'merge', row, col, paid: cost, into });
      return 'ok';
    }
    const hp = this.towerHp(kind);
    this.grid[row][col] = {
      id: this.nextId++,
      kind,
      row,
      col,
      hp,
      maxHp: hp,
      cooldown: 0.3,
      punchCd: 0.25,
      stinkT: 0,
      zapT: 0,
      freezeT: 0,
      webT: 0,
      recoil: 0,
      hitT: 0,
      placedT: 0,
      gatherT: gatherEvery(kind),
      mineT: 0,
      disguised: isTrickKind(kind),
      trickCd: 0,
      revealT: 0,
      boomCd: 0.25,
      magnetT: 0.35,
      laserCd: 0.3,
      beamT: 0,
      repairT: 0.25,
      repairFlash: 0,
    };
    this.towersBuilt++;
    this.events.push({ type: 'place', row, col, kind });
    return 'ok';
  }

  startWave() {
    if (this.duo || this.battle) return;
    if (this.team) {
      this.startTeamWave();
      return;
    }
    if (this.awaitingPerk) return;
    if (this.phase !== 'ready' && this.phase !== 'intermission') return;
    this.phase = 'wave';
    this.waveTime = 0;
    this.trickleT = 0;
    this.sellMode = false;
    this.applyScorch();
    this.spawns = this.buildWave(this.waveIndex);
    this.events.push({ type: 'waveStart', wave: this.waveIndex });
  }

  toggleSell() {
    if (!this.endless) return;
    if (this.phase === 'won' || this.phase === 'lost') return;
    this.sellMode = !this.sellMode;
  }

  sell(row: number, col: number): boolean {
    if (!this.endless || !this.sellMode) return false;
    if (row < 0 || row >= ROWS || col < 0 || col >= COLS) return false;
    const tw = this.grid[row][col];
    if (!tw) return false;
    const refund = sellRefund(TOWERS[tw.kind].cost, this.sellRate);
    this.grid[row][col] = null;
    this.bricks += refund;
    this.sellMode = false;
    this.clearTowerEffects(tw.id);
    this.events.push({ type: 'sell', row, col, refund });
    return true;
  }

  private clearTowerEffects(id: number) {
    for (const e of this.enemies) {
      if (e.freezeId === id) {
        e.freezeId = -1;
        e.froze = false;
      }
      if (e.webId === id) {
        e.webId = -1;
        e.webbed = false;
      }
      if (e.burrowId === id) e.burrowId = -1;
    }
  }

  pickPerk(index: number): boolean {
    if (!this.awaitingPerk) return false;
    const id = this.perkChoices[index];
    if (!id) return false;
    this.applyPerk(id);
    this.awaitingPerk = false;
    this.perkChoices = [];
    this.events.push({ type: 'perk', id });
    return true;
  }

  livingBoss(): Enemy | null {
    return this.enemies.find((e) => isBossKind(e.kind) && e.hp > 0) ?? null;
  }

  private applyPerk(id: PerkId) {
    if (id === 'deepFreeze') {
      this.perkIceStacks++;
      this.iceMul = ICE_PERK_MUL ** this.perkIceStacks;
    } else if (id === 'heavyLob') {
      this.perkLobStacks++;
      this.lobMul = LOB_PERK_MUL ** this.perkLobStacks;
    } else if (id === 'barbedSpikes') {
      this.barbed = true;
    } else if (id === 'fortRepair') {
      for (const t of this.towers()) t.hp = t.maxHp;
    } else if (id === 'extraHeart') {
      this.lives = Math.min(MAX_HEARTS, this.lives + 1);
    } else if (id === 'masterRecycler') {
      this.recycler = true;
      this.sellRate = SELL_RATE_RECYCLER;
    } else if (id === 'brickFactory') {
      this.perkFactoryStacks++;
      this.trickleBonus = BRICK_FACTORY_BONUS * this.perkFactoryStacks;
    } else if (id === 'riskyDeal') {
      this.bricks += RISKY_BRICKS;
      this.nextWaveSpeed = RISKY_SPEED;
    }
  }

  private applyScorch() {
    this.scorched = Array.from({ length: ROWS }, () => Array<boolean>(COLS).fill(false));
    if (!this.endless || this.waveIndex < 5) return;
    const empty: Array<{ row: number; col: number }> = [];
    const occupied: Array<{ row: number; col: number }> = [];
    for (let row = 0; row < ROWS; row++) {
      for (let col = 2; col <= 7; col++) {
        if (this.grid[row][col]) occupied.push({ row, col });
        else empty.push({ row, col });
      }
    }
    const want = empty.length >= 2 ? 1 + Math.floor(this.rng() * 2) : empty.length === 1 ? 1 : 1;
    const pool = empty.length ? empty : occupied;
    const picks = Math.min(want, pool.length);
    for (let i = 0; i < picks; i++) {
      const j = i + Math.floor(this.rng() * (pool.length - i));
      [pool[i], pool[j]] = [pool[j], pool[i]];
      const tile = pool[i];
      this.scorched[tile.row][tile.col] = true;
      this.events.push({ type: 'scorch', row: tile.row, col: tile.col });
    }
  }

  private countOf(def: { [K in EnemyKind]?: number }, kind: EnemyKind) {
    return def[kind] ?? 0;
  }

  private buildWave(index: number): Spawn[] {
    const def = this.endless ? endlessWave(index) : this.level.waves[index];
    const light: EnemyKind[] = [];
    for (const kind of LIGHT) {
      for (let i = 0; i < this.countOf(def, kind); i++) light.push(kind);
    }
    shuffle(light, this.rng);
    // Heavy critters arrive in the back half so each wave ramps up.
    const kinds = [...light];
    for (const kind of HEAVY) {
      for (let i = 0; i < this.countOf(def, kind); i++) {
        const lo = Math.floor(kinds.length * 0.4);
        const pos = lo + Math.floor(this.rng() * (kinds.length - lo + 1));
        kinds.splice(pos, 0, kind);
      }
    }
    const bosses: EnemyKind[] = [];
    for (const kind of BOSSES) {
      for (let i = 0; i < this.countOf(def, kind); i++) bosses.push(kind);
    }
    const out: Spawn[] = [];
    let t = 2;
    if (bosses.length) {
      out.push({ t: 1.15, kind: bosses[0], row: 2 });
    }
    let lastRow = -1;
    let repeat = 0;
    const streakCap = this.level.rowStreak - 1;
    const finalPushFrom =
      this.endless || index === this.level.waves.length - 1 ? Math.floor(kinds.length * 0.7) : Infinity;
    const hot = this.endless
      ? index >= 3
      : this.level.hotWaves > 0 && index >= this.level.waves.length - this.level.hotWaves;
    const opening = this.level.openingRows ?? FIRST_WAVE_ROWS;
    kinds.forEach((kind, i) => {
      let row: number;
      if (index === 0) {
        row = opening[i % opening.length];
      } else if (hot && this.rng() < 0.62) {
        row = 1 + Math.floor(this.rng() * 3);
      } else {
        do {
          row = Math.floor(this.rng() * ROWS);
        } while (row === lastRow && repeat >= streakCap);
      }
      repeat = row === lastRow ? repeat + 1 : 0;
      lastRow = row;
      out.push({ t, kind, row });
      const gap = i >= finalPushFrom ? def.gap * 0.5 : def.gap;
      t += gap * (0.75 + this.rng() * 0.5);
    });
    return out;
  }

  update(dt: number) {
    this.time += dt;
    if (this.phase === 'won' || this.phase === 'lost') return;

    for (const t of this.towers()) {
      t.hitT = Math.max(0, t.hitT - dt);
      t.recoil = Math.max(0, t.recoil - dt * 5);
      t.placedT += dt;
      t.beamT = Math.max(0, t.beamT - dt);
      t.repairFlash = Math.max(0, t.repairFlash - dt);
    }
    for (let r = 0; r < this.smokeRow.length; r++) this.smokeRow[r] = Math.max(0, this.smokeRow[r] - dt);

    if (this.duo) {
      this.slime = Math.min(DUO_SLIME_MAX, this.slime + DUO_SLIME_RATE * dt);
      this.sendGap = Math.max(0, this.sendGap - dt);
      for (let i = 0; i < this.rowGap.length; i++) this.rowGap[i] = Math.max(0, this.rowGap[i] - dt);
      this.duoBrickT += dt;
      while (this.duoBrickT >= DUO_BRICK_EVERY) {
        this.duoBrickT -= DUO_BRICK_EVERY;
        this.bricks += DUO_BRICK_AMOUNT;
        this.events.push({ type: 'bricks', amount: DUO_BRICK_AMOUNT });
      }
      this.updateTowers(dt);
      this.updateStuds(dt);
      this.updateEnemies(dt);
      this.resetIdleMines();
      return;
    }

    if (this.phase === 'intermission' && !this.awaitingPerk) {
      this.intermissionT -= dt;
      if (this.intermissionT <= 0) this.startWave();
    }

    if (this.phase === 'wave') {
      this.waveTime += dt;
      if (!this.battle && !this.team) {
        this.trickleT += dt;
        while (this.trickleT >= TRICKLE_EVERY) {
          this.trickleT -= TRICKLE_EVERY;
          const drip = TRICKLE_AMOUNT + this.trickleBonus;
          this.bricks += drip;
          this.events.push({ type: 'bricks', amount: drip });
        }
      }
      while (this.spawns.length && this.spawns[0].t <= this.waveTime) {
        const s = this.spawns.shift()!;
        this.spawn(s.kind, s.row, COLS + 0.45);
      }
    }

    this.updateTowers(dt);
    this.updateStuds(dt);
    this.updateEnemies(dt);
    this.resetIdleMines();

    if (this.battle && this.phase === 'wave' && this.enemies.length === 0 && this.lives > 0) {
      this.phase = 'won';
      return;
    }

    if (this.phase === 'wave' && this.spawns.length === 0 && this.enemies.length === 0) {
      const lastCampaign = !this.endless && !this.team && this.waveIndex >= this.level.waves.length - 1;
      const lastTeam = this.team && this.waveIndex >= TEAM_WAVES[this.teamLevel].length - 1;
      const bonus = lastCampaign || this.team ? 0 : this.endless ? WAVE_BONUS + Math.min(80, this.waveIndex * 6) : WAVE_BONUS;
      if (!lastCampaign && !this.team) this.bricks += bonus;
      this.events.push({ type: 'waveClear', wave: this.waveIndex, bonus });
      if (lastCampaign || lastTeam) {
        this.phase = 'won';
      } else {
        const cleared = this.waveIndex;
        this.waveIndex++;
        this.phase = 'intermission';
        this.intermissionT = INTERMISSION;
        this.scorched = Array.from({ length: ROWS }, () => Array<boolean>(COLS).fill(false));
        this.nextWaveSpeed = 1;
        if (this.endless && perkWaveDue(cleared)) {
          this.awaitingPerk = true;
          this.perkChoices = drawPerks(this.rng, { lives: this.lives, recycler: this.recycler });
        }
      }
    }
  }

  /** Used by the screenshot tableau to drop a critter in mid-animation. */
  insertEnemy(kind: EnemyKind, row: number, x: number, extra: Partial<Enemy> = {}): Enemy {
    return this.spawn(kind, row, x, extra);
  }

  private statsFor(kind: EnemyKind) {
    const base = ENEMIES[kind];
    const mod = this.level.enemyMods?.[kind];
    const stats = mod ? { ...base, ...mod } : base;
    if (this.duo) {
      return { ...stats, speed: stats.speed * DUO_SPEED_MUL };
    }
    if (this.battle) {
      return { ...stats, hp: Math.round(stats.hp * BATTLE_HP_MUL), speed: stats.speed * BATTLE_SPEED_MUL };
    }
    if (this.team) {
      return { ...stats, hp: Math.max(16, Math.round(stats.hp * 0.55)), dps: Math.max(4, Math.round(stats.dps * 0.45)) };
    }
    if (!this.endless) return stats;
    const n = this.waveIndex;
    return {
      ...stats,
      hp: Math.round(stats.hp * endlessHpMul(n)),
      speed: stats.speed * endlessSpeedMul(n) * this.nextWaveSpeed,
      dps: Math.round(stats.dps * endlessDpsMul(n)),
      reward: endlessKillReward(stats.reward, n),
    };
  }

  sendBug(kind: EnemyKind, row: number): 'ok' | 'slime' | 'wait' | 'blocked' {
    if (!this.duo || this.phase === 'won' || this.phase === 'lost') return 'blocked';
    if (!isDuoBug(kind)) return 'blocked';
    if (row < 0 || row >= ROWS) return 'blocked';
    const cost = duoBugCost(kind);
    if (this.slime < cost) return 'slime';
    if (this.sendGap > 0 || this.rowGap[row] > 0) return 'wait';
    this.slime -= cost;
    this.sendGap = DUO_SEND_GAP;
    this.rowGap[row] = DUO_ROW_GAP;
    this.spawn(kind, row, COLS - 0.55);
    this.events.push({ type: 'sent', row, kind });
    return 'ok';
  }

  private houseAhead(t: Tower) {
    return this.duo && this.houseHp > 0 && t.col < COLS;
  }

  private hitHouse(row: number, damage: number) {
    if (!this.duo || this.houseHp <= 0 || this.phase === 'won' || this.phase === 'lost') return;
    const dealt = Math.max(1, Math.round(damage));
    this.houseHp = Math.max(0, this.houseHp - dealt);
    this.events.push({ type: 'houseHit', row, damage: dealt, hp: this.houseHp });
    if (this.houseHp <= 0) {
      this.houseHp = 0;
      this.phase = 'won';
    }
  }

  private houseShotDamage(s: Stud) {
    if (s.missile) return DUO_HOUSE_MISSILE;
    if (s.lob) return DUO_HOUSE_LOB;
    if (s.boomerang) return DUO_HOUSE_BOOM;
    return DUO_HOUSE_STUD;
  }

  private spawn(kind: EnemyKind, row: number, x: number, extra: Partial<Enemy> = {}): Enemy {
    const stats = this.statsFor(kind);
    const enemy: Enemy = {
      id: this.nextId++,
      kind,
      row,
      x,
      hp: stats.hp,
      maxHp: stats.hp,
      slowT: 0,
      chillT: 0,
      eating: false,
      hitT: 0,
      age: 0,
      revived: false,
      reviveT: 0,
      rage: 1,
      hopT: 0,
      hopMax: 0,
      shrugCol: -1,
      poked: false,
      frosted: false,
      buzzed: false,
      buzzT: 0,
      spiked: false,
      spawned60: false,
      spawned30: false,
      swoopT: 0,
      swoopCd: kind === 'skyHornet' ? 1.6 : 0,
      zapped: false,
      stealT: 0,
      bubbleHits: this.statsFor(kind).bubble ? BUBBLE_HITS : 0,
      burrowed: false,
      burrowId: -1,
      healT: kind === 'medicMoth' ? MEDIC_HEAL_EVERY : 0,
      holdT: 0,
      froze: false,
      freezeId: -1,
      webbed: false,
      webId: -1,
      fadeT: kind === 'ghostGnat' ? GNAT_SHOW : 0,
      faded: false,
      slugHealT: kind === 'glueSlug' ? SLUG_HEAL_EVERY : 0,
      healing: false,
      charging: kind === 'ramRhino',
      charged: false,
      crownCracked: false,
      summonT: kind === 'bugKing' ? KING_SUMMON_EVERY : 0,
      summons: 0,
      grounded: false,
      smokeT: kind === 'smokeBug' ? 0.8 : 0,
      boomed: false,
      zigT: kind === 'dizzyDragonfly' ? DRAGONFLY_ZIG : 0,
      zigDir: 1,
      hideT: 0,
      combo: null,
      ...extra,
    };
    this.enemies.push(enemy);
    return enemy;
  }

  private shootsFlat(kind: TowerKind) {
    return (
      kind === 'shooter' ||
      kind === 'bastion' ||
      kind === 'missiler' ||
      kind === 'twin' ||
      kind === 'ice' ||
      kind === 'frostrepeater' ||
      kind === 'skyrepeater' ||
      kind === 'brawler' ||
      kind === 'blizzard' ||
      kind === 'quillshooter' ||
      kind === 'iciclespike' ||
      kind === 'coinshooter' ||
      kind === 'frostbank' ||
      kind === 'boomshooter' ||
      kind === 'antiairturret' ||
      kind === 'frostspring' ||
      kind === 'tingling' ||
      kind === 'corroding' ||
      kind === 'shockwall' ||
      kind === 'sparkrepeater' ||
      kind === 'frostvolt' ||
      kind === 'sparkbank' ||
      kind === 'acidwall' ||
      kind === 'venomrepeater' ||
      kind === 'slushacid' ||
      kind === 'acidmint' ||
      kind === 'acidzapper' ||
      kind === 'voltcannon' ||
      kind === 'acidblaster' ||
      kind === 'missilefort' ||
      kind === 'tripleshot' ||
      kind === 'elementcannon' ||
      kind === 'coinbastion' ||
      kind === 'starblaster' ||
      kind === 'trickshot' ||
      kind === 'frosttrick' ||
      kind === 'zaptrick' ||
      kind === 'melttrick' ||
      kind === 'boomerangshooter' ||
      kind === 'magnetshooter' ||
      kind === 'frostmagnet' ||
      kind === 'zapmagnet' ||
      kind === 'acidmagnet' ||
      kind === 'lasershooter' ||
      kind === 'frostlaser' ||
      kind === 'zaplaser' ||
      kind === 'acidlaser' ||
      kind === 'repairshooter' ||
      kind === 'frostrepair' ||
      kind === 'zaprepair' ||
      kind === 'acidrepair'
    );
  }

  private lobs(kind: TowerKind) {
    return (
      kind === 'lobber' ||
      kind === 'haillobber' ||
      kind === 'crashlobber' ||
      kind === 'skybastion' ||
      kind === 'skyrepeater' ||
      kind === 'goolobber' ||
      kind === 'twinlobber' ||
      kind === 'burrlobber' ||
      kind === 'skyharvester' ||
      kind === 'mortarlobber' ||
      kind === 'springlobber' ||
      kind === 'stormlobber' ||
      kind === 'acidmortar' ||
      kind === 'frostmortar' ||
      kind === 'stormsky' ||
      kind === 'tricklob' ||
      kind === 'skyboomerang' ||
      kind === 'magnetlobber' ||
      kind === 'skylaser' ||
      kind === 'repairlobber'
    );
  }

  private punches(kind: TowerKind) {
    return (
      kind === 'smacker' ||
      kind === 'frostfist' ||
      kind === 'fortfist' ||
      kind === 'brawler' ||
      kind === 'stickyslammer' ||
      kind === 'megasmacker' ||
      kind === 'spikedfist' ||
      kind === 'goldknuckle' ||
      kind === 'boomfist' ||
      kind === 'doublepuncher' ||
      kind === 'thunderfist' ||
      kind === 'meltknuckle' ||
      kind === 'spikedbruiser' ||
      kind === 'meltcrusher' ||
      kind === 'iceknight' ||
      kind === 'trickpunch' ||
      kind === 'boomerangfist' ||
      kind === 'magnetfist' ||
      kind === 'laserfist' ||
      kind === 'repairfist'
    );
  }

  private flies(e: Enemy) {
    return !!this.statsOf(e).flying && !e.grounded;
  }

  private highFly(e: Enemy) {
    return !!this.statsOf(e).highFly && !e.grounded;
  }

  private lava(e: Enemy) {
    return !!this.statsOf(e).lava;
  }

  private water(e: Enemy) {
    return !!this.statsOf(e).water;
  }

  private metal(e: Enemy) {
    return !!this.statsOf(e).metal;
  }

  /** Closest living critter in this lane ahead of the tower. */
  private laneAhead(t: Tower) {
    const electric = this.electricSrc(t.kind);
    return this.enemies.filter((e) => e.row === t.row && e.hp > 0 && e.x > t.col + 0.3 && e.x < COLS - 0.05 && !this.missesFade(e, electric));
  }

  private lobTarget(t: Tower): Enemy | null {
    const ahead = this.laneAhead(t);
    const flyers = ahead.filter((e) => this.flies(e)).sort((a, b) => a.x - b.x);
    if (flyers[0]) return flyers[0];
    const ground = ahead.filter((e) => !this.flies(e)).sort((a, b) => a.x - b.x);
    return ground[0] ?? null;
  }

  private houseLobTarget(t: Tower): number | null {
    if (!this.houseAhead(t) || this.lobTarget(t)) return null;
    return COLS + 0.05;
  }

  private smackTarget(t: Tower): Enemy | null {
    const reach = t.col + 0.5 + SMACK_AHEAD;
    const electric = this.electricSrc(t.kind);
    const hits = this.enemies
      .filter((e) => e.row === t.row && e.hp > 0 && !this.flies(e) && e.x >= t.col - 0.05 && e.x <= reach && !this.missesFade(e, electric))
      .sort((a, b) => a.x - b.x);
    return hits[0] ?? null;
  }

  private springTarget(t: Tower): Enemy | null {
    const reach = t.col + 0.5 + SPRING_AHEAD;
    const hits = this.enemies
      .filter((e) => e.row === t.row && e.hp > 0 && this.flies(e) && e.x >= t.col - 0.05 && e.x <= reach)
      .sort((a, b) => a.x - b.x);
    return hits[0] ?? null;
  }

  private hurt(
    target: Enemy,
    damage: number,
    armored: boolean,
    missile: boolean,
    shell: boolean,
    smash = false,
    steam = false,
    zap = false,
    melt = false,
  ) {
    const stats = this.statsOf(target);
    if (stats.bubble && target.bubbleHits > 0) {
      target.bubbleHits -= 1;
      target.hitT = 0.18;
      this.events.push({ type: 'pop', row: target.row, x: target.x });
      this.onHurt(target);
      return;
    }
    if (target.kind === 'bugKing' && smash && !target.crownCracked) {
      target.crownCracked = true;
      this.events.push({ type: 'crown', row: target.row, x: target.x });
    }
    if (this.isBug(target, 'shellSnail')) {
      if (smash) {
        target.hideT = 0;
      } else if (target.hideT > 0) {
        damage *= SNAIL_HIDE_ARMOR;
      }
    }
    target.hp -= damage * this.hitMul;
    target.hitT = 0.18;
    this.events.push({ type: 'hit', row: target.row, x: target.x, armored, missile, shell, smash, steam, zap, melt });
    this.onHurt(target);
    if (target.hp <= 0 && !this.tryRevive(target)) {
      this.payKill(target, stats.reward);
    }
  }

  private chill(target: Enemy) {
    if (this.flies(target)) return;
    target.chillT = Math.max(target.chillT, ICE_CHILL_DUR);
  }

  private glueHit(target: Enemy) {
    if (this.flies(target) || this.glueImmune(target)) return;
    target.slowT = Math.max(target.slowT, GLUE_LINGER);
  }

  private iceDamage(target: Enemy, base: number) {
    if (this.lava(target)) return { damage: ICE_LAVA_DAMAGE * this.iceMul, steam: true, armored: false };
    const armor = this.armorOf(target);
    return { damage: base * armor * this.iceMul, steam: false, armored: armor < 1 };
  }

  private zapDamage(target: Enemy, base: number, waterBonus: number) {
    if (this.water(target)) return { damage: waterBonus, armored: false, zap: true, shell: false };
    const armor = this.armorOf(target);
    return { damage: base * armor, armored: armor < 1, zap: false, shell: !!this.statsOf(target).shell };
  }

  private acidDamage(target: Enemy, soft: number, shellDmg: number, metalDmg: number) {
    if (this.isBug(target, 'glueSlug')) return { damage: SLUG_ACID, armored: false, melt: true, shell: false };
    if (this.metal(target)) return { damage: metalDmg, armored: false, melt: true, shell: true };
    if (this.statsOf(target).shell) return { damage: shellDmg, armored: false, melt: false, shell: true };
    const armor = this.armorOf(target);
    return { damage: soft * armor, armored: armor < 1, melt: false, shell: false };
  }

  private punchDamage(kind: TowerKind, target: Enemy) {
    const stats = this.statsOf(target);
    const shell = !!stats.shell;
    const lava = !!stats.lava;
    if (kind === 'frostfist') {
      if (lava) return { damage: FROST_PUNCH_LAVA * this.iceMul, shell: false, steam: true };
      if (shell) return { damage: FROST_PUNCH_SHELL * this.iceMul, shell: true, steam: false };
      return { damage: FROST_PUNCH_SOFT * this.iceMul, shell: false, steam: false };
    }
    if (kind === 'megasmacker') {
      if (shell) return { damage: MEGA_SHELL, shell: true, steam: false };
      return { damage: MEGA_SOFT, shell: false, steam: false };
    }
    if (kind === 'spikedfist') {
      if (shell) return { damage: SPIKED_FIST_SHELL, shell: true, steam: false };
      return { damage: SPIKED_FIST_SOFT, shell: false, steam: false };
    }
    if (kind === 'boomfist') {
      if (shell) return { damage: BOOM_FIST_SHELL, shell: true, steam: false };
      return { damage: BOOM_FIST_SOFT, shell: false, steam: false };
    }
    if (kind === 'thunderfist') {
      if (this.water(target)) return { damage: THUNDER_FIST_WATER, shell: false, steam: false, zap: true };
      if (shell) return { damage: THUNDER_FIST_SHELL, shell: true, steam: false, zap: false };
      return { damage: THUNDER_FIST_SOFT, shell: false, steam: false, zap: false };
    }
    if (kind === 'meltknuckle') {
      if (this.metal(target)) return { damage: MELT_KNUCKLE_METAL, shell: true, steam: false, melt: true };
      if (shell) return { damage: MELT_KNUCKLE_SHELL, shell: true, steam: false, melt: false };
      return { damage: MELT_KNUCKLE_SOFT, shell: false, steam: false, melt: false };
    }
    if (kind === 'spikedbruiser') {
      if (shell) return { damage: SPIKED_BRUISER_SHELL, shell: true, steam: false };
      return { damage: SPIKED_BRUISER_SOFT, shell: false, steam: false };
    }
    if (kind === 'meltcrusher') {
      if (this.metal(target)) return { damage: MELT_CRUSHER_METAL, shell: true, steam: false, melt: true };
      if (shell) return { damage: MELT_CRUSHER_SHELL, shell: true, steam: false, melt: false };
      return { damage: MELT_CRUSHER_SOFT, shell: false, steam: false, melt: false };
    }
    if (kind === 'iceknight') {
      if (this.lava(target)) return { damage: ICE_KNIGHT_LAVA, shell: false, steam: true };
      if (shell) return { damage: ICE_KNIGHT_SHELL, shell: true, steam: false };
      return { damage: ICE_KNIGHT_SOFT, shell: false, steam: false };
    }
    if (this.isBug(target, 'webSpider')) return { damage: SPIDER_SMACK, shell: false, steam: false };
    if (target.kind === 'bugKing') return { damage: KING_SMACK, shell: true, steam: false };
    if (this.isBug(target, 'shellSnail')) return { damage: SNAIL_SMACK, shell: true, steam: false };
    if (shell) return { damage: SMACK_SHELL, shell: true, steam: false };
    return { damage: SMACK_SOFT, shell: false, steam: false };
  }

  private springDamage(kind: TowerKind, target: Enemy) {
    const shell = !!this.statsOf(target).shell;
    if (kind === 'superspring') {
      if (shell) return { damage: SUPER_SPRING_SHELL, shell: true };
      return { damage: SUPER_SPRING_SOFT, shell: false };
    }
    if (kind === 'spikespring') {
      if (shell) return { damage: SPIKE_SPRING_SHELL, shell: true };
      return { damage: SPRING_SOFT, shell: false };
    }
    if (kind === 'flakspring') {
      if (shell) return { damage: FLAK_SPRING_SHELL, shell: true };
      return { damage: FLAK_SPRING_SOFT, shell: false };
    }
    if (kind === 'zapspring') {
      if (shell) return { damage: ZAP_SPRING_SHELL, shell: true };
      return { damage: ZAP_SPRING_SOFT, shell: false };
    }
    if (kind === 'acidspring') {
      if (shell) return { damage: ACID_SPRING_SHELL, shell: true };
      return { damage: ACID_SPRING_SOFT, shell: false };
    }
    if (kind === 'spikedbruiser') {
      if (shell) return { damage: SPIKED_BRUISER_SPRING_SHELL, shell: true };
      return { damage: SPIKED_BRUISER_SPRING_SOFT, shell: false };
    }
    if (shell) return { damage: SPRING_SHELL, shell: true };
    return { damage: SPRING_SOFT, shell: false };
  }

  private punchCooldown(kind: TowerKind) {
    return kind === 'megasmacker' ? MEGA_COOLDOWN : SMACKER_COOLDOWN;
  }

  private firePunch(t: Tower) {
    const target = this.smackTarget(t);
    if (!target) {
      const reach = t.col + 0.5 + SMACK_AHEAD;
      if (this.duo && this.houseHp > 0 && reach >= COLS - 0.15) {
        this.hitHouse(t.row, DUO_HOUSE_PUNCH);
        t.punchCd = this.punchCooldown(t.kind);
        t.recoil = 1;
        return true;
      }
      return false;
    }
    const hit = this.punchDamage(t.kind, target);
    this.withMul(t.kind, () => {
      this.hurt(target, hit.damage, false, false, hit.shell, true, hit.steam, !!hit.zap, !!hit.melt);
    });
    if (t.kind === 'frostfist' || t.kind === 'iceknight') this.chill(target);
    if (t.kind === 'stickyslammer') this.glueHit(target);
    if (t.kind === 'meltcrusher') this.splash(target.row, target.x, 0.7, MELT_CRUSHER_SOFT * 0.4, MELT_CRUSHER_SHELL * 0.4, target.id);
    t.punchCd = this.punchCooldown(t.kind);
    t.recoil = 1;
    return true;
  }

  private fireSpring(t: Tower) {
    const target = this.springTarget(t);
    if (!target) {
      const reach = t.col + 0.5 + SPRING_AHEAD;
      if (this.duo && this.houseHp > 0 && reach >= COLS - 0.15) {
        this.hitHouse(t.row, DUO_HOUSE_PUNCH);
        const cd = t.kind === 'superspring' ? SUPER_SPRING_COOLDOWN : SPRING_COOLDOWN;
        if (t.kind === 'doublepuncher' || t.kind === 'spikedbruiser') t.cooldown = cd;
        else t.punchCd = cd;
        t.recoil = 1;
        return true;
      }
      return false;
    }
    const hit = this.springDamage(t.kind, target);
    this.withMul(t.kind, () => {
      this.hurt(target, hit.damage, false, false, hit.shell, true, false);
      this.events.push({ type: 'boing', row: target.row, x: target.x });
      if (t.kind === 'flakspring') this.splash(target.row, target.x, 0.7, FLAK_SPRING_SOFT * 0.45, FLAK_SPRING_SHELL * 0.45, target.id);
      if (t.kind === 'zapspring') {
        const ground = this.smackTarget(t);
        if (ground) {
          const zap = this.zapDamage(ground, ZAP_DAMAGE, ZAP_WATER_DAMAGE);
          this.hurt(ground, zap.damage, zap.armored, false, zap.shell, false, false, zap.zap, false);
        }
      }
    });
    const cd = t.kind === 'superspring' ? SUPER_SPRING_COOLDOWN : SPRING_COOLDOWN;
    if (t.kind === 'doublepuncher' || t.kind === 'spikedbruiser') t.cooldown = cd;
    else t.punchCd = cd;
    t.recoil = 1;
    return true;
  }

  private lobShot(t: Tower, extra: Partial<Stud> = {}) {
    const target = this.lobTarget(t);
    const houseTo = target ? null : this.houseLobTarget(t);
    if (!target && houseTo == null) return false;
    const from = t.col + 0.7;
    const to = target ? target.x : houseTo!;
    const dist = Math.max(0.6, to - from);
    this.studs.push({
      id: this.nextId++,
      row: t.row,
      x: from,
      lob: true,
      lobT: 0,
      lobDur: dist / LOB_SPEED,
      lobFrom: from,
      lobTo: to,
      lobTarget: target?.id,
      src: t.kind,
      ...extra,
    });
    return true;
  }

  private fireFlat(t: Tower) {
    const missile = t.kind === 'missiler' || t.kind === 'missilefort';
    const ice =
      t.kind === 'ice' ||
      t.kind === 'frostrepeater' ||
      t.kind === 'blizzard' ||
      t.kind === 'iciclespike' ||
      t.kind === 'frostbank' ||
      t.kind === 'frostspring' ||
      t.kind === 'frosttrick' ||
      t.kind === 'frostmagnet' ||
      t.kind === 'frostlaser' ||
      t.kind === 'frostrepair';
    const quill = t.kind === 'quillshooter';
    const icicle = t.kind === 'iciclespike';
    const boom = t.kind === 'boomshooter';
    const zap = t.kind === 'tingling' || t.kind === 'shockwall' || t.kind === 'sparkbank' || t.kind === 'frostvolt' || t.kind === 'voltcannon' || t.kind === 'zaptrick' || t.kind === 'zapmagnet' || t.kind === 'zaplaser' || t.kind === 'zaprepair';
    const acid = t.kind === 'corroding' || t.kind === 'acidwall' || t.kind === 'acidmint' || t.kind === 'slushacid' || t.kind === 'acidblaster' || t.kind === 'melttrick' || t.kind === 'acidmagnet' || t.kind === 'acidlaser' || t.kind === 'acidrepair';
    const frostvolt = t.kind === 'frostvolt';
    const slushacid = t.kind === 'slushacid';
    const volt = t.kind === 'voltcannon';
    const acidblast = t.kind === 'acidblaster';
    if (t.kind === 'elementcannon') {
      this.studs.push({ id: this.nextId++, row: t.row, x: t.col + 0.85, ice: true, src: t.kind });
      this.studs.push({ id: this.nextId++, row: t.row, x: t.col + 0.43, zap: true, src: t.kind });
      this.studs.push({ id: this.nextId++, row: t.row, x: t.col + 0.12, acid: true, src: t.kind });
      return;
    }
    if (t.kind === 'sparkrepeater' || t.kind === 'venomrepeater' || t.kind === 'acidzapper') {
      this.studs.push({
        id: this.nextId++,
        row: t.row,
        x: t.col + 0.85,
        zap: t.kind !== 'venomrepeater',
        acid: t.kind !== 'sparkrepeater',
        spark: t.kind === 'sparkrepeater',
        venom: t.kind === 'venomrepeater',
        dual: t.kind === 'acidzapper',
        src: t.kind,
      });
      this.studs.push({
        id: this.nextId++,
        row: t.row,
        x: t.col + 0.43,
        zap: t.kind === 'acidzapper',
        acid: t.kind === 'acidzapper',
        src: t.kind,
      });
      return;
    }
    const shots = t.kind === 'tripleshot' ? 3 : t.kind === 'twin' || t.kind === 'blizzard' || t.kind === 'voltcannon' ? 2 : 1;
    for (let i = 0; i < shots; i++) {
      this.studs.push({
        id: this.nextId++,
        row: t.row,
        x: t.col + 0.85 - i * 0.42,
        missile,
        ice: ice || frostvolt,
        quill,
        icicle,
        boom,
        zap,
        acid,
        volt,
        acidblast,
        frostvolt,
        slushacid,
        src: t.kind,
      });
    }
  }

  private flatCooldown(kind: TowerKind) {
    if (kind === 'missiler' || kind === 'missilefort') return MISSILE_COOLDOWN;
    if (kind === 'tripleshot') return TRIPLE_SHOT_COOLDOWN;
    if (kind === 'elementcannon') return ELEMENT_CANNON_COOLDOWN;
    if (kind === 'frostrepeater') return FROST_REPEATER_COOLDOWN;
    if (kind === 'ice' || kind === 'blizzard' || kind === 'iciclespike' || kind === 'frostbank' || kind === 'frostspring' || kind === 'frosttrick') {
      return ICE_COOLDOWN;
    }
    if (kind === 'tingling' || kind === 'shockwall' || kind === 'sparkbank' || kind === 'frostvolt' || kind === 'zaptrick') return ZAP_COOLDOWN;
    if (kind === 'corroding' || kind === 'acidwall' || kind === 'acidmint' || kind === 'slushacid' || kind === 'melttrick' || kind === 'acidmagnet') return ACID_COOLDOWN;
    if (kind === 'frostmagnet' || kind === 'frostlaser' || kind === 'frostrepair') return ICE_COOLDOWN;
    if (kind === 'zapmagnet' || kind === 'zaplaser' || kind === 'zaprepair') return ZAP_COOLDOWN;
    if (kind === 'acidlaser' || kind === 'acidrepair') return ACID_COOLDOWN;
    if (kind === 'sparkrepeater') return SPARK_REPEATER_COOLDOWN;
    if (kind === 'venomrepeater') return VENOM_REPEATER_COOLDOWN;
    if (kind === 'voltcannon') return VOLT_CANNON_COOLDOWN;
    if (kind === 'acidblaster') return ACID_BLASTER_COOLDOWN;
    if (kind === 'acidzapper') return SPARK_REPEATER_COOLDOWN;
    return SHOOTER_COOLDOWN;
  }

  private tickRate(t: Tower) {
    if (isFloorKind(t.kind)) return 1;
    if (t.webT > 0) return WEB_TICK;
    return t.stinkT > 0 ? STINK_TICK : 1;
  }

  private seesThrough(e: Enemy) {
    return !!this.statsOf(e).xray;
  }

  private trickDamage(kind: TowerKind, target: Enemy) {
    const shell = !!this.statsOf(target).shell;
    if (kind === 'doubletrick') return { damage: shell ? DOUBLE_TRICK_SHELL : DOUBLE_TRICK_SOFT, shell };
    return { damage: shell ? TRICK_SHELL : TRICK_SOFT, shell };
  }

  private trickCooldown(kind: TowerKind) {
    return kind === 'doubletrick' ? DOUBLE_TRICK_COOLDOWN : TRICK_COOLDOWN;
  }

  private trickTargets(t: Tower) {
    return this.enemies
      .filter((e) => e.row === t.row && e.hp > 0 && !this.flies(e) && Math.abs(e.x - (t.col + 0.5)) <= TRICK_RANGE)
      .sort((a, b) => a.x - b.x);
  }

  private laneBugs(t: Tower) {
    return this.enemies.filter((e) => e.row === t.row && e.hp > 0 && e.x > t.col + 0.15 && e.x < COLS + 0.2);
  }

  private magnetBugs(t: Tower) {
    if (t.kind !== 'supermagnet') return this.laneBugs(t);
    return this.enemies.filter(
      (e) => Math.abs(e.row - t.row) <= 1 && e.hp > 0 && e.x > t.col + 0.15 && e.x < COLS + 0.2,
    );
  }

  private tickAbilities(t: Tower, dt: number) {
    const rate = this.tickRate(t);
    if (isBoomerangKind(t.kind) && !(isTrickKind(t.kind) && t.disguised)) {
      t.boomCd = Math.max(0, t.boomCd - dt * rate);
      if (t.boomCd <= 0 && (this.laneBugs(t).length || this.houseAhead(t))) {
        this.throwBoomerang(t);
        t.boomCd =
          t.kind === 'boomerangstorm'
            ? BOOMERANG_STORM_COOLDOWN
            : t.kind === 'twinboomerang'
              ? TWIN_BOOMERANG_COOLDOWN
              : BOOMERANG_COOLDOWN;
        t.recoil = 1;
      }
    }
    if (isMagnetKind(t.kind) && (!(isTrickKind(t.kind) && t.disguised) || t.kind === 'surpriseparty')) {
      t.magnetT = Math.max(0, t.magnetT - dt);
      if (t.magnetT <= 0 && this.magnetBugs(t).length) {
        this.pulseMagnet(t);
        t.magnetT =
          t.kind === 'supermagnet' ? SUPER_MAGNET_COOLDOWN : t.kind === 'megamagnet' ? MEGA_MAGNET_COOLDOWN : MAGNET_COOLDOWN;
      }
    }
    if (isLaserKind(t.kind) && !(isTrickKind(t.kind) && t.disguised)) {
      t.laserCd = Math.max(0, t.laserCd - dt * rate);
      if (t.laserCd <= 0 && (this.laneBugs(t).length || this.houseAhead(t))) {
        this.fireLaser(t);
        t.laserCd = LASER_COOLDOWN;
        t.recoil = 1;
      }
    }
    if (isRepairKind(t.kind) && !(isTrickKind(t.kind) && t.disguised)) {
      t.repairT = Math.max(0, t.repairT - dt);
      if (t.repairT <= 0) {
        this.pulseRepair(t);
        t.repairT = t.kind === 'fixitfactory' ? FIXIT_HEAL_EVERY : REPAIR_HEAL_EVERY;
      }
    }
  }

  private fireLaser(t: Tower) {
    t.beamT = 0.28;
    this.events.push({ type: 'beam', row: t.row, col: t.col });
    this.withMul(t.kind, () => {
      for (const e of this.laneBugs(t)) {
        const armor = this.armorOf(e);
        const shell = !!this.statsOf(e).shell;
        if (t.kind === 'prismlaser') {
          if (this.water(e)) this.hurt(e, PRISM_LASER_WATER, false, false, shell, false, false, true, false);
          else this.hurt(e, PRISM_LASER_DAMAGE * armor, armor < 1, false, shell, false, false, true, false);
          this.chill(e);
        } else if (t.kind === 'meltdownlaser') {
          if (this.metal(e)) this.hurt(e, MELTDOWN_LASER_METAL, false, false, true, false, false, false, true);
          else if (shell) this.hurt(e, MELTDOWN_LASER_SHELL, false, false, true, false, false, false, true);
          else this.hurt(e, MELTDOWN_LASER_DAMAGE * armor, armor < 1, false, false, false, false, false, true);
        } else {
          this.hurt(e, LASER_DAMAGE * armor, armor < 1, false, shell);
        }
      }
    });
    if (this.duo && this.houseAhead(t)) this.hitHouse(t.row, DUO_HOUSE_STUD);
  }

  private pulseRepair(t: Tower) {
    let healed = false;
    for (let dr = -1; dr <= 1; dr++) {
      for (let dc = -1; dc <= 1; dc++) {
        if (dr === 0 && dc === 0) continue;
        const r = t.row + dr;
        const c = t.col + dc;
        if (r < 0 || r >= ROWS || c < 0 || c >= COLS) continue;
        const other = this.grid[r][c];
        if (!other || other.id === t.id) continue;
        if (!Number.isFinite(other.maxHp) || !Number.isFinite(TOWERS[other.kind].hp)) continue;
        if (other.hp >= other.maxHp) continue;
        other.hp = Math.min(other.maxHp, other.hp + (t.kind === 'fixitfactory' ? FIXIT_HEAL : REPAIR_HEAL) * this.dmgMul(t.kind));
        other.repairFlash = 0.35;
        healed = true;
      }
    }
    if (healed) {
      t.repairFlash = 0.35;
      this.events.push({ type: 'repair', row: t.row, col: t.col });
    }
  }

  private throwBoomerang(t: Tower) {
    const shots = t.kind === 'boomerangstorm' ? 3 : t.kind === 'twinboomerang' ? 2 : 1;
    for (let i = 0; i < shots; i++) {
      this.studs.push({
        id: this.nextId++,
        row: t.row,
        x: t.col + 0.7 - i * 0.28,
        boomerang: true,
        boomDir: 1,
        boomHome: t.col + 0.35,
        boomMax: COLS + 0.15,
        boomOut: [],
        boomBack: [],
        iceBoom: t.kind === 'frostboomerang',
        zapBoom: t.kind === 'zapboomerang',
        acidBoom: t.kind === 'acidboomerang',
        skyBoom: t.kind === 'skysweeper',
        ice: t.kind === 'frostboomerang',
        zap: t.kind === 'zapboomerang',
        acid: t.kind === 'acidboomerang',
        src: t.kind,
      });
    }
  }

  private pulseMagnet(t: Tower) {
    const yank = t.kind === 'supermagnet' ? SUPER_MAGNET_YANK : t.kind === 'megamagnet' ? MEGA_MAGNET_YANK : MAGNET_YANK;
    const hold = t.kind === 'supermagnet' ? SUPER_MAGNET_HOLD : t.kind === 'megamagnet' ? MEGA_MAGNET_HOLD : MAGNET_HOLD;
    for (const e of this.magnetBugs(t)) {
      e.x = Math.min(COLS + 0.35, e.x + yank);
      e.holdT = Math.max(e.holdT, hold);
      e.eating = false;
      if (this.isBug(e, 'balloonBug') && !e.grounded) {
        e.grounded = true;
        this.events.push({ type: 'drop', row: e.row, x: e.x });
      }
      this.events.push({ type: 'yank', row: e.row, x: e.x });
    }
  }

  private hitBoomerang(s: Stud, target: Enemy) {
    this.withMul(s.src, () => {
      const stats = this.statsOf(target);
      const armor = this.armorOf(target);
      const shell = !!stats.shell;
      if (s.iceBoom) {
        const ice = this.iceDamage(target, BOOMERANG_DAMAGE);
        this.hurt(target, ice.damage, ice.armored, false, shell, false, ice.steam);
        this.chill(target);
      } else if (s.zapBoom) {
        const zap = this.zapDamage(target, BOOMERANG_DAMAGE, ZAP_WATER_DAMAGE);
        this.hurt(target, zap.damage, zap.armored, false, zap.shell, false, false, true, false);
      } else if (s.acidBoom) {
        const acid = this.acidDamage(target, BOOMERANG_DAMAGE, ACID_SHELL, ACID_METAL);
        this.hurt(target, acid.damage, acid.armored, false, acid.shell, false, false, false, acid.melt);
      } else {
        const dmg = s.skyBoom ? SKY_SWEEPER_DAMAGE : BOOMERANG_DAMAGE;
        this.hurt(target, dmg * armor, armor < 1, false, shell);
      }
    });
  }

  private tickTrick(t: Tower, dt: number) {
    if (!isTrickKind(t.kind)) return;
    t.trickCd = Math.max(0, t.trickCd - dt);
    t.revealT = Math.max(0, t.revealT - dt);
    if (t.trickCd <= 0) t.disguised = true;
    if (!t.disguised || t.trickCd > 0) return;
    const hits = this.trickTargets(t);
    if (!hits.length) return;
    t.disguised = false;
    t.revealT = TRICK_REVEAL;
    t.trickCd = this.trickCooldown(t.kind);
    t.recoil = 1;
    this.events.push({ type: 'tricked', row: t.row, col: t.col, x: hits[0].x });
    this.withMul(t.kind, () => {
      for (const target of hits) {
        const hit = this.trickDamage(t.kind, target);
        this.hurt(target, hit.damage, false, false, hit.shell, true);
        if (t.kind === 'frosttrick') this.chill(target);
        if (t.kind === 'gluetrick') this.glueHit(target);
      }
      if (t.kind === 'thundertrick') this.zapAround(t);
    });
    if ((t.kind === 'trickbomb' || t.kind === 'surpriseparty') && this.grid[t.row][t.col] === t) this.explodeMine(t);
    for (const rhino of hits) {
      if (this.isBug(rhino, 'ramRhino') && rhino.charging) {
        rhino.charging = false;
        rhino.charged = true;
      }
    }
  }

  private updateTowers(dt: number) {
    for (const t of this.towers()) {
      t.stinkT = Math.max(0, t.stinkT - dt);
      t.zapT = Math.max(0, t.zapT - dt);
      t.freezeT = Math.max(0, t.freezeT - dt);
      t.webT = Math.max(0, t.webT - dt);
      this.tickTrick(t, dt);
      this.tickAbilities(t, dt);
      if (!this.grid[t.row][t.col]) continue;
      if (t.zapT > 0 && !isFloorKind(t.kind)) continue;
      if (t.freezeT > 0 && !isFloorKind(t.kind)) continue;
      const rate = this.tickRate(t);
      t.punchCd = Math.max(0, t.punchCd - dt * rate);
      if (this.punches(t.kind) && t.punchCd <= 0) this.firePunch(t);
      if (isSpringKind(t.kind)) {
        if (t.kind === 'doublepuncher' || t.kind === 'spikedbruiser') {
          t.cooldown = Math.max(0, t.cooldown - dt * rate);
          if (t.cooldown <= 0) this.fireSpring(t);
        } else if (t.punchCd <= 0) {
          this.fireSpring(t);
        }
      }
      if (isGatherKind(t.kind) && this.phase === 'wave') {
        t.gatherT -= dt;
        if (t.gatherT <= 0) {
          const amount = gatherAmount(t.kind, this.upgrades);
          this.bricks += amount;
          t.gatherT = gatherEvery(t.kind);
          this.events.push({ type: 'gather', row: t.row, col: t.col, amount });
        }
      }

      if (this.lobs(t.kind) && t.kind !== 'skyrepeater') {
        t.cooldown -= dt * rate;
        if (t.cooldown > 0) continue;
        const extra: Partial<Stud> =
          t.kind === 'haillobber'
            ? { ice: true }
            : t.kind === 'goolobber'
              ? { glue: true }
              : t.kind === 'crashlobber'
                ? { crash: true }
                : t.kind === 'burrlobber'
                  ? { burr: true }
                  : t.kind === 'mortarlobber'
                    ? { mortar: true }
                    : t.kind === 'stormlobber'
                      ? { storm: true, zap: true }
                      : t.kind === 'acidmortar'
                        ? { acidmortar: true, acid: true }
                        : t.kind === 'frostmortar'
                          ? { frostmortar: true, ice: true, mortar: true }
                          : t.kind === 'stormsky'
                            ? { storm: true, zap: true }
                            : {};
        const shots = t.kind === 'twinlobber' ? 2 : 1;
        let fired = false;
        for (let i = 0; i < shots; i++) {
          if (this.lobShot(t, extra)) fired = true;
        }
        if (!fired) continue;
        t.cooldown = t.kind === 'stormsky' ? STORM_SKY_COOLDOWN : LOBBER_COOLDOWN;
        t.recoil = 1;
        continue;
      }

      if (t.kind === 'skyrepeater') {
        t.cooldown -= dt * this.tickRate(t);
        if (t.cooldown > 0) continue;
        const ahead = this.laneAhead(t).length > 0 || this.houseAhead(t);
        const lobbed = this.lobShot(t);
        if (!ahead && !lobbed) continue;
        if (ahead) this.fireFlat(t);
        t.cooldown = SHOOTER_COOLDOWN;
        t.recoil = 1;
        continue;
      }

      if (!this.shootsFlat(t.kind)) continue;
      t.cooldown -= dt * this.tickRate(t);
      if (t.cooldown > 0) continue;
      const target = this.laneAhead(t).length > 0 || this.houseAhead(t);
      if (target) {
        this.fireFlat(t);
        t.cooldown = this.flatCooldown(t.kind);
        t.recoil = 1;
      }
    }
  }

  private armorOf(target: Enemy) {
    const stats = this.statsOf(target);
    if (target.kind === 'bugKing') return target.crownCracked ? 1 : KING_CROWN_ARMOR;
    if (this.isBug(target, 'shellSnail') && target.hideT > 0) return SNAIL_HIDE_ARMOR;
    if (!target.eating && stats.moveArmor !== undefined) return stats.moveArmor;
    return stats.armor;
  }

  private electricSrc(kind?: TowerKind) {
    return !!kind && isElectricKind(kind);
  }

  private missesFade(e: Enemy, electric: boolean) {
    return e.kind === 'ghostGnat' && e.faded && !electric;
  }

  /** Ordinary shots miss while Smoke Bug smoke covers the row. Laser beams ignore this. */
  private missesSmoke(e: Enemy, laser: boolean) {
    return !laser && (this.smokeRow[e.row] ?? 0) > 0;
  }

  private studElectric(s: Stud) {
    return !!(s.zap || s.volt || s.storm || s.dual || s.spark || s.frostvolt || s.zapBoom || this.electricSrc(s.src));
  }

  /** Soft Blob pops back up once. Returns true if this death was cancelled. */
  private tryRevive(target: Enemy): boolean {
    if (target.kind !== 'blob' || !this.level.powers.blobRevives || target.revived) return false;
    const stats = this.statsFor('blob');
    target.revived = true;
    target.hp = Math.max(8, Math.round(stats.hp * REVIVE_HP));
    target.reviveT = REVIVE_PAUSE;
    target.rage = REVIVE_SPEED;
    target.hitT = 0.2;
    target.eating = false;
    this.events.push({ type: 'revive', row: target.row, x: target.x });
    return true;
  }

  private resolveLob(s: Stud) {
    let target: Enemy | null = null;
    if (s.lobTarget) target = this.enemies.find((e) => e.id === s.lobTarget && e.hp > 0 && e.row === s.row) ?? null;
    if (target && this.missesFade(target, this.studElectric(s))) target = null;
    if (target && this.missesSmoke(target, false)) target = null;
    if (!target) {
      for (const e of this.enemies) {
        if (e.row !== s.row || e.hp <= 0) continue;
        if (this.missesFade(e, this.studElectric(s))) continue;
        if (this.missesSmoke(e, false)) continue;
        if (Math.abs(e.x - s.x) < 0.42 && (!target || e.x < target.x)) target = e;
      }
    }
    if (!target) {
      if (this.duo && (s.lobTo ?? s.x) >= COLS - 0.2) this.hitHouse(s.row, this.houseShotDamage(s));
      return;
    }
    this.withMul(s.src, () => this.applyLobHit(s, target!));
  }

  private applyLobHit(s: Stud, target: Enemy) {
    const stats = this.statsOf(target);
    const shell = !!stats.shell;
    if (s.frostmortar) {
      if (this.lava(target)) {
        this.hurt(target, FROST_MORTAR_LAVA * this.iceMul * this.lobMul, false, false, shell, false, true);
      } else if (shell) {
        this.hurt(target, FROST_MORTAR_SHELL * this.lobMul, false, false, true);
      } else {
        const armor = this.armorOf(target);
        this.hurt(target, FROST_MORTAR_SOFT * armor * this.lobMul, armor < 1, false, false);
      }
      this.splash(target.row, target.x, 0.75, FROST_MORTAR_SOFT * 0.4, FROST_MORTAR_SHELL * 0.4, target.id);
      this.chill(target);
      return;
    }
    if (s.ice) {
      const ice = this.iceDamage(target, HAIL_LOB_DAMAGE);
      this.hurt(target, ice.damage * this.lobMul, ice.armored, false, shell, false, ice.steam);
      this.chill(target);
      return;
    }
    if (s.crash) {
      if (shell) this.hurt(target, CRASH_SHELL * this.lobMul, false, false, true);
      else {
        const armor = this.armorOf(target);
        this.hurt(target, CRASH_SOFT * armor * this.lobMul, armor < 1, false, false);
      }
      return;
    }
    if (s.burr) {
      const armor = this.armorOf(target);
      this.hurt(target, BURR_DAMAGE * armor * this.lobMul, armor < 1, false, shell);
      return;
    }
    if (s.mortar) {
      if (shell) this.hurt(target, MORTAR_SHELL * this.lobMul, false, false, true);
      else {
        const armor = this.armorOf(target);
        this.hurt(target, MORTAR_SOFT * armor * this.lobMul, armor < 1, false, false);
      }
      this.splash(target.row, target.x, 0.7, MORTAR_SOFT * 0.4, MORTAR_SHELL * 0.4, target.id);
      return;
    }
    if (s.storm) {
      const zap = this.zapDamage(target, STORM_LOB_DAMAGE, STORM_LOB_WATER);
      this.hurt(target, zap.damage * this.lobMul, zap.armored, false, zap.shell, false, false, zap.zap, false);
      return;
    }
    if (s.acidmortar) {
      const acid = this.acidDamage(target, ACID_MORTAR_SOFT, ACID_MORTAR_SHELL, ACID_MORTAR_METAL);
      this.hurt(target, acid.damage * this.lobMul, acid.armored, false, acid.shell, false, false, false, acid.melt);
      return;
    }
    const armor = this.armorOf(target);
    this.hurt(target, LOB_DAMAGE * armor * this.lobMul, armor < 1, false, shell);
    if (s.glue) this.glueHit(target);
  }

  private updateStuds(dt: number) {
    const keep: Stud[] = [];
    for (const s of this.studs) {
      if (s.boomerang) {
        const dir = s.boomDir ?? 1;
        s.x += dir * BOOMERANG_SPEED * dt;
        const hits = dir > 0 ? (s.boomOut ??= []) : (s.boomBack ??= []);
        for (const e of this.enemies) {
          if (e.row !== s.row || e.hp <= 0) continue;
          if (Math.abs(e.x - s.x) >= 0.38) continue;
          if (hits.includes(e.id)) continue;
          if (this.missesFade(e, this.studElectric(s))) continue;
          if (this.missesSmoke(e, false)) continue;
          hits.push(e.id);
          this.hitBoomerang(s, e);
        }
        if (dir > 0 && s.x >= (s.boomMax ?? COLS)) {
          s.boomDir = -1;
          s.x = s.boomMax ?? COLS;
          if (this.duo) this.hitHouse(s.row, DUO_HOUSE_BOOM);
          keep.push(s);
          continue;
        }
        if (dir < 0 && s.x <= (s.boomHome ?? 0)) continue;
        keep.push(s);
        continue;
      }
      if (s.lob) {
        const dur = s.lobDur ?? 0.4;
        s.lobT = (s.lobT ?? 0) + dt / dur;
        const from = s.lobFrom ?? s.x;
        const to = s.lobTo ?? s.x;
        const p = Math.min(1, s.lobT);
        s.x = from + (to - from) * p;
        if (p < 1) {
          keep.push(s);
          continue;
        }
        this.resolveLob(s);
        continue;
      }
      s.x += (s.missile ? MISSILE_SPEED : STUD_SPEED) * dt;
      let target: Enemy | null = null;
      for (const e of this.enemies) {
        if (e.row !== s.row || e.hp <= 0) continue;
        // Flat studs and missiles pass under a high flyer. Lobbed studs are handled above.
        if (this.highFly(e)) continue;
        if (this.missesFade(e, this.studElectric(s))) continue;
        if (this.missesSmoke(e, false)) continue;
        if (Math.abs(e.x - s.x) < 0.32 && (!target || e.x < target.x)) target = e;
      }
      if (target) {
        const hit = target;
        if (this.statsOf(hit).mirror && this.rng() < MIRROR_DEFLECT) {
          this.events.push({ type: 'deflect', row: hit.row, x: hit.x });
          continue;
        }
        this.withMul(s.src, () => {
        const stats = this.statsOf(hit);
        const armor = this.armorOf(hit);
        const shell = !!stats.shell;
        if (s.icicle) {
          if (this.lava(hit)) this.hurt(hit, ICICLE_LAVA_DAMAGE * this.iceMul, false, false, shell, false, true);
          else this.hurt(hit, ICICLE_DAMAGE * armor * this.iceMul, armor < 1, false, shell);
          this.chill(hit);
        } else if (s.ice) {
          const ice = this.iceDamage(hit, ICE_DAMAGE);
          this.hurt(hit, ice.damage, ice.armored, false, shell, false, ice.steam);
          this.chill(hit);
        } else if (s.boom) {
          if (this.isBug(hit, 'snowBeetle')) this.hurt(hit, SNOW_BLAST, false, false, false);
          else if (shell) this.hurt(hit, BOOM_SHOT_SHELL, false, false, true);
          else this.hurt(hit, BOOM_SHOT_SOFT * armor, armor < 1, false, false);
          this.splash(hit.row, hit.x, 0.65, BOOM_SHOT_SOFT * 0.4, BOOM_SHOT_SHELL * 0.4, hit.id);
        } else if (s.frostvolt) {
          if (this.lava(hit)) this.hurt(hit, ICE_LAVA_DAMAGE * this.iceMul, false, false, shell, false, true);
          else if (this.water(hit)) this.hurt(hit, FROST_VOLT_WATER, false, false, false, false, false, true, false);
          else this.hurt(hit, FROST_VOLT_DAMAGE * armor * this.iceMul, armor < 1, false, shell);
          this.chill(hit);
        } else if (s.slushacid) {
          if (this.lava(hit)) this.hurt(hit, ICE_LAVA_DAMAGE * this.iceMul, false, false, shell, false, true);
          else {
            const acid = this.acidDamage(hit, SLUSH_ACID_DAMAGE, SLUSH_ACID_SHELL, SLUSH_ACID_METAL);
            this.hurt(hit, acid.damage, acid.armored, false, acid.shell, false, false, false, acid.melt);
          }
          this.chill(hit);
        } else if (s.dual || (s.zap && s.acid)) {
          if (this.water(hit)) {
            const zap = this.zapDamage(hit, ZAP_DAMAGE, ZAP_WATER_DAMAGE);
            this.hurt(hit, zap.damage, zap.armored, false, zap.shell, false, false, true, false);
          } else {
            const acid = this.acidDamage(hit, ACID_SOFT, ACID_SHELL, ACID_METAL);
            this.hurt(hit, acid.damage, acid.armored, false, acid.shell, false, false, false, acid.melt);
          }
        } else if (s.volt) {
          const zap = this.zapDamage(hit, VOLT_CANNON_DAMAGE, VOLT_CANNON_WATER);
          this.hurt(hit, zap.damage, zap.armored, false, zap.shell, false, false, zap.zap || this.water(hit), false);
        } else if (s.acidblast) {
          const acid = this.acidDamage(hit, ACID_BLASTER_SOFT, ACID_BLASTER_SHELL, ACID_BLASTER_METAL);
          this.hurt(hit, acid.damage, acid.armored, false, acid.shell, false, false, false, acid.melt);
        } else if (s.zap) {
          if (hit.kind === 'ghostGnat') this.hurt(hit, GNAT_ZAP, false, false, false, false, false, true, false);
          else {
            const zap = this.zapDamage(hit, ZAP_DAMAGE, ZAP_WATER_DAMAGE);
            this.hurt(hit, zap.damage, zap.armored, false, zap.shell, false, false, zap.zap, false);
          }
        } else if (s.acid) {
          const acid = this.acidDamage(hit, ACID_SOFT, ACID_SHELL, ACID_METAL);
          this.hurt(hit, acid.damage, acid.armored, false, acid.shell, false, false, false, acid.melt);
        } else {
          const base = s.quill ? QUILL_DAMAGE : STUD_DAMAGE;
          const damage = s.missile ? (shell ? MISSILE_SHELL : MISSILE_SOFT * armor) : base * armor;
          this.hurt(hit, damage, !s.missile && armor < 1, !!s.missile, shell);
        }
        });
        continue;
      }
      if (s.x < COLS + 0.2) keep.push(s);
      else if (this.duo) this.hitHouse(s.row, this.houseShotDamage(s));
    }
    this.studs = keep;
    this.enemies = this.enemies.filter((e) => e.hp > 0);
  }

  private blockerFor(e: Enemy): Tower | null {
    const flying = this.flies(e);
    const c0 = Math.floor(e.x - 0.3);
    for (let c = Math.min(COLS - 1, c0 + 1); c >= Math.max(0, c0 - 1); c--) {
      const t = this.grid[e.row][c];
      if (!t || isFloorKind(t.kind)) continue;
      if (e.burrowId === t.id) continue;
      if (isTrickKind(t.kind) && t.disguised && !this.seesThrough(e) && e.kind !== 'ramRhino') continue;
      if (flying && !isFlyerSnag(t.kind)) continue;
      if (e.x > c + 0.5 && e.x - 0.3 <= c + 0.95) return t;
    }
    return null;
  }

  /** Sticky Barricade gums critters in the next squares and the lanes beside it. */
  private nearSticky(e: Enemy) {
    if (this.flies(e)) return false;
    const col = Math.floor(e.x);
    for (const dc of [-1, 0, 1]) {
      const c = col + dc;
      if (c < 0 || c >= COLS) continue;
      const t = this.grid[e.row][c];
      if (t?.kind === 'sticky' && Math.abs(e.x - (c + 0.5)) < 1.15) return true;
    }
    for (const dr of [-1, 1]) {
      const r = e.row + dr;
      if (r < 0 || r >= ROWS) continue;
      if (col < 0 || col >= COLS) continue;
      const t = this.grid[r][col];
      if (t?.kind === 'sticky' && Math.abs(e.x - (col + 0.5)) < 0.7) return true;
    }
    return false;
  }

  private glueImmune(e: Enemy) {
    return this.isBug(e, 'beetle') && this.level.powers.beetleGlueImmune;
  }

  private standingTrap(e: Enemy): Tower | null {
    if (this.flies(e)) return null;
    const col = Math.floor(e.x);
    if (col < 0 || col >= COLS) return null;
    const t = this.grid[e.row][col];
    if (!t || !isTrapKind(t.kind)) return null;
    if (Math.abs(e.x - (col + 0.5)) >= 0.45) return null;
    return t;
  }

  private standingFloor(e: Enemy): Tower | null {
    if (this.flies(e)) return null;
    const col = Math.floor(e.x);
    if (col < 0 || col >= COLS) return null;
    const t = this.grid[e.row][col];
    if (!t || !isFloorKind(t.kind)) return null;
    if (Math.abs(e.x - (col + 0.5)) >= 0.45) return null;
    return t;
  }

  private canHop(e: Enemy, blocker: Tower) {
    if (e.kind === 'pogo' || this.isBug(e, 'flea') || this.isBug(e, 'hopper')) return true;
    return this.isBug(e, 'roller') && this.level.powers.rollerHopsWalls && blocker.kind === 'wall';
  }

  private beginHop(e: Enemy) {
    const dur =
      e.kind === 'pogo' ? POGO_HOP_DUR : this.isBug(e, 'flea') ? FLEA_HOP_DUR : this.isBug(e, 'hopper') ? HOPPER_HOP_DUR : HOP_DUR;
    e.hopT = dur;
    e.hopMax = dur;
    e.eating = false;
    this.events.push({ type: 'hop', row: e.row, x: e.x, kind: e.kind });
  }

  private hopSpeed(e: Enemy) {
    const dist =
      e.kind === 'pogo' ? POGO_HOP_DIST : this.isBug(e, 'flea') ? FLEA_HOP_DIST : this.isBug(e, 'hopper') ? HOPPER_HOP_DIST : HOP_DIST;
    const dur =
      e.kind === 'pogo' ? POGO_HOP_DUR : this.isBug(e, 'flea') ? FLEA_HOP_DUR : this.isBug(e, 'hopper') ? HOPPER_HOP_DUR : HOP_DUR;
    return dist / dur;
  }

  private zapAround(t: Tower) {
    const cx = t.col + 0.5;
    for (const e of this.enemies) {
      if (e.hp <= 0) continue;
      if (Math.abs(e.row - t.row) > 1) continue;
      if (Math.abs(e.x - cx) > THUNDER_TRICK_AOE) continue;
      if (e.row !== t.row && Math.abs(e.x - cx) > THUNDER_TRICK_AOE * 0.75) continue;
      const stats = this.statsOf(e);
      if (stats.water) this.hurt(e, THUNDER_TRICK_WATER, false, false, !!stats.shell, false, false, true, false);
      else if (stats.shell) this.hurt(e, THUNDER_TRICK_SHELL, false, false, true, false, false, true, false);
      else this.hurt(e, THUNDER_TRICK_SOFT * this.armorOf(e), this.armorOf(e) < 1, false, false, false, false, true, false);
    }
    this.events.push({ type: 'zap', row: t.row, col: t.col });
  }

  private splash(row: number, x: number, radius: number, soft: number, shellDmg: number, skipId?: number) {
    for (const e of this.enemies) {
      if (e.hp <= 0 || e.id === skipId) continue;
      if (e.row !== row && Math.abs(e.row - row) > 0) {
        if (Math.abs(e.row - row) > 1) continue;
      }
      if (Math.abs(e.x - x) > radius) continue;
      if (e.row !== row && Math.abs(e.x - x) > radius * 0.7) continue;
      const stats = this.statsOf(e);
      if (stats.shell) this.hurt(e, shellDmg, false, false, true);
      else this.hurt(e, soft * this.armorOf(e), this.armorOf(e) < 1, false, false);
    }
  }

  private explodeMine(t: Tower) {
    this.withMul(t.kind, () => this.detonateMine(t));
  }

  private detonateMine(t: Tower) {
    const kind = t.kind;
    const aoe =
      kind === 'megablaster'
        ? MEGA_BLAST_AOE
        : kind === 'stickybomb'
          ? STICKY_BOMB_AOE
          : kind === 'blastwall'
            ? BLAST_WALL_AOE
            : kind === 'hazardfloor'
              ? HAZARD_FLOOR_AOE
              : kind === 'surpriseparty'
                ? 1.2
                : BLAST_AOE;
    const soft =
      kind === 'megablaster'
        ? MEGA_BLAST_SOFT
        : kind === 'blastwall'
          ? BLAST_WALL_SOFT
          : kind === 'hazardfloor'
            ? HAZARD_FLOOR_SOFT
            : kind === 'surpriseparty'
              ? SURPRISE_PARTY_SOFT
              : BLAST_SOFT;
    const shellDmg =
      kind === 'megablaster'
        ? MEGA_BLAST_SHELL
        : kind === 'blastwall'
          ? BLAST_WALL_SHELL
          : kind === 'hazardfloor'
            ? HAZARD_FLOOR_SHELL
            : kind === 'surpriseparty'
              ? SURPRISE_PARTY_SHELL
              : BLAST_SHELL;
    this.events.push({ type: 'kaboom', row: t.row, col: t.col });
    for (const e of this.enemies) {
      if (e.hp <= 0) continue;
      if (Math.abs(e.row - t.row) > 1) continue;
      const dist = Math.abs(e.x - (t.col + 0.5));
      if (dist > aoe) continue;
      if (e.row !== t.row && dist > aoe * 0.7) continue;
      const stats = this.statsOf(e);
      if (this.isBug(e, 'snowBeetle') && isBlasterKind(kind)) {
        this.hurt(e, SNOW_BLAST, false, false, false);
        continue;
      }
      if (kind === 'cryomine' && stats.lava) {
        this.hurt(e, CRYO_MINE_LAVA, false, false, false, false, true);
        this.chill(e);
      } else if (kind === 'empmine') {
        if (stats.water) this.hurt(e, EMP_MINE_WATER, false, false, false, false, false, true, false);
        else if (stats.shell) this.hurt(e, EMP_MINE_SHELL, false, false, true);
        else this.hurt(e, EMP_MINE_SOFT * this.armorOf(e), this.armorOf(e) < 1, false, false);
      } else if (kind === 'meltbomb') {
        if (stats.metal) this.hurt(e, MELT_BOMB_METAL, false, false, true, false, false, false, true);
        else if (stats.shell) this.hurt(e, MELT_BOMB_SHELL, false, false, true);
        else this.hurt(e, MELT_BOMB_SOFT * this.armorOf(e), this.armorOf(e) < 1, false, false);
      } else if (stats.shell) {
        this.hurt(e, shellDmg, false, false, true);
      } else {
        this.hurt(e, soft * this.armorOf(e), this.armorOf(e) < 1, false, false);
      }
      if (kind === 'cryomine') this.chill(e);
    }
    if (kind === 'jackpotmine') {
      const payout = jackpotAmount(this.upgrades);
      this.bricks += payout;
      this.events.push({ type: 'gather', row: t.row, col: t.col, amount: payout });
    }
    this.grid[t.row][t.col] = null;
  }

  private nearSnare(e: Enemy) {
    if (this.flies(e)) return false;
    const col = Math.floor(e.x);
    for (const dc of [-1, 0, 1]) {
      const c = col + dc;
      if (c < 0 || c >= COLS) continue;
      const t = this.grid[e.row][c];
      if (t?.kind === 'snarespring' && Math.abs(e.x - (c + 0.5)) < 1.15) return true;
    }
    return false;
  }

  private onHurt(target: Enemy) {
    if (this.statsOf(target).rocket) {
      target.rage = Math.min(ROCKET_RAGE_CAP, target.rage + ROCKET_RAGE_STEP);
    }
    if (target.kind === 'bumble' && !target.buzzed) {
      target.buzzed = true;
      target.buzzT = BUMBLE_ZIP_DUR;
      this.events.push({ type: 'buzz', row: target.row, x: target.x });
    }
    if (target.kind === 'stink') this.stinkPuff(target);
    if (target.kind === 'magmaQueen') this.queenSpawn(target);
    if (this.isBug(target, 'shellSnail') && target.hideT <= 0) {
      target.hideT = SNAIL_HIDE;
      this.events.push({ type: 'hide', row: target.row, x: target.x });
    }
  }

  private queenSpawn(e: Enemy) {
    const ratio = e.hp / e.maxHp;
    const drop = (flag: 'spawned60' | 'spawned30') => {
      if (e[flag]) return;
      e[flag] = true;
      this.events.push({ type: 'spawn', row: e.row, x: e.x });
      const rows = [e.row, Math.max(0, e.row - 1), Math.min(ROWS - 1, e.row + 1)];
      this.spawn('leech', rows[0], Math.min(COLS + 0.2, e.x + 0.35));
      this.spawn('leech', rows[1] === rows[0] ? rows[2] : rows[1], Math.min(COLS + 0.2, e.x + 0.55));
    };
    if (ratio <= 0.6) drop('spawned60');
    if (ratio <= 0.3) drop('spawned30');
  }

  private stinkPuff(e: Enemy) {
    this.events.push({ type: 'puff', row: e.row, x: e.x });
    let nearest: Tower | null = null;
    let best = Infinity;
    for (const t of this.towers()) {
      if (t.row !== e.row || isFloorKind(t.kind)) continue;
      const tx = t.col + 0.5;
      if (tx >= e.x) continue;
      const dist = e.x - tx;
      if (dist < best) {
        best = dist;
        nearest = t;
      }
    }
    if (nearest) nearest.stinkT = Math.max(nearest.stinkT, STINK_DUR);
  }

  private spikeFloorDps(kind: Tower['kind'], e?: Enemy) {
    if (kind === 'hazardfloor') return HAZARD_FLOOR_DPS;
    if (kind === 'frozenrazor') return FROZEN_RAZOR_DPS;
    if (kind === 'spikepit') return SPIKE_PIT_DPS;
    if (kind === 'megaspikes') return MEGA_SPIKES_DPS;
    if (kind === 'razorgoo') return RAZOR_GOO_DPS;
    if (kind === 'spikebrick' || kind === 'spikemint' || kind === 'spiketrick') return SPIKE_BRICK_DPS;
    if (kind === 'shrapnelmine') return SPIKE_BRICK_DPS;
    if (kind === 'voltspikes') return e && this.water(e) ? VOLT_SPIKES_WATER_DPS : VOLT_SPIKES_DPS;
    if (kind === 'acidspikes') {
      if (e && this.metal(e)) return ACID_SPIKES_METAL_DPS;
      if (e && this.statsOf(e).shell) return ACID_SPIKES_SHELL_DPS;
      return ACID_SPIKES_DPS;
    }
    return 0;
  }

  private spikeTick(e: Enemy, dps: number, dt: number) {
    if (dps <= 0) return;
    e.hp -= dps * this.hitMul * dt;
    e.hitT = Math.max(e.hitT, 0.1);
    if (!e.spiked) {
      e.spiked = true;
      this.events.push({ type: 'poke', row: e.row, x: e.x });
      this.onHurt(e);
    }
    if (this.barbed) e.slowT = Math.max(e.slowT, BARBED_SLOW_DUR);
  }

  private zapTick(e: Enemy, dps: number, waterDps: number, dt: number) {
    const amount = (this.water(e) ? waterDps : dps) * this.hitMul * dt;
    e.hp -= amount;
    e.hitT = Math.max(e.hitT, 0.1);
  }

  private acidTick(e: Enemy, soft: number, shellDps: number, metalDps: number, dt: number) {
    const amount = (this.isBug(e, 'glueSlug') ? SLUG_ACID : this.metal(e) ? metalDps : this.statsOf(e).shell ? shellDps : soft) * this.hitMul * dt;
    e.hp -= amount;
    e.hitT = Math.max(e.hitT, 0.1);
  }

  private payKill(target: Enemy, reward: number) {
    this.bricks += reward;
    this.events.push({ type: 'kill', row: target.row, x: target.x, reward, kind: target.kind });
    if (isBossKind(target.kind)) {
      this.bricks += BOSS_KILL_BONUS;
      this.events.push({ type: 'bossDown', reward: BOSS_KILL_BONUS });
    }
    if (target.kind === 'splitMite') {
      this.events.push({ type: 'split', row: target.row, x: target.x });
      this.spawn('miniMite', target.row, Math.min(COLS + 0.15, target.x + 0.18));
      this.spawn('miniMite', target.row, Math.max(0.2, target.x - 0.12));
    }
    this.releaseBugEffects(target);
  }

  private releaseBugEffects(e: Enemy) {
    if (e.freezeId >= 0) {
      const frozen = this.towers().find((tw) => tw.id === e.freezeId);
      if (frozen) frozen.freezeT = 0;
      e.freezeId = -1;
      e.froze = false;
    }
    if (e.webId >= 0) {
      const wrapped = this.towers().find((tw) => tw.id === e.webId);
      if (wrapped) wrapped.webT = 0;
      e.webId = -1;
      e.webbed = false;
    }
  }

  private explodeBombBeetle(e: Enemy, blocker: Tower) {
    e.boomed = true;
    this.events.push({ type: 'boomblast', row: e.row, x: e.x });
    const hurtTower = (tw: Tower, amount: number) => {
      if (!Number.isFinite(tw.hp)) return;
      tw.hp -= amount;
      tw.hitT = 0.2;
      if (tw.hp <= 0) {
        if (tw.kind === 'blastwall') this.explodeMine(tw);
        else {
          this.grid[tw.row][tw.col] = null;
          this.clearTowerEffects(tw.id);
          this.events.push({ type: 'crunch', row: tw.row, col: tw.col });
        }
      }
    };
    hurtTower(blocker, BOMB_BEETLE_BLAST);
    for (let dr = -1; dr <= 1; dr++) {
      for (let dc = -1; dc <= 1; dc++) {
        if (dr === 0 && dc === 0) continue;
        const r = blocker.row + dr;
        const c = blocker.col + dc;
        if (r < 0 || r >= ROWS || c < 0 || c >= COLS) continue;
        const tw = this.grid[r][c];
        if (tw) hurtTower(tw, BOMB_BEETLE_SPLASH);
      }
    }
    e.hp = 0;
    this.payKill(e, this.statsOf(e).reward);
  }

  private kingSummon(e: Enemy) {
    if (e.kind !== 'bugKing' || e.hp <= 0) return;
    if (e.summons >= KING_SUMMON_CAP) return;
    if (e.summonT > 0) return;
    e.summonT = KING_SUMMON_EVERY;
    e.summons += 1;
    this.events.push({ type: 'spawn', row: e.row, x: e.x });
    this.spawn('miniMite', e.row, Math.min(COLS + 0.2, e.x + 0.4));
  }

  private frostTick(e: Enemy, dps: number, lavaDps: number, dt: number) {
    const lava = this.lava(e);
    const amount = (lava ? lavaDps : dps) * this.iceMul * this.hitMul * dt;
    e.hp -= amount;
    e.hitT = Math.max(e.hitT, 0.1);
    if (!e.frosted) {
      e.frosted = true;
      this.events.push({
        type: 'hit',
        row: e.row,
        x: e.x,
        armored: false,
        missile: false,
        shell: false,
        steam: lava,
      });
    }
  }

  private speedMul(e: Enemy) {
    let mul = 1;
    if (e.slowT > 0) {
      const trap = this.standingTrap(e);
      const glued = trap || this.nearSticky(e) || this.nearSnare(e);
      mul = Math.min(
        mul,
        trap?.kind === 'permafrost'
          ? Math.max(0.14, PERMAFROST_SLOW - 0.03 * (this.upgrades.trap - 1 + this.upgrades.ice - 1) / 2)
          : glued
            ? trap
              ? trapSlow(trap.kind, this.upgrades)
              : trapSlow('trap', this.upgrades)
            : this.barbed
              ? BARBED_SLOW
              : GLUE_SLOW,
      );
    }
    if (e.chillT > 0) mul = Math.min(mul, ICE_CHILL);
    if (e.holdT > 0) return 0;
    if (this.glowBoost(e)) mul *= GLOW_SPEED;
    return mul;
  }

  private glowBoost(e: Enemy) {
    for (const worm of this.enemies) {
      if (!this.isBug(worm, 'glowWorm') || worm.hp <= 0 || worm.chillT > 0) continue;
      if (Math.abs(worm.row - e.row) > 1) continue;
      if (Math.abs(worm.x - e.x) > GLOW_RANGE) continue;
      return true;
    }
    return false;
  }

  private updateEnemies(dt: number) {
    const keep: Enemy[] = [];
    for (const e of this.enemies) {
      const stats = this.statsOf(e);
      e.age += dt;
      e.hitT = Math.max(0, e.hitT - dt);
      e.slowT = Math.max(0, e.slowT - dt);
      e.chillT = Math.max(0, e.chillT - dt);
      e.buzzT = Math.max(0, e.buzzT - dt);
      e.swoopT = Math.max(0, e.swoopT - dt);
      e.swoopCd = Math.max(0, e.swoopCd - dt);
      e.holdT = Math.max(0, e.holdT - dt);
      e.healT = Math.max(0, e.healT - dt);
      e.slugHealT = Math.max(0, e.slugHealT - dt);
      e.hideT = Math.max(0, e.hideT - dt);
      e.healing = false;
      if (this.isBug(e, 'smokeBug') && e.hp > 0) {
        e.smokeT = Math.max(0, e.smokeT - dt);
        if (e.smokeT <= 0) {
          e.smokeT = SMOKE_EVERY;
          this.smokeRow[e.row] = Math.max(this.smokeRow[e.row], SMOKE_DUR);
          this.events.push({ type: 'smoke', row: e.row, x: e.x });
        }
      }
      if (this.isBug(e, 'glowWorm') && e.hp > 0 && e.chillT <= 0 && Math.floor(e.age * 2) !== Math.floor((e.age - dt) * 2)) {
        this.events.push({ type: 'glow', row: e.row, x: e.x });
      }
      if (this.isBug(e, 'dizzyDragonfly') && e.hp > 0 && e.slowT <= 0 && e.holdT <= 0 && e.hopT <= 0) {
        e.zigT = Math.max(0, e.zigT - dt);
        if (e.zigT <= 0) {
          e.zigT = DRAGONFLY_ZIG;
          const next = e.row + e.zigDir;
          if (next < 0 || next >= ROWS) e.zigDir *= -1;
          const dest = e.row + e.zigDir;
          if (dest >= 0 && dest < ROWS) {
            e.row = dest;
            this.events.push({ type: 'zigzag', row: e.row, x: e.x });
          }
          e.zigDir *= -1;
        }
      }
      if (e.kind === 'ghostGnat') {
        e.fadeT = Math.max(0, e.fadeT - dt);
        if (e.fadeT <= 0) {
          e.faded = !e.faded;
          e.fadeT = e.faded ? GNAT_FADE : GNAT_SHOW;
          if (e.faded) this.events.push({ type: 'fade', row: e.row, x: e.x });
        }
      }
      if (e.kind === 'bugKing' && e.hp > 0) {
        e.summonT = Math.max(0, e.summonT - dt);
        this.kingSummon(e);
      }
      if (e.freezeId >= 0) {
        const frozen = this.towers().find((tw) => tw.id === e.freezeId);
        if (!frozen) {
          e.freezeId = -1;
          e.froze = false;
        }
      }
      if (e.webId >= 0) {
        const wrapped = this.towers().find((tw) => tw.id === e.webId);
        if (!wrapped) {
          e.webId = -1;
          e.webbed = false;
        }
      }
      if (this.statsOf(e).medic && e.healT <= 0 && e.hp > 0) {
        e.healT = MEDIC_HEAL_EVERY;
        let healed = false;
        for (const other of this.enemies) {
          if (other.hp <= 0 || other.id === e.id) continue;
          if (Math.abs(other.row - e.row) > 1) continue;
          if (Math.abs(other.x - e.x) > MEDIC_HEAL_RANGE) continue;
          if (other.hp >= other.maxHp) continue;
          other.hp = Math.min(other.maxHp, other.hp + MEDIC_HEAL);
          healed = true;
        }
        if (healed) this.events.push({ type: 'heal', row: e.row, x: e.x });
      }
      if (this.statsOf(e).burrow && e.burrowId >= 0) {
        const under = this.towers().find((tw) => tw.id === e.burrowId);
        if (!under || e.x < under.col - 0.15) e.burrowId = -1;
      }
      if (e.kind === 'skyHornet' && e.swoopCd <= 0 && e.swoopT <= 0 && e.hopT <= 0) {
        e.swoopT = 0.55;
        e.swoopCd = 2.4;
        this.events.push({ type: 'swoop', row: e.row, x: e.x });
      }

      if (e.hopT > 0) {
        e.hopT = Math.max(0, e.hopT - dt);
        e.eating = false;
        e.x -= this.hopSpeed(e) * dt;
      } else if (e.reviveT > 0) {
        e.reviveT = Math.max(0, e.reviveT - dt);
        e.eating = false;
      } else {
        const trap = this.standingTrap(e);
        const floor = this.standingFloor(e);
        if (trap && this.glueImmune(e) && trap.kind === 'trap') {
          const col = Math.floor(e.x);
          if (e.shrugCol !== col) {
            e.shrugCol = col;
            this.events.push({ type: 'shrug', row: e.row, x: e.x });
          }
        } else if ((trap || this.nearSticky(e) || this.nearSnare(e)) && !this.glueImmune(e)) {
          e.slowT = GLUE_LINGER;
        }
        if (
          floor &&
          isMineKind(floor.kind) &&
          !((floor.kind === 'trickbomb' || floor.kind === 'surpriseparty') && floor.disguised && !this.seesThrough(e))
        ) {
          floor.mineT += dt;
          const arm =
            floor.kind === 'shrapnelmine' || floor.kind === 'hazardfloor'
              ? SHRAPNEL_POKE_DUR
              : floor.kind === 'stickybomb'
                ? STICKY_BOMB_ARM
                : 0;
          if (floor.mineT >= arm) this.explodeMine(floor);
        }
        if (trap?.kind === 'permafrost') {
          if (!this.glueImmune(e) && !this.flies(e)) e.slowT = Math.max(e.slowT, GLUE_LINGER);
          this.withMul(trap.kind, () => this.frostTick(e, PERMAFROST_DPS, PERMAFROST_LAVA_DPS, dt));
        } else if (trap?.kind === 'frozenrazor') {
          if (!this.glueImmune(e) && !this.flies(e)) e.slowT = Math.max(e.slowT, GLUE_LINGER);
          this.chill(e);
          this.withMul(trap.kind, () => this.frostTick(e, FROZEN_RAZOR_DPS * 0.35, FROZEN_RAZOR_LAVA_DPS, dt));
        } else if (trap?.kind === 'staticglue') {
          if (!this.glueImmune(e) && !this.flies(e)) e.slowT = Math.max(e.slowT, GLUE_LINGER);
          this.withMul(trap.kind, () => this.zapTick(e, STATIC_GLUE_DPS, STATIC_GLUE_WATER_DPS, dt));
        } else if (trap?.kind === 'acidpuddle') {
          if (!this.glueImmune(e) && !this.flies(e)) e.slowT = Math.max(e.slowT, GLUE_LINGER);
          this.withMul(trap.kind, () => this.acidTick(e, ACID_PUDDLE_DPS, ACID_PUDDLE_SHELL_DPS, ACID_PUDDLE_METAL_DPS, dt));
        } else if (trap?.kind === 'trap') {
          const chip = trapChipDps('trap', this.upgrades);
          if (chip > 0 && !this.glueImmune(e) && !this.flies(e)) {
            e.hp -= chip * dt;
            e.hitT = Math.max(e.hitT, 0.1);
          }
          e.frosted = false;
        } else if (!trap) {
          e.frosted = false;
        }
        if (floor && isSpikeFloor(floor.kind)) {
          this.withMul(floor.kind, () => this.spikeTick(e, this.spikeFloorDps(floor.kind, e), dt));
        } else e.spiked = false;
        if (this.isBug(e, 'glueSlug') && trap && e.slugHealT <= 0 && e.hp > 0 && e.hp < e.maxHp) {
          e.hp = Math.min(e.maxHp, e.hp + SLUG_HEAL);
          e.slugHealT = SLUG_HEAL_EVERY;
          e.healing = true;
          this.events.push({ type: 'slugheal', row: e.row, x: e.x });
        }
        const blocker = this.blockerFor(e);
        if (blocker && this.isBug(e, 'bombBeetle') && !e.boomed) {
          this.explodeBombBeetle(e, blocker);
          continue;
        }
        if (blocker && this.statsOf(e).burrow && !e.burrowed) {
          e.burrowed = true;
          e.burrowId = blocker.id;
          e.eating = false;
          this.events.push({ type: 'burrow', row: e.row, x: e.x });
        } else if (blocker && this.canHop(e, blocker)) {
          this.beginHop(e);
          e.poked = false;
        } else {
          e.eating = !!blocker;
          if (blocker) {
            if (e.kind === 'sapBeetle' && !e.zapped && !isFloorKind(blocker.kind)) {
              e.zapped = true;
              blocker.zapT = SAP_ZAP_DUR;
              this.events.push({ type: 'zap', row: blocker.row, col: blocker.col });
            }
            if (this.isBug(e, 'snowBeetle') && blocker.freezeT <= 0 && !isFloorKind(blocker.kind)) {
              e.froze = true;
              e.freezeId = blocker.id;
              blocker.freezeT = SNOW_FREEZE_DUR;
              this.events.push({ type: 'freeze', row: blocker.row, col: blocker.col });
            }
            if (this.isBug(e, 'webSpider') && blocker.webT <= 0 && !isFloorKind(blocker.kind)) {
              e.webbed = true;
              e.webId = blocker.id;
              blocker.webT = WEB_DUR;
              this.events.push({ type: 'web', row: blocker.row, col: blocker.col });
            }
            if (this.isBug(e, 'ramRhino') && e.charging && !e.charged) {
              e.charging = false;
              e.charged = true;
              if (isTrickKind(blocker.kind)) {
                this.events.push({ type: 'tricked', row: blocker.row, col: blocker.col, x: e.x });
              } else {
                blocker.hp -= RHINO_SMASH;
                blocker.hitT = 0.2;
                this.events.push({ type: 'smash', row: blocker.row, col: blocker.col });
                if (blocker.hp <= 0) {
                  if (blocker.kind === 'blastwall') this.explodeMine(blocker);
                  else {
                    this.grid[blocker.row][blocker.col] = null;
                    this.clearTowerEffects(blocker.id);
                    this.events.push({ type: 'crunch', row: blocker.row, col: blocker.col });
                  }
                }
              }
            }
            if (!this.grid[blocker.row][blocker.col]) continue;
            const crush = e.kind === 'kingCrab' ? 2.15 : 1;
            const chew = this.isBug(e, 'termite') ? Math.max(stats.dps, TERMITE_DPS) : stats.dps;
            blocker.hp -= chew * crush * dt;
            blocker.hitT = 0.12;
            if (e.kind === 'kingCrab') {
              this.crushToast -= dt;
              if (this.crushToast <= 0) {
                this.crushToast = 1.1;
                this.events.push({ type: 'crush', row: blocker.row, col: blocker.col });
              }
            }
            if (e.kind === 'thief') {
              e.stealT -= dt;
              if (e.stealT <= 0) {
                const stolen = Math.min(THIEF_STEAL, this.bricks);
                this.bricks -= stolen;
                e.stealT = THIEF_STEAL_EVERY;
                if (stolen > 0) this.events.push({ type: 'yoink', row: e.row, x: e.x, amount: stolen });
              }
            }
            if (blocker.kind === 'spike' || blocker.kind === 'thornfort' || blocker.kind === 'spikespring' || blocker.kind === 'bouncerfort' || blocker.kind === 'megafortress') {
              e.hp -= (blocker.kind === 'megafortress' ? MEGA_FORTRESS_DPS : blocker.kind === 'thornfort' || blocker.kind === 'spikespring' || blocker.kind === 'bouncerfort' ? THORN_FORT_DPS : SPIKE_DPS) * this.dmgMul(blocker.kind) * dt;
              e.hitT = Math.max(e.hitT, 0.1);
              if (this.barbed) e.slowT = Math.max(e.slowT, BARBED_SLOW_DUR);
              if (!e.poked) {
                e.poked = true;
                this.events.push({ type: 'stab', row: e.row, x: e.x });
                this.onHurt(e);
              }
            } else {
              e.poked = false;
            }
            if (blocker.kind === 'glacier') {
              this.chill(e);
              this.withMul(blocker.kind, () => this.frostTick(e, GLACIER_DPS, GLACIER_LAVA_DPS, dt));
            }
            if (blocker.kind === 'shockwall') this.withMul(blocker.kind, () => this.zapTick(e, SHOCK_WALL_DPS, SHOCK_WALL_WATER_DPS, dt));
            if (blocker.kind === 'acidwall') this.withMul(blocker.kind, () => this.acidTick(e, ACID_WALL_DPS, ACID_WALL_SHELL_DPS, ACID_WALL_METAL_DPS, dt));
            if (blocker.hp <= 0) {
              if (blocker.kind === 'blastwall') this.explodeMine(blocker);
              else {
                this.grid[blocker.row][blocker.col] = null;
                this.clearTowerEffects(blocker.id);
                this.events.push({ type: 'crunch', row: blocker.row, col: blocker.col });
              }
            }
          } else {
            e.poked = false;
            e.zapped = false;
            const zip = e.buzzT > 0 ? BUMBLE_ZIP : 1;
            const swoop = e.swoopT > 0 ? 1.85 : 1;
            const charge = this.isBug(e, 'ramRhino') && e.charging ? RHINO_CHARGE : 1;
            e.x -= stats.speed * e.rage * zip * swoop * charge * this.speedMul(e) * dt;
          }
        }
      }

      if (e.kind === 'magmaQueen' && e.hp > 0) this.queenSpawn(e);

      if (e.hp <= 0) {
        if (!this.tryRevive(e)) {
          this.payKill(e, stats.reward);
          continue;
        }
      }

      if (e.x < -0.4) {
        this.lives--;
        this.events.push({ type: 'leak', row: e.row });
        if (this.lives <= 0) {
          this.lives = 0;
          this.phase = 'lost';
        }
        continue;
      }
      keep.push(e);
    }
    this.enemies = keep;
  }

  private resetIdleMines() {
    for (const t of this.towers()) {
      if (!isMineKind(t.kind) || t.mineT <= 0) continue;
      const occupied = this.enemies.some(
        (e) => e.hp > 0 && !this.flies(e) && e.row === t.row && Math.floor(e.x) === t.col && Math.abs(e.x - (t.col + 0.5)) < 0.45,
      );
      if (!occupied) t.mineT = 0;
    }
  }


  statsOf(e: Enemy) {
    if (!e.combo) return this.statsFor(e.kind);
    const combo = comboById(e.combo);
    if (!combo) return this.statsFor(e.kind);
    const a = ENEMIES[combo.a];
    const b = ENEMIES[combo.b];
    const hp = Math.round(((a.hp + b.hp) / 2) * 1.15 * (this.battle ? BATTLE_HP_MUL * (COMBO_HP_MUL[combo.id] ?? 1) : 1));
    const speed = Math.max(a.speed, b.speed) * (this.battle ? BATTLE_SPEED_MUL : 1);
    return {
      ...a,
      ...b,
      label: combo.name,
      hp,
      speed,
      dps: Math.max(a.dps, b.dps),
      armor: Math.min(a.armor, b.armor),
      shell: !!(a.shell || b.shell),
      flying: !!(a.flying || b.flying),
      highFly: !!(a.highFly || b.highFly),
      lava: !!(a.lava || b.lava),
      water: !!(a.water || b.water),
      metal: !!(a.metal || b.metal),
      bubble: !!(a.bubble || b.bubble),
      burrow: !!(a.burrow || b.burrow),
      medic: !!(a.medic || b.medic),
      mirror: !!(a.mirror || b.mirror),
      freeze: !!(a.freeze || b.freeze),
      web: !!(a.web || b.web),
      glueHeal: !!(a.glueHeal || b.glueHeal),
      charge: !!(a.charge || b.charge),
      termite: !!(a.termite || b.termite),
      smoke: !!(a.smoke || b.smoke),
      balloon: !!(a.balloon || b.balloon),
      bomb: !!(a.bomb || b.bomb),
      zigzag: !!(a.zigzag || b.zigzag),
      snail: !!(a.snail || b.snail),
      glow: !!(a.glow || b.glow),
      reward: 0,
      blurb: combo.does,
    };
  }

  isBug(e: Enemy, kind: EnemyKind) {
    if (e.kind === kind) return true;
    if (!e.combo) return false;
    const combo = comboById(e.combo);
    return !!combo && (combo.a === kind || combo.b === kind);
  }

  beginBattle() {
    this.battle = true;
    this.team = false;
    this.battleTurn = 'lego';
    this.plan = [];
    this.bricks = BATTLE_BUDGET;
    this.bugPoints = BATTLE_BUDGET;
    this.lives = 3;
    this.phase = 'ready';
    this.enemies = [];
    this.spawns = [];
  }

  finishLegoTurn() {
    if (!this.battle || this.battleTurn !== 'lego') return;
    this.battleTurn = 'bug';
  }

  battleBugCost(kind: EnemyKind) {
    return bossCost(kind) ?? duoBugCost(kind);
  }

  placeBattleBug(kind: EnemyKind, row: number, col: number): 'ok' | 'points' | 'side' | 'combo' | 'boss' | 'full' {
    if (!this.battle || this.battleTurn !== 'bug') return 'side';
    if (row < 0 || row >= ROWS || col < LEGO_COLS || col >= COLS) return 'side';
    const boss = isBattleBoss(kind);
    if (!boss && !isDuoBug(kind)) return 'side';
    const here = this.plan.find((p) => p.row === row && p.col === col);
    if (!here) {
      const cost = this.battleBugCost(kind);
      if (this.bugPoints < cost) return 'points';
      if (boss && this.plan.some((p) => isBattleBoss(p.kind) && !p.combo)) return 'boss';
      this.bugPoints -= cost;
      this.plan.push({ row, col, kind, combo: null, paid: cost });
      return 'ok';
    }
    if (here.combo || isBattleBoss(here.kind) || boss) return 'full';
    const combo = comboFor(here.kind, kind);
    if (!combo) return 'combo';
    const extra = combo.cost - here.paid;
    if (this.bugPoints < extra) return 'points';
    this.bugPoints -= extra;
    here.combo = combo.id;
    here.kind = combo.base;
    here.paid = combo.cost;
    return 'ok';
  }

  startBattleFight() {
    if (!this.battle || this.battleTurn !== 'bug') return;
    this.battleTurn = 'fight';
    this.phase = 'wave';
    this.waveTime = 0;
    for (const spot of this.plan) {
      const enemy = this.spawn(spot.kind, spot.row, spot.col + 0.5, { combo: spot.combo });
      if (spot.combo) {
        const stats = this.statsOf(enemy);
        enemy.hp = stats.hp;
        enemy.maxHp = stats.hp;
        enemy.bubbleHits = stats.bubble ? BUBBLE_HITS : 0;
        enemy.healT = stats.medic ? MEDIC_HEAL_EVERY : 0;
        enemy.slugHealT = stats.glueHeal ? SLUG_HEAL_EVERY : 0;
        enemy.charging = !!stats.charge;
        enemy.smokeT = stats.smoke ? 0.8 : 0;
        enemy.zigT = stats.zigzag ? 1.2 : 0;
      }
    }
  }

  beginTeam(level: TeamLevel) {
    this.team = true;
    this.battle = false;
    this.teamLevel = level;
    this.bricks = TEAM_START_P1;
    this.p2Bricks = TEAM_START_P2;
    this.lives = 3;
    this.phase = 'ready';
    this.waveIndex = 0;
    this.enemies = [];
    this.spawns = [];
  }

  placeTeam(player: 1 | 2, kind: TowerKind, row: number, col: number): PlaceCheck {
    if (!this.team) return 'blocked';
    if (player === 1 && row > 2) return 'side';
    if (player === 2 && row < 3) return 'side';
    const pile = player === 1 ? this.bricks : this.p2Bricks;
    const saved = this.bricks;
    this.bricks = pile;
    const result = this.place(kind, row, col);
    if (player === 1) this.bricks = this.bricks;
    else {
      this.p2Bricks = this.bricks;
      this.bricks = saved;
    }
    return result;
  }

  giftTeam(from: 1 | 2): boolean {
    if (!this.team) return false;
    if (from === 1) {
      if (this.bricks < TEAM_GIFT) return false;
      this.bricks -= TEAM_GIFT;
      this.p2Bricks += TEAM_GIFT;
      return true;
    }
    if (this.p2Bricks < TEAM_GIFT) return false;
    this.p2Bricks -= TEAM_GIFT;
    this.bricks += TEAM_GIFT;
    return true;
  }

  startTeamWave() {
    if (!this.team) return;
    if (this.phase !== 'ready' && this.phase !== 'intermission') return;
    const waves = TEAM_WAVES[this.teamLevel];
    if (this.waveIndex >= waves.length) return;
    this.spawns = waves[this.waveIndex].map((s) => ({ ...s }));
    this.phase = 'wave';
    this.waveTime = 0;
    this.events.push({ type: 'waveStart', wave: this.waveIndex });
  }

  drainEvents(): GameEvent[] {
    const ev = this.events;
    this.events = [];
    return ev;
  }
}

function shuffle<T>(arr: T[], rng: () => number) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
}

/**
 * A still scene for screenshots: towers down, powers mid-animation, sim not required to be running.
 * Bricks are topped up so the tableau can place a full lane of towers.
 */
export function makeShowcase(levelId: 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15): Game {
  const g = new Game(() => 0.5, levelId);
  g.bricks = 4000;
  if (levelId === 2) {
    for (const row of [0, 1, 2, 3, 4]) {
      g.place('shooter', row, 1);
      g.place('wall', row, 4);
      g.place('trap', row, 6);
    }
    g.place('shooter', 2, 2);
    g.insertEnemy('roller', 2, 4.92, { hopT: HOP_DUR * 0.55, hopMax: HOP_DUR, age: 1.6 });
    g.insertEnemy('beetle', 1, 6.5, { age: 2.1, shrugCol: 6 });
    g.insertEnemy('blob', 3, 3.15, {
      age: 2.4,
      revived: true,
      reviveT: REVIVE_PAUSE * 0.72,
      rage: REVIVE_SPEED,
      hp: Math.round(ENEMIES.blob.hp * REVIVE_HP),
    });
    g.insertEnemy('blob', 0, 7.6, { age: 1.1 });
    g.insertEnemy('roller', 4, 8.15, { age: 0.8 });
    g.studs.push({ id: 9001, row: 2, x: 3.15 });
  } else if (levelId === 3) {
    for (const row of [0, 1, 2, 3, 4]) {
      g.place('wall', row, 2);
      g.place('shooter', row, 2);
      g.place('trap', row, 5);
    }
    g.place('wall', 2, 4);
    g.place('wall', 1, 1);
    g.place('shooter', 1, 1);
    g.insertEnemy('pogo', 1, 2.95, { hopT: POGO_HOP_DUR * 0.5, hopMax: POGO_HOP_DUR, age: 1.8 });
    g.insertEnemy('crab', 2, 4.2, { eating: true, age: 3, hp: 110 });
    g.insertEnemy('crab', 3, 7.35, { age: 1.2 });
    g.insertEnemy('pogo', 0, 6.5, { age: 0.9 });
    g.insertEnemy('beetle', 4, 5.5, { age: 1.7, shrugCol: 5 });
    g.insertEnemy('blob', 1, 8.2, { age: 0.6 });
    g.studs.push({ id: 9002, row: 1, x: 2.7 });
    g.studs.push({ id: 9003, row: 2, x: 3.4 });
  } else if (levelId === 4) {
    for (const row of [0, 4]) {
      g.place('trap', row, 5);
      g.place('shooter', row, 2);
    }
    g.place('wall', 2, 3);
    g.place('trap', 2, 3);
    g.place('shooter', 1, 1);
    g.place('shooter', 3, 1);
    g.insertEnemy('wisp', 0, 6.4, { age: 1.4 });
    g.insertEnemy('wisp', 4, 7.2, { age: 1.1 });
    g.insertEnemy('wisp', 0, 2.4, { age: 2.2, slowT: 0.8 });
    g.insertEnemy('blob', 2, 5.5, { age: 1.6 });
    g.insertEnemy('beetle', 1, 7.8, { age: 0.8 });
    g.studs.push({ id: 9004, row: 0, x: 3.2 });
  } else if (levelId === 5) {
    for (const row of [1, 2, 3]) g.place('shooter', row, 1);
    g.place('wall', 2, 3);
    g.place('shooter', 0, 2);
    g.place('trap', 4, 4);
    g.insertEnemy('skitter', 1, 6.8, { age: 0.6 });
    g.insertEnemy('skitter', 2, 7.6, { age: 0.4 });
    g.insertEnemy('skitter', 3, 4.2, { age: 1.5 });
    g.insertEnemy('blob', 0, 6.2, { age: 1.2 });
    g.insertEnemy('beetle', 4, 7.4, { age: 0.9 });
    g.studs.push({ id: 9005, row: 2, x: 3.1 });
  } else if (levelId === 6) {
    for (const row of [1, 2, 3]) {
      g.place('trap', row, 2);
      g.place('shooter', row, 2);
    }
    g.place('wall', 0, 3);
    g.place('wall', 4, 4);
    g.place('wall', 4, 4);
    g.place('shooter', 0, 1);
    g.insertEnemy('moth', 2, 6.4, { age: 1.3, hp: 40 });
    g.insertEnemy('moth', 1, 7.5, { age: 0.7 });
    g.insertEnemy('moth', 3, 5.2, { age: 1.8 });
    g.insertEnemy('moth', 4, 5.15, { eating: true, age: 1.1, hp: 78 });
    g.insertEnemy('moth', 0, 8.1, { age: 0.4 });
    g.studs.push({ id: 9006, row: 2, x: 4.2, missile: true });
    g.studs.push({ id: 9007, row: 1, x: 3.4, missile: true });
  } else if (levelId === 7) {
    g.place('lobber', 2, 1);
    g.place('smacker', 1, 2);
    g.place('shooter', 3, 1);
    g.place('lobber', 0, 1);
    g.place('smacker', 4, 2);
    g.place('wall', 3, 4);
    const lob = g.grid[2][1];
    if (lob) lob.recoil = 0.85;
    const punch = g.grid[1][2];
    if (punch) punch.recoil = 0.9;
    g.insertEnemy('flyingAnt', 2, 5.4, { age: 1.1 });
    g.insertEnemy('flyingAnt', 0, 6.8, { age: 0.6 });
    g.insertEnemy('beetle', 1, 3.35, { age: 1.4, hp: 90 });
    g.insertEnemy('crab', 4, 3.4, { age: 1.2, eating: true, hp: 80 });
    g.insertEnemy('blob', 3, 6.2, { age: 0.9 });
    g.studs.push({
      id: 9008,
      row: 2,
      x: 3.4,
      lob: true,
      lobT: 0.5,
      lobDur: 1,
      lobFrom: 1.7,
      lobTo: 5.4,
      lobTarget: g.enemies.find((e) => e.kind === 'flyingAnt' && e.row === 2)?.id,
    });
    g.studs.push({ id: 9009, row: 3, x: 3.6 });
  } else if (levelId === 8) {
    g.place('ice', 2, 1);
    g.place('ice', 0, 1);
    g.place('ice', 0, 1);
    g.place('lobber', 1, 1);
    g.place('ice', 1, 1);
    g.place('smacker', 3, 2);
    g.place('ice', 3, 2);
    g.place('wall', 4, 3);
    g.place('ice', 4, 3);
    g.place('lobber', 2, 4);
    const ice = g.grid[2][1];
    if (ice) ice.recoil = 0.9;
    const hail = g.grid[1][1];
    if (hail) hail.recoil = 0.85;
    const fist = g.grid[3][2];
    if (fist) fist.recoil = 0.9;
    g.insertEnemy('leech', 2, 5.2, { age: 1.2, hp: 90, chillT: 0.8 });
    g.insertEnemy('leech', 0, 6.4, { age: 0.7 });
    g.insertEnemy('leech', 4, 4.55, { age: 1.5, eating: true, hp: 100, chillT: 0.6 });
    g.insertEnemy('flyingAnt', 1, 6.1, { age: 0.8 });
    g.insertEnemy('beetle', 3, 3.45, { age: 1.1, hp: 80 });
    g.insertEnemy('crab', 4, 7.2, { age: 0.5 });
    g.studs.push({ id: 9010, row: 2, x: 3.3, ice: true });
    g.studs.push({ id: 9011, row: 0, x: 3.8, ice: true });
    g.studs.push({
      id: 9012,
      row: 1,
      x: 3.6,
      lob: true,
      ice: true,
      lobT: 0.48,
      lobDur: 1,
      lobFrom: 1.7,
      lobTo: 6.1,
      lobTarget: g.enemies.find((e) => e.kind === 'flyingAnt' && e.row === 1)?.id,
    });
  } else if (levelId === 9) {
    g.place('spikebrick', 0, 5);
    g.place('spikebrick', 2, 4);
    g.place('wall', 1, 3);
    g.place('spikebrick', 1, 3);
    g.place('shooter', 3, 1);
    g.place('spikebrick', 3, 1);
    g.place('lobber', 4, 1);
    g.place('spikebrick', 4, 1);
    g.place('trap', 2, 6);
    g.place('spikebrick', 2, 6);
    g.place('spikebrick', 0, 6);
    g.place('spikebrick', 0, 6);
    g.place('smacker', 1, 1);
    g.place('spikebrick', 1, 1);
    const quill = g.grid[3][1];
    if (quill) quill.recoil = 0.9;
    const burr = g.grid[4][1];
    if (burr) burr.recoil = 0.85;
    const fist = g.grid[1][1];
    if (fist) fist.recoil = 0.9;
    g.insertEnemy('bumble', 4, 5.6, { age: 1.1 });
    g.insertEnemy('stink', 1, 4.55, { age: 1.4, eating: true, hp: 80 });
    g.insertEnemy('flea', 2, 4.5, { age: 0.7 });
    g.insertEnemy('bumble', 0, 6.8, { age: 0.5, buzzed: true, buzzT: 0.4 });
    g.insertEnemy('flea', 3, 7.4, { age: 0.4 });
    g.insertEnemy('blob', 0, 5.45, { age: 0.9 });
    g.studs.push({ id: 9013, row: 3, x: 3.4, quill: true });
    g.studs.push({
      id: 9014,
      row: 4,
      x: 3.5,
      lob: true,
      burr: true,
      lobT: 0.5,
      lobDur: 1,
      lobFrom: 1.7,
      lobTo: 5.6,
      lobTarget: g.enemies.find((e) => e.kind === 'bumble' && e.row === 4)?.id,
    });
  } else if (levelId === 10) {
    g.place('gatherer', 0, 1);
    g.place('blaster', 1, 5);
    g.place('spring', 2, 2);
    g.place('wall', 3, 3);
    g.place('gatherer', 3, 3);
    g.place('shooter', 4, 1);
    g.place('spring', 4, 1);
    g.place('blaster', 2, 6);
    g.place('lobber', 0, 2);
    const spring = g.grid[2][2];
    if (spring) spring.recoil = 0.9;
    const turret = g.grid[4][1];
    if (turret) turret.recoil = 0.85;
    g.insertEnemy('ironHornet', 2, 3.55, { age: 1.2, hp: 50 });
    g.insertEnemy('shellTank', 1, 5.45, { age: 1.4, hp: 180 });
    g.insertEnemy('thief', 3, 4.55, { age: 1.1, eating: true, hp: 40 });
    g.insertEnemy('hopper', 0, 6.4, { age: 0.7 });
    g.insertEnemy('splitMite', 4, 6.8, { age: 0.9 });
    g.insertEnemy('flyingAnt', 0, 5.2, { age: 0.6 });
    g.insertEnemy('beetle', 2, 7.2, { age: 0.5 });
  } else if (levelId === 11) {
    g.place('tingling', 2, 1);
    g.place('corroding', 1, 1);
    g.place('tingling', 0, 1);
    g.place('corroding', 3, 1);
    g.place('wall', 4, 3);
    g.place('tingling', 4, 3);
    g.place('shooter', 1, 2);
    g.place('corroding', 1, 2);
    g.place('lobber', 0, 2);
    const zap = g.grid[2][1];
    if (zap) zap.recoil = 0.9;
    const melt = g.grid[1][1];
    if (melt) melt.recoil = 0.85;
    const wall = g.grid[4][3];
    if (wall) wall.recoil = 0.8;
    g.insertEnemy('lakeLice', 2, 5.2, { age: 1.2, hp: 80 });
    g.insertEnemy('metalAnt', 1, 4.55, { age: 1.4, eating: true, hp: 160 });
    g.insertEnemy('lakeLice', 0, 6.4, { age: 0.7 });
    g.insertEnemy('metalAnt', 3, 6.1, { age: 0.9 });
    g.insertEnemy('beetle', 4, 4.7, { age: 1.1, hp: 90 });
    g.insertEnemy('blob', 2, 7.4, { age: 0.5 });
    g.studs.push({ id: 9020, row: 2, x: 3.3, zap: true });
    g.studs.push({ id: 9021, row: 1, x: 3.1, acid: true });
    g.studs.push({ id: 9022, row: 0, x: 3.6, zap: true });
  } else if (levelId === 12) {
    g.place('bricktrick', 2, 3);
    g.place('bricktrick', 1, 2);
    g.place('bricktrick', 0, 4);
    g.place('blaster', 3, 5);
    g.place('shooter', 4, 1);
    g.place('shooter', 2, 1);
    const revealed = g.grid[1][2];
    if (revealed) {
      revealed.disguised = false;
      revealed.revealT = 0.8;
      revealed.trickCd = 3.2;
      revealed.recoil = 0.9;
    }
    g.insertEnemy('blob', 2, 3.7, { age: 1.1 });
    g.insertEnemy('xray', 3, 5.15, { age: 1.3, eating: false, hp: 110 });
    g.insertEnemy('roller', 0, 6.4, { age: 0.6 });
    g.insertEnemy('beetle', 4, 5.8, { age: 0.9, hp: 90 });
    g.insertEnemy('xray', 1, 6.2, { age: 0.7 });
    g.insertEnemy('blob', 4, 7.3, { age: 0.4 });
  } else if (levelId === 13) {
    g.place('boomerang', 2, 1);
    g.place('magnet', 1, 1);
    g.place('spikebrick', 3, 4);
    g.place('spring', 0, 1);
    g.place('lobber', 4, 1);
    g.place('wall', 2, 3);
    const boom = g.grid[2][1];
    if (boom) boom.recoil = 0.9;
    const mag = g.grid[1][1];
    if (mag) mag.recoil = 0.8;
    g.insertEnemy('bubbleBug', 2, 5.1, { age: 1.2, bubbleHits: 2 });
    g.insertEnemy('tunnelWorm', 3, 4.55, { age: 1.1, burrowed: true });
    g.insertEnemy('medicMoth', 0, 3.6, { age: 0.9 });
    g.insertEnemy('rocketRoach', 1, 4.8, { age: 1.0, rage: 1.4, holdT: 0.4 });
    g.insertEnemy('mirrorBeetle', 4, 5.4, { age: 1.3, hp: 110 });
    g.insertEnemy('blob', 2, 7.2, { age: 0.5 });
    g.studs.push({
      id: 9130,
      row: 2,
      x: 3.4,
      boomerang: true,
      boomDir: 1,
      boomHome: 1.35,
      boomMax: COLS + 0.15,
      boomOut: [],
      boomBack: [],
    });
  } else if (levelId === 14) {
    g.place('blaster', 2, 5);
    g.place('smacker', 1, 2);
    g.place('tingling', 0, 1);
    g.place('corroding', 3, 1);
    g.place('bricktrick', 4, 3);
    g.place('shooter', 2, 1);
    g.place('wall', 1, 4);
    const frozen = g.grid[1][4];
    if (frozen) frozen.freezeT = 2.1;
    const webbed = g.grid[2][1];
    if (webbed) webbed.webT = 2.4;
    const fist = g.grid[1][2];
    if (fist) fist.recoil = 0.9;
    const zap = g.grid[0][1];
    if (zap) zap.recoil = 0.85;
    g.insertEnemy('snowBeetle', 1, 4.72, { age: 1.2, eating: true, froze: true, freezeId: frozen?.id ?? -1, hp: 110 });
    g.insertEnemy('webSpider', 2, 3.55, { age: 1.1, eating: true, webbed: true, webId: webbed?.id ?? -1 });
    g.insertEnemy('ghostGnat', 0, 4.4, { age: 0.9, faded: true, fadeT: 0.7 });
    g.insertEnemy('glueSlug', 3, 5.2, { age: 1.3, healing: true, hp: 90 });
    g.insertEnemy('ramRhino', 4, 5.6, { age: 0.8, charging: true });
    g.insertEnemy('bugKing', 2, 6.8, { age: 1.4, hp: 420, summons: 2 });
    g.insertEnemy('miniMite', 2, 6.2, { age: 0.6 });
    g.insertEnemy('miniMite', 1, 6.5, { age: 0.5 });
    g.studs.push({ id: 9140, row: 0, x: 3.2, zap: true });
    g.studs.push({ id: 9141, row: 3, x: 3.3, acid: true });
  } else if (levelId === 15) {
    g.place('laser', 2, 1);
    g.place('repair', 1, 2);
    g.place('wall', 1, 3);
    g.place('magnet', 0, 1);
    g.place('lobber', 3, 1);
    g.place('trap', 4, 5);
    g.place('smacker', 4, 2);
    g.place('ice', 0, 2);
    const laser = g.grid[2][1];
    if (laser) {
      laser.recoil = 0.9;
      laser.beamT = 0.28;
    }
    const repair = g.grid[1][2];
    if (repair) repair.repairFlash = 0.4;
    const wall = g.grid[1][3];
    if (wall) {
      wall.hp = Math.round(wall.maxHp * 0.55);
      wall.repairFlash = 0.4;
    }
    g.smokeRow[2] = 2.2;
    g.insertEnemy('termite', 1, 3.55, { age: 1.2, eating: true, hp: 70 });
    g.insertEnemy('smokeBug', 2, 5.4, { age: 1.1, smokeT: 1.4 });
    g.insertEnemy('balloonBug', 0, 4.6, { age: 0.9 });
    g.insertEnemy('bombBeetle', 3, 5.8, { age: 1.0 });
    g.insertEnemy('dizzyDragonfly', 4, 6.2, { age: 0.8, zigT: 0.4 });
    g.insertEnemy('shellSnail', 4, 3.4, { age: 1.3, hideT: 0.9, hp: 120 });
    g.insertEnemy('glowWorm', 0, 6.4, { age: 1.1 });
    g.insertEnemy('blob', 2, 7.1, { age: 0.5 });
  }
  for (const t of g.towers()) t.placedT = 8;
  g.bricks = levelId === 2 ? 85 : levelId === 6 ? 70 : levelId === 7 ? 90 : levelId === 8 ? 95 : levelId === 9 ? 88 : levelId === 10 ? 92 : levelId === 11 ? 94 : levelId === 12 ? 96 : levelId === 13 ? 98 : levelId === 14 ? 102 : levelId === 15 ? 108 : 110;
  g.lives = 2;
  g.waveIndex = levelId === 2 ? 2 : levelId === 7 || levelId === 8 || levelId === 9 || levelId === 10 || levelId === 11 || levelId === 12 || levelId === 13 || levelId === 14 || levelId === 15 ? 1 : 3;
  g.phase = 'wave';
  g.events = [];
  return g;
}

/** Still Endless tableau: Wave 10 Sky Hornet, scorched tiles, Sap Beetle zap, Sell. */
export function makeEndlessBossShowcase(): Game {
  const g = new Game(() => 0.42, 3, true);
  g.bricks = 800;
  g.waveIndex = 9;
  g.lives = 2;
  g.place('wall', 2, 2);
  g.place('shooter', 2, 2);
  g.place('lobber', 1, 1);
  g.place('ice', 3, 1);
  g.place('smacker', 0, 2);
  g.place('spikebrick', 4, 4);
  g.place('trap', 1, 5);
  g.place('wall', 3, 4);
  const zapped = g.grid[3][4];
  if (zapped) zapped.zapT = 3.2;
  g.scorched[0][3] = true;
  g.scorched[4][6] = true;
  g.insertEnemy('skyHornet', 2, 6.1, { age: 1.4, hp: 280, swoopT: 0.35 });
  g.insertEnemy('sapBeetle', 3, 4.72, { age: 1.1, eating: true, zapped: true });
  g.insertEnemy('blob', 0, 6.6, { age: 0.8 });
  g.insertEnemy('leech', 1, 5.4, { age: 1.2, chillT: 0.6 });
  g.insertEnemy('crab', 4, 7.1, { age: 0.6 });
  g.studs.push({
    id: 9201,
    row: 1,
    x: 3.4,
    lob: true,
    lobT: 0.48,
    lobDur: 1,
    lobFrom: 1.7,
    lobTo: 5.4,
    lobTarget: g.enemies.find((e) => e.kind === 'leech' && e.row === 1)?.id,
  });
  for (const t of g.towers()) t.placedT = 8;
  g.bricks = 86;
  g.phase = 'wave';
  g.sellMode = false;
  g.events = [];
  return g;
}

/** Still Endless tableau: Pick a Perk overlay after wave 3. */
export function makeEndlessPerksShowcase(): Game {
  const g = new Game(() => 0.37, 3, true);
  g.bricks = 160;
  g.waveIndex = 3;
  g.lives = 2;
  g.place('shooter', 2, 1);
  g.place('wall', 2, 3);
  g.place('lobber', 1, 1);
  g.place('ice', 3, 1);
  g.place('trap', 0, 5);
  for (const t of g.towers()) t.placedT = 8;
  g.phase = 'intermission';
  g.intermissionT = 12;
  g.awaitingPerk = true;
  g.perkChoices = ['deepFreeze', 'heavyLob', 'riskyDeal'];
  g.events = [];
  return g;
}

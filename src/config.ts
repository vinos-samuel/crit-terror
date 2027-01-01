export const GAME_TITLE = 'Crit-terror';

export type TowerKind =
  | 'wall'
  | 'shooter'
  | 'trap'
  | 'bastion'
  | 'missiler'
  | 'sticky'
  | 'twin'
  | 'spike'
  | 'lobber'
  | 'smacker'
  | 'ice'
  | 'haillobber'
  | 'frostfist'
  | 'crashlobber'
  | 'glacier'
  | 'skybastion'
  | 'fortfist'
  | 'frostrepeater'
  | 'skyrepeater'
  | 'brawler'
  | 'permafrost'
  | 'goolobber'
  | 'stickyslammer'
  | 'blizzard'
  | 'twinlobber'
  | 'megasmacker'
  | 'spikebrick'
  | 'thornfort'
  | 'quillshooter'
  | 'burrlobber'
  | 'spikedfist'
  | 'iciclespike'
  | 'razorgoo'
  | 'megaspikes'
  | 'gatherer'
  | 'blaster'
  | 'spring'
  | 'vaultwall'
  | 'coinshooter'
  | 'skyharvester'
  | 'goldknuckle'
  | 'frostbank'
  | 'spikemint'
  | 'stickymint'
  | 'turbogatherer'
  | 'jackpotmine'
  | 'skybank'
  | 'blastwall'
  | 'boomshooter'
  | 'mortarlobber'
  | 'boomfist'
  | 'cryomine'
  | 'shrapnelmine'
  | 'stickybomb'
  | 'megablaster'
  | 'flakspring'
  | 'bouncerfort'
  | 'antiairturret'
  | 'springlobber'
  | 'doublepuncher'
  | 'frostspring'
  | 'spikespring'
  | 'snarespring'
  | 'superspring'
  | 'tingling'
  | 'corroding'
  | 'shockwall'
  | 'sparkrepeater'
  | 'stormlobber'
  | 'thunderfist'
  | 'frostvolt'
  | 'voltspikes'
  | 'staticglue'
  | 'sparkbank'
  | 'empmine'
  | 'zapspring'
  | 'acidwall'
  | 'venomrepeater'
  | 'acidmortar'
  | 'meltknuckle'
  | 'slushacid'
  | 'acidspikes'
  | 'acidpuddle'
  | 'acidmint'
  | 'meltbomb'
  | 'acidspring'
  | 'acidzapper'
  | 'voltcannon'
  | 'acidblaster'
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
  | 'boomerang'
  | 'magnet'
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
  | 'doubletrick'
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
  | 'thundertrick';
/** Toolbar pieces. Merges are never buttons. */
export type ToolKind =
  | 'wall'
  | 'shooter'
  | 'lobber'
  | 'smacker'
  | 'ice'
  | 'spikebrick'
  | 'trap'
  | 'gatherer'
  | 'blaster'
  | 'spring'
  | 'tingling'
  | 'corroding'
  | 'boomerang'
  | 'magnet'
  | 'bricktrick'
  | 'laser'
  | 'repair';
export type MergeKind =
  | 'bastion'
  | 'missiler'
  | 'sticky'
  | 'twin'
  | 'spike'
  | 'haillobber'
  | 'frostfist'
  | 'crashlobber'
  | 'glacier'
  | 'skybastion'
  | 'fortfist'
  | 'frostrepeater'
  | 'skyrepeater'
  | 'brawler'
  | 'permafrost'
  | 'goolobber'
  | 'stickyslammer'
  | 'blizzard'
  | 'twinlobber'
  | 'megasmacker'
  | 'thornfort'
  | 'quillshooter'
  | 'burrlobber'
  | 'spikedfist'
  | 'iciclespike'
  | 'razorgoo'
  | 'megaspikes'
  | 'vaultwall'
  | 'coinshooter'
  | 'skyharvester'
  | 'goldknuckle'
  | 'frostbank'
  | 'spikemint'
  | 'stickymint'
  | 'turbogatherer'
  | 'jackpotmine'
  | 'skybank'
  | 'blastwall'
  | 'boomshooter'
  | 'mortarlobber'
  | 'boomfist'
  | 'cryomine'
  | 'shrapnelmine'
  | 'stickybomb'
  | 'megablaster'
  | 'flakspring'
  | 'bouncerfort'
  | 'antiairturret'
  | 'springlobber'
  | 'doublepuncher'
  | 'frostspring'
  | 'spikespring'
  | 'snarespring'
  | 'superspring'
  | 'shockwall'
  | 'sparkrepeater'
  | 'stormlobber'
  | 'thunderfist'
  | 'frostvolt'
  | 'voltspikes'
  | 'staticglue'
  | 'sparkbank'
  | 'empmine'
  | 'zapspring'
  | 'acidwall'
  | 'venomrepeater'
  | 'acidmortar'
  | 'meltknuckle'
  | 'slushacid'
  | 'acidspikes'
  | 'acidpuddle'
  | 'acidmint'
  | 'meltbomb'
  | 'acidspring'
  | 'acidzapper'
  | 'voltcannon'
  | 'acidblaster'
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
  | 'doubletrick'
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
  | 'repairlaser';
export type TripleKind =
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
  | 'thundertrick';
export type AnyMergeKind = MergeKind | TripleKind;
export type EnemyKind =
  | 'blob'
  | 'beetle'
  | 'roller'
  | 'pogo'
  | 'crab'
  | 'wisp'
  | 'skitter'
  | 'moth'
  | 'flyingAnt'
  | 'leech'
  | 'bumble'
  | 'stink'
  | 'flea'
  | 'kingCrab'
  | 'skyHornet'
  | 'magmaQueen'
  | 'sapBeetle'
  | 'ironHornet'
  | 'shellTank'
  | 'thief'
  | 'hopper'
  | 'splitMite'
  | 'miniMite'
  | 'lakeLice'
  | 'metalAnt'
  | 'xray'
  | 'bubbleBug'
  | 'tunnelWorm'
  | 'medicMoth'
  | 'rocketRoach'
  | 'mirrorBeetle'
  | 'snowBeetle'
  | 'webSpider'
  | 'ghostGnat'
  | 'glueSlug'
  | 'ramRhino'
  | 'bugKing'
  | 'termite'
  | 'smokeBug'
  | 'balloonBug'
  | 'bombBeetle'
  | 'dizzyDragonfly'
  | 'shellSnail'
  | 'glowWorm';
export type LevelId = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15;
export type Theme = 'lawn' | 'quarry' | 'fog' | 'night' | 'sky' | 'lava' | 'garden' | 'finale';

export const ROWS = 5;
export const COLS = 9;

export const START_BRICKS = 150;
export const START_LIVES = 3;
export const TRICKLE_EVERY = 2.5;
export const TRICKLE_AMOUNT = 5;
export const WAVE_BONUS = 50;
export const INTERMISSION = 12;

/**
 * Leftover bricks carried into the next campaign level, on top of that level's stash.
 * `carryBonus` keeps the whole leftover up to this cap so a thrifty clear helps the
 * opener (one extra Wall or Shooter) without rewriting later budgets.
 * Endless never reads or writes it.
 */
export const CARRY_CAP = 60;

export function carryBonus(bricksLeft: number): number {
  if (!Number.isFinite(bricksLeft) || bricksLeft <= 0) return 0;
  return Math.min(CARRY_CAP, Math.floor(bricksLeft));
}

/** Poke per second while a critter is chewing a Spike Wall. A stop, not a shell crack. */
export const SPIKE_DPS = 4;

export const SHOOTER_COOLDOWN = 1.1;
export const STUD_DAMAGE = 20;
export const STUD_SPEED = 7;
/** Lobber is slower than a Shooter, and the stud is a little heavier. */
export const LOBBER_COOLDOWN = 1.5;
export const LOB_DAMAGE = 23;
export const LOB_SPEED = 4.2;
/** Close-range punch. Shells take the heavy crack; flyers are out of reach. */
export const SMACKER_COOLDOWN = 1.2;
export const SMACK_SOFT = 28;
export const SMACK_SHELL = 58;
/** Tiles ahead of the Smacker's center that the fist can still reach. */
export const SMACK_AHEAD = 1.2;
/** Missiles are slower and easier to see than studs. */
export const MISSILE_COOLDOWN = 1.28;
export const MISSILE_SPEED = 4.6;
/** Soft critters: a missile hurts, but a stud is the better tool. */
export const MISSILE_SOFT = 14;
/** Shells ignore their armor and take this flat crack. Obvious next to a stud. */
export const MISSILE_SHELL = 54;
export const GLUE_SLOW = 0.4;
export const GLUE_LINGER = 0.9;

/** Ice Shock. Flat icy studs miss Flying Ants, same as a Stud Shooter. */
export const ICE_COOLDOWN = 1.22;
export const ICE_DAMAGE = 18;
export const ICE_LAVA_DAMAGE = 55;
export const ICE_CHILL = 0.72;
export const ICE_CHILL_DUR = 1.2;
export const FROST_REPEATER_COOLDOWN = 0.78;
export const HAIL_LOB_DAMAGE = 22;
export const CRASH_SOFT = 28;
export const CRASH_SHELL = 52;
export const FROST_PUNCH_SOFT = 26;
export const FROST_PUNCH_SHELL = 58;
export const FROST_PUNCH_LAVA = 56;
export const MEGA_COOLDOWN = 0.85;
export const MEGA_SOFT = 36;
export const MEGA_SHELL = 74;
export const GLACIER_DPS = 8;
export const GLACIER_LAVA_DPS = 20;
export const PERMAFROST_DPS = 10;
export const PERMAFROST_LAVA_DPS = 24;
export const PERMAFROST_SLOW = 0.28;

/** Spike Brick floor plate. Ground bugs walk over it and take this poke. */
export const SPIKE_BRICK_DPS = 18;
export const THORN_FORT_DPS = 16;
export const QUILL_DAMAGE = 28;
export const BURR_DAMAGE = 32;
export const SPIKED_FIST_SOFT = 36;
export const SPIKED_FIST_SHELL = 68;
export const ICICLE_DAMAGE = 24;
export const ICICLE_LAVA_DAMAGE = 62;
export const RAZOR_GOO_DPS = 20;
export const MEGA_SPIKES_DPS = 34;
/** Bumble Buzz zip after the first hit. */
export const BUMBLE_ZIP = 1.55;
export const BUMBLE_ZIP_DUR = 0.85;
/** Stink Bug puff. Nearby firing/punch towers tick slower while this lasts. */
export const STINK_DUR = 1.35;
export const STINK_TICK = 0.45;
export const FLEA_HOP_DUR = 0.36;
export const FLEA_HOP_DIST = 1.18;

/** Brick-Gatherer pulls this many bricks on each tick during an active wave. */
export const GATHER_AMOUNT = 10;
export const GATHER_EVERY = 10;
export const TURBO_GATHER_AMOUNT = 20;
export const TURBO_GATHER_EVERY = 8;
/** Mega Gatherer pulls more than Turbo Gatherer, on a slightly quicker tick. */
export const MEGA_GATHER_AMOUNT = 30;
export const MEGA_GATHER_EVERY = 7;
export const MEGA_FORTRESS_DPS = 8;
export const TRIPLE_SHOT_COOLDOWN = 0.98;
export const FROST_MORTAR_SOFT = 34;
export const FROST_MORTAR_SHELL = 78;
export const FROST_MORTAR_LAVA = 70;
export const SPIKED_BRUISER_SOFT = 40;
export const SPIKED_BRUISER_SHELL = 76;
export const SPIKED_BRUISER_SPRING_SOFT = 42;
export const SPIKED_BRUISER_SPRING_SHELL = 84;
export const MELT_CRUSHER_SOFT = 44;
export const MELT_CRUSHER_SHELL = 102;
export const MELT_CRUSHER_METAL = 96;
export const HAZARD_FLOOR_DPS = 22;
export const HAZARD_FLOOR_AOE = 1.35;
export const HAZARD_FLOOR_SOFT = 90;
export const HAZARD_FLOOR_SHELL = 180;
export const FROZEN_RAZOR_DPS = 24;
export const FROZEN_RAZOR_LAVA_DPS = 36;
export const ELEMENT_CANNON_COOLDOWN = 0.92;
export const STORM_SKY_COOLDOWN = 1.35;
/** Brick Blaster floor mine. Soft bugs take BLAST_SOFT; shells take BLAST_SHELL. */
export const BLAST_AOE = 0.9;
export const BLAST_SOFT = 70;
export const BLAST_SHELL = 150;
export const JACKPOT_BRICKS = 45;
export const MEGA_BLAST_AOE = 1.55;
export const MEGA_BLAST_SOFT = 110;
export const MEGA_BLAST_SHELL = 220;
export const STICKY_BOMB_AOE = 1.25;
export const BLAST_WALL_AOE = 1.7;
export const BLAST_WALL_SOFT = 90;
export const BLAST_WALL_SHELL = 180;
export const CRYO_MINE_LAVA = 160;
export const SHRAPNEL_POKE_DUR = 0.45;
export const STICKY_BOMB_ARM = 0.7;
/** Spring Hitter. Punches flyers about this far ahead. */
export const SPRING_AHEAD = 1.6;
export const SPRING_COOLDOWN = 1.12;
export const SPRING_SOFT = 36;
export const SPRING_SHELL = 65;
export const SUPER_SPRING_COOLDOWN = 0.72;
export const SUPER_SPRING_SOFT = 52;
export const SUPER_SPRING_SHELL = 92;
export const SPIKE_SPRING_SHELL = 78;
export const FLAK_SPRING_SOFT = 48;
export const FLAK_SPRING_SHELL = 88;
export const BOOM_SHOT_SOFT = 22;
export const BOOM_SHOT_SHELL = 58;
export const MORTAR_SOFT = 30;
export const MORTAR_SHELL = 72;
export const BOOM_FIST_SOFT = 40;
export const BOOM_FIST_SHELL = 96;
export const THIEF_STEAL = 5;
export const THIEF_STEAL_EVERY = 2;
export const HOPPER_HOP_DUR = 0.4;
export const HOPPER_HOP_DIST = 1.5;
export const MINI_MITE_HP = 22;

/** Tingling Studder. Flat electric studs miss high flyers, same as a Stud Shooter. */
export const ZAP_COOLDOWN = 1.12;
export const ZAP_DAMAGE = 18;
export const ZAP_WATER_DAMAGE = 56;
export const SPARK_REPEATER_COOLDOWN = 0.72;
export const VOLT_CANNON_COOLDOWN = 0.62;
export const VOLT_CANNON_DAMAGE = 22;
export const VOLT_CANNON_WATER = 72;
export const STORM_LOB_DAMAGE = 22;
export const STORM_LOB_WATER = 58;
export const THUNDER_FIST_SOFT = 30;
export const THUNDER_FIST_SHELL = 62;
export const THUNDER_FIST_WATER = 70;
export const SHOCK_WALL_DPS = 10;
export const SHOCK_WALL_WATER_DPS = 22;
export const VOLT_SPIKES_DPS = 20;
export const VOLT_SPIKES_WATER_DPS = 36;
export const STATIC_GLUE_DPS = 12;
export const STATIC_GLUE_WATER_DPS = 28;
export const EMP_MINE_SOFT = 80;
export const EMP_MINE_SHELL = 150;
export const EMP_MINE_WATER = 180;
export const ZAP_SPRING_SOFT = 38;
export const ZAP_SPRING_SHELL = 68;
export const FROST_VOLT_DAMAGE = 20;
export const FROST_VOLT_WATER = 58;

/** Corroding Stud. Flat acid studs miss high flyers. */
export const ACID_COOLDOWN = 1.18;
export const ACID_SOFT = 16;
export const ACID_SHELL = 34;
export const ACID_METAL = 64;
export const VENOM_REPEATER_COOLDOWN = 0.74;
export const ACID_BLASTER_COOLDOWN = 0.7;
export const ACID_BLASTER_SOFT = 22;
export const ACID_BLASTER_SHELL = 48;
export const ACID_BLASTER_METAL = 86;
export const ACID_MORTAR_SOFT = 24;
export const ACID_MORTAR_SHELL = 52;
export const ACID_MORTAR_METAL = 70;
export const MELT_KNUCKLE_SOFT = 28;
export const MELT_KNUCKLE_SHELL = 64;
export const MELT_KNUCKLE_METAL = 82;
export const ACID_WALL_DPS = 10;
export const ACID_WALL_SHELL_DPS = 18;
export const ACID_WALL_METAL_DPS = 28;
export const ACID_SPIKES_DPS = 20;
export const ACID_SPIKES_SHELL_DPS = 32;
export const ACID_SPIKES_METAL_DPS = 44;
export const ACID_PUDDLE_DPS = 12;
export const ACID_PUDDLE_SHELL_DPS = 22;
export const ACID_PUDDLE_METAL_DPS = 34;
export const MELT_BOMB_SOFT = 80;
export const MELT_BOMB_SHELL = 160;
export const MELT_BOMB_METAL = 210;
export const ACID_SPRING_SOFT = 38;
export const ACID_SPRING_SHELL = 72;
export const SLUSH_ACID_DAMAGE = 18;
export const SLUSH_ACID_SHELL = 36;
export const SLUSH_ACID_METAL = 62;

/** Boomerang Brick. Hits every bug in the lane on the way out and on the way back. */
export const BOOMERANG_COOLDOWN = 1.45;
export const BOOMERANG_DAMAGE = 16;
export const BOOMERANG_SPEED = 5.4;
export const TWIN_BOOMERANG_COOLDOWN = 1.15;
/** Magnet Brick. Yanks lane bugs backward and holds them. */
export const MAGNET_COOLDOWN = 3.4;
export const MAGNET_YANK = 0.72;
export const MAGNET_HOLD = 0.85;
export const MEGA_MAGNET_COOLDOWN = 2.4;
export const MEGA_MAGNET_YANK = 1.05;
export const MEGA_MAGNET_HOLD = 1.2;
/** Bubble Bug shield pops. */
export const BUBBLE_HITS = 4;
/** Medic Moth heal pulse. */
export const MEDIC_HEAL = 16;
export const MEDIC_HEAL_EVERY = 1.25;
export const MEDIC_HEAL_RANGE = 1.45;
/** Rocket Roach speed gain per hit. */
export const ROCKET_RAGE_STEP = 0.22;
export const ROCKET_RAGE_CAP = 2.4;
/** Mirror Beetle chance to bounce a straight shot. */
export const MIRROR_DEFLECT = 0.62;

/** Snow Beetle freeze on the Lego in front of it. */
export const SNOW_FREEZE_DUR = 3.0;
/** Brick Blaster and blaster merges crack Snow Beetle ice. */
export const SNOW_BLAST = 148;
/** Web Spider wrap. The Lego attacks more slowly while this lasts. */
export const WEB_DUR = 3.1;
export const WEB_TICK = 0.42;
/** Smacker and punch merges hit Web Spider harder. */
export const SPIDER_SMACK = 74;
/** Ghost Gnat fade cycle. Ordinary shots miss while faded. */
export const GNAT_SHOW = 0.7;
export const GNAT_FADE = 1.55;
/** Tingling Studder and electric merges hit a faded Ghost Gnat. */
export const GNAT_ZAP = 56;
/** Glue Slug heal while standing on a Sticky Trap. */
export const SLUG_HEAL = 16;
export const SLUG_HEAL_EVERY = 0.8;
/** Corroding Stud and acid merges melt Glue Slug. */
export const SLUG_ACID = 72;
/** Ram Rhino charge speed and the one smash into the first Lego. */
export const RHINO_CHARGE = 2.05;
export const RHINO_SMASH = 170;
/** Brick Trick surprise hit that wastes a Ram Rhino charge. */
export const RHINO_TRICK = 92;
/** Bug King summon pulse. Cap keeps a level finite. */
export const KING_SUMMON_CAP = 6;
export const KING_SUMMON_EVERY = 3.2;
export const KING_CROWN_ARMOR = 0.12;
/** Smacker and punch merges crack the Bug King crown. */
export const KING_SMACK = 96;

/** Laser Brick. A beam that hits every bug in the row at once. */
export const LASER_COOLDOWN = 1.55;
export const LASER_DAMAGE = 22;
/** Repair Brick. Slowly fixes neighboring Legos. Does not heal itself or floor traps. */
export const REPAIR_HEAL = 9;
export const REPAIR_HEAL_EVERY = 0.55;
/** Boomerang Storm throws three lane boomerangs in one volley. */
export const BOOMERANG_STORM_COOLDOWN = 1.22;
/** Super Magnet yanks its row and the rows beside it. */
export const SUPER_MAGNET_COOLDOWN = 2.6;
export const SUPER_MAGNET_YANK = 0.88;
export const SUPER_MAGNET_HOLD = 0.95;
export const PRISM_LASER_DAMAGE = 24;
export const PRISM_LASER_WATER = 52;
export const MELTDOWN_LASER_DAMAGE = 22;
export const MELTDOWN_LASER_SHELL = 46;
export const MELTDOWN_LASER_METAL = 58;
export const SPIKE_PIT_DPS = 22;
export const FIXIT_HEAL = 12;
export const FIXIT_HEAL_EVERY = 0.38;
export const SKY_SWEEPER_DAMAGE = 18;
export const ICE_KNIGHT_SOFT = 34;
export const ICE_KNIGHT_SHELL = 64;
export const ICE_KNIGHT_LAVA = 62;
export const SURPRISE_PARTY_SOFT = 86;
export const SURPRISE_PARTY_SHELL = 168;
export const THUNDER_TRICK_SOFT = 42;
export const THUNDER_TRICK_SHELL = 36;
export const THUNDER_TRICK_WATER = 78;
export const THUNDER_TRICK_AOE = 1.45;
/** Termite chew. Super-fast bite on Legos. */
export const TERMITE_DPS = 78;
/** Smoke Bug puff. Ordinary shots miss in that row while the smoke lasts. */
export const SMOKE_DUR = 2.6;
export const SMOKE_EVERY = 3.4;
/** Bomb Beetle blast. Hurts the Lego it reaches and the Legos around it. */
export const BOMB_BEETLE_BLAST = 86;
export const BOMB_BEETLE_SPLASH = 48;
/** Dizzy Dragonfly row hop. Glue Trap stops the zigzag. */
export const DRAGONFLY_ZIG = 1.15;
/** Shell Snail hide. Much less damage until a Smacker cracks it open. */
export const SNAIL_HIDE = 1.35;
export const SNAIL_HIDE_ARMOR = 0.18;
export const SNAIL_SMACK = 70;
/** Glow Worm aura. Nearby bugs walk faster until Ice Shock cools the worm. */
export const GLOW_RANGE = 1.55;
export const GLOW_SPEED = 1.38;

/** Brick Trick surprise hit. Soft bugs take the big number; shells take a smaller crack. */
export const TRICK_SOFT = 88;
export const TRICK_SHELL = 64;
export const DOUBLE_TRICK_SOFT = 124;
export const DOUBLE_TRICK_SHELL = 92;
/** How close a bug must be before the disguise drops. */
export const TRICK_RANGE = 0.92;
/** Seconds the tower stays revealed after the surprise hit. */
export const TRICK_REVEAL = 1.15;
/** Seconds before a revealed Brick Trick can hide and strike again. */
export const TRICK_COOLDOWN = 4.4;
export const DOUBLE_TRICK_COOLDOWN = 3.3;

/** Fixed-distance hop used by rollers (walls only) and pogo punks (any tower). */
export const HOP_DUR = 0.42;
export const HOP_DIST = 1.22;
export const POGO_HOP_DUR = 0.52;
export const POGO_HOP_DIST = 1.32;

/** Soft Blob's second life on levels that enable it. */
export const REVIVE_PAUSE = 0.7;
export const REVIVE_HP = 0.65;
export const REVIVE_SPEED = 1.6;

export interface TowerStats {
  label: string;
  cost: number;
  hp: number;
  blurb: string;
}

export const TOWERS: Record<TowerKind, TowerStats> = {
  wall: { label: 'Wall', cost: 40, hp: 420, blurb: 'Blocks the path' },
  shooter: { label: 'Shooter', cost: 50, hp: 120, blurb: 'Fires studs down its lane' },
  trap: { label: 'Trap', cost: 30, hp: Infinity, blurb: 'Sticky glue slows critters' },
  /**
   * Not sold on the toolbar. A Bastion is a Wall merged with a Shooter.
   * `cost` is the from-scratch total (40 + 50). The merge itself charges only
   * the piece you drop: 50 for a Shooter onto a Wall, or 40 for a Wall onto a Shooter.
   */
  bastion: { label: 'Bastion', cost: 90, hp: 340, blurb: 'Blocks and shoots' },
  /**
   * Trap + Shooter, either order. `cost` is 30 + 50. You pay only the piece you drop.
   * Fires missiles. Shells take MISSILE_SHELL and crack; everyone else takes MISSILE_SOFT.
   */
  missiler: { label: 'Missiler', cost: 80, hp: 200, blurb: 'Missiles crack shells' },
  /** Wall + Trap. Blocks, and critters in neighboring squares get glue-slow. */
  sticky: { label: 'Sticky Barricade', cost: 70, hp: 380, blurb: 'Blocks and gums up neighbors' },
  /** Shooter + Shooter. One volley, two studs. */
  twin: { label: 'Twin Shot', cost: 100, hp: 170, blurb: 'Fires two studs at once' },
  /**
   * Wall + Wall. `cost` is 40 + 40. You pay only the second Wall.
   * Blocks flyers. Spikes poke whoever is chewing it (SPIKE_DPS). Missiles still crack shells.
   */
  spike: { label: 'Spike Wall', cost: 80, hp: 480, blurb: 'Stops flyers. Spikes poke' },
  lobber: { label: 'Lobber', cost: 50, hp: 120, blurb: 'Lobs studs at flyers and bugs' },
  smacker: { label: 'Smacker', cost: 50, hp: 240, blurb: 'Punches bugs up close. Cracks shells' },
  ice: { label: 'Ice Shock', cost: 50, hp: 120, blurb: 'Icy studs chill bugs. Cools Lava Leeches' },
  haillobber: { label: 'Hail Lobber', cost: 100, hp: 140, blurb: 'Lobs icy studs at flyers and bugs' },
  frostfist: { label: 'Frost Fist', cost: 100, hp: 280, blurb: 'Freezing punch. Cracks shells and lava' },
  crashlobber: { label: 'Crash Lobber', cost: 100, hp: 150, blurb: 'Slams flyers and cracks shells' },
  glacier: { label: 'Glacier Wall', cost: 90, hp: 460, blurb: 'Icy wall. Chills and frosts chewers' },
  skybastion: { label: 'Sky Bastion', cost: 90, hp: 340, blurb: 'Blocks and lobs at flyers' },
  fortfist: { label: 'Fort Fist', cost: 90, hp: 460, blurb: 'Wall that punches and cracks shells' },
  frostrepeater: { label: 'Frost Repeater', cost: 100, hp: 140, blurb: 'Fast icy studs. Cools Lava Leeches' },
  skyrepeater: { label: 'Sky Repeater', cost: 100, hp: 150, blurb: 'Flat studs and lobbed studs' },
  brawler: { label: 'Brawler Turret', cost: 100, hp: 200, blurb: 'Shoots the lane and punches up close' },
  permafrost: { label: 'Permafrost Trap', cost: 80, hp: Infinity, blurb: 'Icy glue. Frosts bugs that walk over' },
  goolobber: { label: 'Goo Lobber', cost: 80, hp: 130, blurb: 'Lobs glue studs at flyers and bugs' },
  stickyslammer: { label: 'Sticky Slammer', cost: 80, hp: 260, blurb: 'Punches, cracks shells, and gums bugs' },
  blizzard: { label: 'Blizzard Shot', cost: 100, hp: 170, blurb: 'Fires two ice studs at once' },
  twinlobber: { label: 'Twin Lobber', cost: 100, hp: 150, blurb: 'Lobs two studs at once' },
  megasmacker: { label: 'Mega Smacker', cost: 100, hp: 320, blurb: 'Double fists. Obliterates shells' },
  spikebrick: { label: 'Spike Brick', cost: 40, hp: Infinity, blurb: 'Floor spikes. Bugs walk over and get poked' },
  thornfort: { label: 'Thorn Fort', cost: 80, hp: 460, blurb: 'Blocks bugs and flyers. Spikes poke chewers' },
  quillshooter: { label: 'Quill Shooter', cost: 90, hp: 140, blurb: 'Fires sharp spiky studs down the lane' },
  burrlobber: { label: 'Burr Lobber', cost: 90, hp: 140, blurb: 'Lobs spiky burrs at flyers and bugs' },
  spikedfist: { label: 'Spiked Fist', cost: 90, hp: 270, blurb: 'Spiky punch. Extra crack on shells' },
  iciclespike: { label: 'Icicle Spike', cost: 90, hp: 140, blurb: 'Icy shards chill bugs. Cools lava' },
  razorgoo: { label: 'Razor Goo', cost: 70, hp: Infinity, blurb: 'Sticky spikes. Slows and shreds' },
  megaspikes: { label: 'Mega Spikes', cost: 80, hp: Infinity, blurb: 'Dense spike bed. Heavy floor damage' },
  gatherer: { label: 'Gatherer', cost: 30, hp: 60, blurb: 'Catches +10 bricks every 10 seconds' },
  blaster: { label: 'Blaster', cost: 40, hp: Infinity, blurb: 'Floor bomb. Explodes on walkers. Cracks shells' },
  spring: { label: 'Spring', cost: 50, hp: 180, blurb: 'Spring-punches flyers. Cracks flying shells' },
  vaultwall: { label: 'Vault Wall', cost: 70, hp: 440, blurb: 'Sturdy wall that gathers +10 bricks' },
  coinshooter: { label: 'Coin Shooter', cost: 80, hp: 130, blurb: 'Shoots studs and gathers +10 bricks' },
  skyharvester: { label: 'Sky Harvester', cost: 80, hp: 130, blurb: 'Lobs studs and gathers +10 bricks' },
  goldknuckle: { label: 'Gold Knuckle', cost: 80, hp: 220, blurb: 'Punches shells and gathers +10 bricks' },
  frostbank: { label: 'Frost Bank', cost: 80, hp: 130, blurb: 'Icy studs that cool lava. Gathers bricks' },
  spikemint: { label: 'Spike Mint', cost: 70, hp: Infinity, blurb: 'Floor spikes that also gather bricks' },
  stickymint: { label: 'Sticky Mint', cost: 60, hp: Infinity, blurb: 'Floor glue that also gathers bricks' },
  turbogatherer: { label: 'Turbo Gatherer', cost: 60, hp: 90, blurb: 'Pulls +20 bricks every 8 seconds' },
  jackpotmine: { label: 'Jackpot Mine', cost: 70, hp: Infinity, blurb: 'Explodes on walkers and drops +45 bricks' },
  skybank: { label: 'Sky Bank', cost: 80, hp: 190, blurb: 'Spring-punches flyers and gathers bricks' },
  blastwall: { label: 'Blast Wall', cost: 80, hp: 420, blurb: 'Tough wall. Explodes when chewed down' },
  boomshooter: { label: 'Boom Shooter', cost: 90, hp: 140, blurb: 'Fires explosive mini-blasts down the lane' },
  mortarlobber: { label: 'Mortar Lobber', cost: 90, hp: 140, blurb: 'Lobs explosive shells at flyers and bugs' },
  boomfist: { label: 'Boom Fist', cost: 90, hp: 260, blurb: 'Explosive punch. Massive shell damage' },
  cryomine: { label: 'Cryo Mine', cost: 90, hp: Infinity, blurb: 'Icy mine. Blasts shells and Lava Leeches' },
  shrapnelmine: { label: 'Shrapnel Mine', cost: 80, hp: Infinity, blurb: 'Pokes walkers, then explodes' },
  stickybomb: { label: 'Sticky Bomb', cost: 70, hp: Infinity, blurb: 'Slows bugs, then detonates a wide blast' },
  megablaster: { label: 'Mega Blaster', cost: 80, hp: Infinity, blurb: 'Giant floor bomb. Huge shell-cracking blast' },
  flakspring: { label: 'Flak Spring', cost: 90, hp: 190, blurb: 'Explosive spring punch for flyers' },
  bouncerfort: { label: 'Bouncer Fort', cost: 90, hp: 450, blurb: 'Blocks ground and flyers. Spring-punches air' },
  antiairturret: { label: 'Anti-Air Turret', cost: 100, hp: 160, blurb: 'Shoots the lane and spring-punches flyers' },
  springlobber: { label: 'Spring Lobber', cost: 100, hp: 160, blurb: 'Lobs studs and spring-punches nearby flyers' },
  doublepuncher: { label: 'Double Puncher', cost: 100, hp: 260, blurb: 'Punches ground shells and flying shells' },
  frostspring: { label: 'Frost Spring', cost: 100, hp: 160, blurb: 'Icy studs plus a spring punch for flyers' },
  spikespring: { label: 'Spike Spring', cost: 90, hp: 190, blurb: 'Spiked springs. Extra crack on flying shells' },
  snarespring: { label: 'Snare Spring', cost: 80, hp: 180, blurb: 'Slows ground bugs and spring-punches flyers' },
  superspring: { label: 'Super Spring', cost: 100, hp: 230, blurb: 'Twin springs. Fast, heavy hits on flyers' },
  tingling: { label: 'Tingling', cost: 50, hp: 120, blurb: 'Electric studs. Zaps Lake Lice' },
  corroding: { label: 'Corroding', cost: 50, hp: 140, blurb: 'Acid studs. Melts Metal Ants' },
  shockwall: { label: 'Shock Wall', cost: 90, hp: 440, blurb: 'Sturdy wall. Zaps chewers and fires electric studs' },
  sparkrepeater: { label: 'Spark Repeater', cost: 100, hp: 150, blurb: 'Rapid twin electric and standard studs' },
  stormlobber: { label: 'Storm Lobber', cost: 100, hp: 140, blurb: 'Lobs electric arcs at flyers and wet bugs' },
  thunderfist: { label: 'Thunder Fist', cost: 100, hp: 280, blurb: 'Heavy electric punch. Cracks shells and zaps water' },
  frostvolt: { label: 'Frost Volt', cost: 100, hp: 140, blurb: 'Chills Lava Leeches and zaps wet bugs' },
  voltspikes: { label: 'Volt Spikes', cost: 90, hp: Infinity, blurb: 'Floor spikes that shock and poke walkers' },
  staticglue: { label: 'Static Glue', cost: 80, hp: Infinity, blurb: 'Floor trap that slows and zaps walkers' },
  sparkbank: { label: 'Spark Bank', cost: 80, hp: 130, blurb: 'Zaps bugs and catches +10 bricks' },
  empmine: { label: 'EMP Mine', cost: 90, hp: Infinity, blurb: 'Floor mine. Massive electric and shell blast' },
  zapspring: { label: 'Zap Spring', cost: 100, hp: 190, blurb: 'Punches flyers and shocks bugs' },
  acidwall: { label: 'Acid Wall', cost: 90, hp: 450, blurb: 'Sturdy wall. Corrodes chewers and shoots acid' },
  venomrepeater: { label: 'Venom Repeater', cost: 100, hp: 150, blurb: 'Rapid acid and stud stream' },
  acidmortar: { label: 'Acid Mortar', cost: 100, hp: 140, blurb: 'Lobs corrosive globs at flyers, metal, and shells' },
  meltknuckle: { label: 'Melt Knuckle', cost: 100, hp: 280, blurb: 'Corrosive punch. Crushes armor up close' },
  slushacid: { label: 'Slush Acid', cost: 100, hp: 140, blurb: 'Cools Lava Leeches and melts metal and shells' },
  acidspikes: { label: 'Acid Spikes', cost: 90, hp: Infinity, blurb: 'Floor spikes that corrode walkers and shells' },
  acidpuddle: { label: 'Acid Puddle', cost: 80, hp: Infinity, blurb: 'Floor trap that slows and melts walkers and metal' },
  acidmint: { label: 'Acid Mint', cost: 80, hp: 150, blurb: 'Shoots acid studs and catches +10 bricks' },
  meltbomb: { label: 'Melt Bomb', cost: 90, hp: Infinity, blurb: 'Floor mine. Huge corrosive blast vs metal and shells' },
  acidspring: { label: 'Acid Spring', cost: 100, hp: 190, blurb: 'Corrosive spring punch vs flying shells and flyers' },
  acidzapper: { label: 'Acid Zapper', cost: 100, hp: 150, blurb: 'Dual electric and corrosive studs' },
  voltcannon: { label: 'Volt Cannon', cost: 100, hp: 170, blurb: 'High-voltage rapid lightning. Shreds wet bugs' },
  acidblaster: { label: 'Acid Blaster', cost: 100, hp: 180, blurb: 'Heavy corrosive cannon. Dissolves Metal Ants and shells' },
  /** Wall + Shooter + Trap. `cost` is 40 + 50 + 30. You pay only the third piece. */
  missilefort: { label: 'Missile Fort', cost: 120, hp: 400, blurb: 'Blocks and fires shell-cracking missiles' },
  tripleshot: { label: 'Triple Shot', cost: 150, hp: 210, blurb: 'Fires three studs at once' },
  megafortress: { label: 'Mega Fortress', cost: 120, hp: 640, blurb: 'Very tough wall. Stops flyers and pokes chewers' },
  elementcannon: { label: 'Element Cannon', cost: 150, hp: 180, blurb: 'Icy, electric and acid studs' },
  frostmortar: { label: 'Frost Mortar', cost: 140, hp: 170, blurb: 'Lobs icy explosive shells' },
  spikedbruiser: { label: 'Spiked Bruiser', cost: 140, hp: 300, blurb: 'Spiky punches on ground and flying bugs' },
  coinbastion: { label: 'Coin Bastion', cost: 120, hp: 360, blurb: 'Blocks, shoots and gathers bricks' },
  hazardfloor: { label: 'Hazard Floor', cost: 110, hp: Infinity, blurb: 'Floor that slows and pokes, then explodes' },
  stormsky: { label: 'Storm Sky', cost: 150, hp: 180, blurb: 'Electric lobs and spring punches on flyers' },
  meltcrusher: { label: 'Melt Crusher', cost: 140, hp: 300, blurb: 'Corrosive explosive punch' },
  megagatherer: { label: 'Mega Gatherer', cost: 90, hp: 120, blurb: 'Gathers more bricks than Turbo Gatherer' },
  frozenrazor: { label: 'Frozen Razor', cost: 120, hp: Infinity, blurb: 'Icy, sticky spike floor' },
  bricktrick: { label: 'Brick Trick', cost: 50, hp: 120, blurb: 'Pretends to be a bug, then surprise-hits' },
  trickwall: { label: 'Trick Wall', cost: 90, hp: 400, blurb: 'Disguised wall. Surprise hit, then blocks' },
  trickshot: { label: 'Trick Shot', cost: 100, hp: 140, blurb: 'Disguised shooter. Surprise hit and studs' },
  tricklob: { label: 'Trick Lob', cost: 100, hp: 140, blurb: 'Disguised lobber. Surprise hit and lobbed studs' },
  trickpunch: { label: 'Trick Punch', cost: 100, hp: 240, blurb: 'Disguised smacker. Surprise hit and punches' },
  frosttrick: { label: 'Frost Trick', cost: 100, hp: 140, blurb: 'Disguised ice. Surprise hit, chill, and lava cool' },
  spiketrick: { label: 'Spike Trick', cost: 90, hp: Infinity, blurb: 'Disguised spikes. Pokes walkers and surprise-hits' },
  gluetrick: { label: 'Glue Trick', cost: 80, hp: Infinity, blurb: 'Disguised glue. Slows walkers and surprise-hits' },
  trickbank: { label: 'Trick Bank', cost: 80, hp: 80, blurb: 'Disguised gatherer. Catches bricks and surprise-hits' },
  trickbomb: { label: 'Trick Bomb', cost: 90, hp: Infinity, blurb: 'Disguised bomb. Surprise hit, then KABOOM' },
  trickspring: { label: 'Trick Spring', cost: 100, hp: 180, blurb: 'Disguised spring. Surprise hit and flyer punches' },
  zaptrick: { label: 'Zap Trick', cost: 100, hp: 140, blurb: 'Disguised zapper. Surprise hit and electric studs' },
  melttrick: { label: 'Melt Trick', cost: 100, hp: 150, blurb: 'Disguised acid. Surprise hit and melting studs' },
  doubletrick: { label: 'Double Trick', cost: 100, hp: 160, blurb: 'Two Brick Tricks. Bigger surprise hit, quicker hide' },
  boomerang: { label: 'Boomerang Brick', cost: 50, hp: 120, blurb: 'Throws a boomerang that hits the whole lane twice' },
  magnet: { label: 'Magnet Brick', cost: 40, hp: 200, blurb: 'Yanks lane bugs backward and holds them' },
  boomerangfort: { label: 'Boomerang Fort', cost: 90, hp: 400, blurb: 'Blocks and throws a lane boomerang' },
  boomerangshooter: { label: 'Boomerang Shooter', cost: 100, hp: 140, blurb: 'Fires studs and throws a boomerang' },
  skyboomerang: { label: 'Sky Boomerang', cost: 100, hp: 140, blurb: 'Lobs studs and throws a boomerang' },
  boomerangfist: { label: 'Boomerang Fist', cost: 100, hp: 260, blurb: 'Punches close bugs and throws a boomerang' },
  frostboomerang: { label: 'Frost Boomerang', cost: 100, hp: 140, blurb: 'Icy boomerang. Chills bugs and cools lava' },
  spikyboomerang: { label: 'Spiky Boomerang', cost: 90, hp: Infinity, blurb: 'Floor spikes that also throw a boomerang' },
  stickyboomerang: { label: 'Sticky Boomerang', cost: 80, hp: Infinity, blurb: 'Floor glue that also throws a boomerang' },
  boomerangbank: { label: 'Boomerang Bank', cost: 80, hp: 80, blurb: 'Throws a boomerang and gathers bricks' },
  boomboomerang: { label: 'Boom Boomerang', cost: 90, hp: Infinity, blurb: 'Floor bomb that throws a boomerang until it pops' },
  springboomerang: { label: 'Spring Boomerang', cost: 100, hp: 180, blurb: 'Spring-punches flyers and throws a boomerang' },
  zapboomerang: { label: 'Zap Boomerang', cost: 100, hp: 140, blurb: 'Electric boomerang. Zaps wet bugs' },
  acidboomerang: { label: 'Acid Boomerang', cost: 100, hp: 150, blurb: 'Acid boomerang. Melts metal and shells' },
  trickboomerang: { label: 'Trick Boomerang', cost: 100, hp: 140, blurb: 'Disguised boomerang. Surprise hit, then throws' },
  twinboomerang: { label: 'Twin Boomerang', cost: 100, hp: 160, blurb: 'Throws two boomerangs down the lane' },
  magnetwall: { label: 'Magnet Wall', cost: 80, hp: 440, blurb: 'Blocks and yanks lane bugs backward' },
  magnetshooter: { label: 'Magnet Shooter', cost: 90, hp: 150, blurb: 'Fires studs and yanks bugs backward' },
  magnetlobber: { label: 'Magnet Lobber', cost: 90, hp: 150, blurb: 'Lobs studs and yanks bugs backward' },
  magnetfist: { label: 'Magnet Fist', cost: 90, hp: 270, blurb: 'Punches close bugs and yanks the lane' },
  frostmagnet: { label: 'Frost Magnet', cost: 90, hp: 150, blurb: 'Icy studs plus a magnet yank' },
  spikymagnet: { label: 'Spiky Magnet', cost: 80, hp: Infinity, blurb: 'Floor spikes that yank walkers backward' },
  stickymagnet: { label: 'Sticky Magnet', cost: 70, hp: Infinity, blurb: 'Floor glue that yanks walkers backward' },
  magnetbank: { label: 'Magnet Bank', cost: 70, hp: 90, blurb: 'Yanks bugs and gathers bricks' },
  magnetmine: { label: 'Magnet Mine', cost: 80, hp: Infinity, blurb: 'Yanks walkers, then explodes' },
  magnetspring: { label: 'Magnet Spring', cost: 90, hp: 190, blurb: 'Spring-punches flyers and yanks the lane' },
  zapmagnet: { label: 'Zap Magnet', cost: 90, hp: 150, blurb: 'Electric studs plus a magnet yank' },
  acidmagnet: { label: 'Acid Magnet', cost: 90, hp: 160, blurb: 'Acid studs plus a magnet yank' },
  trickmagnet: { label: 'Trick Magnet', cost: 90, hp: 150, blurb: 'Disguised magnet. Surprise hit, then yanks' },
  megamagnet: { label: 'Mega Magnet', cost: 80, hp: 260, blurb: 'Stronger yank and a longer hold' },
  magnetboomerang: { label: 'Magnet Boomerang', cost: 90, hp: 180, blurb: 'Throws a boomerang and yanks the lane' },
  laser: { label: 'Laser Brick', cost: 60, hp: 110, blurb: 'Fires a beam that hits every bug in its row' },
  repair: { label: 'Repair Brick', cost: 40, hp: 100, blurb: 'Slowly fixes the Legos next to it' },
  laserfort: { label: 'Laser Fort', cost: 100, hp: 420, blurb: 'Blocks and fires a row laser' },
  lasershooter: { label: 'Laser Shooter', cost: 110, hp: 150, blurb: 'Fires studs and a row laser' },
  skylaser: { label: 'Sky Laser', cost: 110, hp: 150, blurb: 'Lobs studs and fires a row laser' },
  laserfist: { label: 'Laser Fist', cost: 110, hp: 270, blurb: 'Punches close bugs and fires a row laser' },
  frostlaser: { label: 'Frost Laser', cost: 110, hp: 150, blurb: 'Icy studs plus a row laser' },
  spikylaser: { label: 'Spiky Laser', cost: 100, hp: Infinity, blurb: 'Floor spikes that also fire a row laser' },
  stickylaser: { label: 'Sticky Laser', cost: 90, hp: Infinity, blurb: 'Floor glue that also fires a row laser' },
  laserbank: { label: 'Laser Bank', cost: 90, hp: 90, blurb: 'Fires a row laser and gathers bricks' },
  lasermine: { label: 'Laser Mine', cost: 100, hp: Infinity, blurb: 'Fires a row laser until a walker sets it off' },
  springlaser: { label: 'Spring Laser', cost: 110, hp: 190, blurb: 'Spring-punches flyers and fires a row laser' },
  zaplaser: { label: 'Zap Laser', cost: 110, hp: 150, blurb: 'Electric studs plus a row laser' },
  acidlaser: { label: 'Acid Laser', cost: 110, hp: 160, blurb: 'Acid studs plus a row laser' },
  tricklaser: { label: 'Trick Laser', cost: 110, hp: 150, blurb: 'Disguised laser. Surprise hit, then fires' },
  laserboomerang: { label: 'Laser Boomerang', cost: 110, hp: 170, blurb: 'Throws a boomerang and fires a row laser' },
  lasermagnet: { label: 'Laser Magnet', cost: 100, hp: 200, blurb: 'Yanks the lane and fires a row laser' },
  repairfort: { label: 'Repair Fort', cost: 80, hp: 440, blurb: 'Blocks and slowly fixes nearby Legos' },
  repairshooter: { label: 'Repair Shooter', cost: 90, hp: 150, blurb: 'Fires studs and slowly fixes nearby Legos' },
  repairlobber: { label: 'Repair Lobber', cost: 90, hp: 150, blurb: 'Lobs studs and slowly fixes nearby Legos' },
  repairfist: { label: 'Repair Fist', cost: 90, hp: 270, blurb: 'Punches close bugs and slowly fixes nearby Legos' },
  frostrepair: { label: 'Frost Repair', cost: 90, hp: 150, blurb: 'Icy studs plus a slow repair pulse' },
  spikyrepair: { label: 'Spiky Repair', cost: 80, hp: Infinity, blurb: 'Floor spikes that slowly fix nearby Legos' },
  stickyrepair: { label: 'Sticky Repair', cost: 70, hp: Infinity, blurb: 'Floor glue that slowly fixes nearby Legos' },
  repairbank: { label: 'Repair Bank', cost: 70, hp: 90, blurb: 'Gathers bricks and slowly fixes nearby Legos' },
  repairmine: { label: 'Repair Mine', cost: 80, hp: Infinity, blurb: 'Slowly fixes nearby Legos, then explodes' },
  springrepair: { label: 'Spring Repair', cost: 90, hp: 190, blurb: 'Spring-punches flyers and slowly fixes nearby Legos' },
  zaprepair: { label: 'Zap Repair', cost: 90, hp: 150, blurb: 'Electric studs plus a slow repair pulse' },
  acidrepair: { label: 'Acid Repair', cost: 90, hp: 160, blurb: 'Acid studs plus a slow repair pulse' },
  trickrepair: { label: 'Trick Repair', cost: 90, hp: 150, blurb: 'Disguised repair. Surprise hit, then fixes neighbors' },
  repairboomerang: { label: 'Repair Boomerang', cost: 90, hp: 170, blurb: 'Throws a boomerang and slowly fixes nearby Legos' },
  repairmagnet: { label: 'Repair Magnet', cost: 80, hp: 200, blurb: 'Yanks the lane and slowly fixes nearby Legos' },
  repairlaser: { label: 'Repair Laser', cost: 100, hp: 160, blurb: 'Fires a row laser and slowly fixes nearby Legos' },
  /** Boomerang + Boomerang + Boomerang. `cost` is 50 + 50 + 50. You pay only the third piece. */
  boomerangstorm: { label: 'Boomerang Storm', cost: 150, hp: 190, blurb: 'Throws three boomerangs at once' },
  supermagnet: { label: 'Super Magnet', cost: 120, hp: 280, blurb: 'Pulls bugs back in its row and the rows next to it' },
  prismlaser: { label: 'Prism Laser', cost: 160, hp: 180, blurb: 'Beam that chills and zaps' },
  meltdownlaser: { label: 'Meltdown Laser', cost: 150, hp: 180, blurb: 'Melty beam that blows up shells' },
  lasercastle: { label: 'Laser Castle', cost: 140, hp: 420, blurb: 'Tough wall. Beam that fixes nearby Legos' },
  starblaster: { label: 'Star Blaster', cost: 160, hp: 180, blurb: 'Fires studs, a beam and a boomerang' },
  spikepit: { label: 'Spike Pit', cost: 110, hp: Infinity, blurb: 'Pulls bugs back onto sticky spikes' },
  surpriseparty: { label: 'Surprise Party', cost: 130, hp: Infinity, blurb: 'Pretends to be a bug, pulls bugs close, then goes boom' },
  fixitfactory: { label: 'Fix-It Factory', cost: 110, hp: 380, blurb: 'Collects bricks and fixes nearby Legos faster' },
  skysweeper: { label: 'Sky Sweeper', cost: 150, hp: 190, blurb: 'Boomerang that hits flyers out and back' },
  iceknight: { label: 'Ice Knight', cost: 140, hp: 300, blurb: 'Punches, chills bugs and fixes friends' },
  thundertrick: { label: 'Thunder Trick', cost: 150, hp: 170, blurb: 'Pretends to be a bug, then zaps everything around it' },
};

const MERGE_PAIRS: ReadonlyArray<readonly [ToolKind, ToolKind, MergeKind]> = [
  ['shooter', 'wall', 'bastion'],
  ['shooter', 'trap', 'missiler'],
  ['wall', 'trap', 'sticky'],
  ['shooter', 'shooter', 'twin'],
  ['wall', 'wall', 'spike'],
  ['ice', 'lobber', 'haillobber'],
  ['ice', 'smacker', 'frostfist'],
  ['lobber', 'smacker', 'crashlobber'],
  ['ice', 'wall', 'glacier'],
  ['lobber', 'wall', 'skybastion'],
  ['smacker', 'wall', 'fortfist'],
  ['ice', 'shooter', 'frostrepeater'],
  ['lobber', 'shooter', 'skyrepeater'],
  ['smacker', 'shooter', 'brawler'],
  ['ice', 'trap', 'permafrost'],
  ['lobber', 'trap', 'goolobber'],
  ['smacker', 'trap', 'stickyslammer'],
  ['ice', 'ice', 'blizzard'],
  ['lobber', 'lobber', 'twinlobber'],
  ['smacker', 'smacker', 'megasmacker'],
  ['spikebrick', 'wall', 'thornfort'],
  ['spikebrick', 'shooter', 'quillshooter'],
  ['spikebrick', 'lobber', 'burrlobber'],
  ['spikebrick', 'smacker', 'spikedfist'],
  ['spikebrick', 'ice', 'iciclespike'],
  ['spikebrick', 'trap', 'razorgoo'],
  ['spikebrick', 'spikebrick', 'megaspikes'],
  ['gatherer', 'wall', 'vaultwall'],
  ['gatherer', 'shooter', 'coinshooter'],
  ['gatherer', 'lobber', 'skyharvester'],
  ['gatherer', 'smacker', 'goldknuckle'],
  ['gatherer', 'ice', 'frostbank'],
  ['gatherer', 'spikebrick', 'spikemint'],
  ['gatherer', 'trap', 'stickymint'],
  ['gatherer', 'gatherer', 'turbogatherer'],
  ['gatherer', 'blaster', 'jackpotmine'],
  ['gatherer', 'spring', 'skybank'],
  ['blaster', 'wall', 'blastwall'],
  ['blaster', 'shooter', 'boomshooter'],
  ['blaster', 'lobber', 'mortarlobber'],
  ['blaster', 'smacker', 'boomfist'],
  ['blaster', 'ice', 'cryomine'],
  ['blaster', 'spikebrick', 'shrapnelmine'],
  ['blaster', 'trap', 'stickybomb'],
  ['blaster', 'blaster', 'megablaster'],
  ['blaster', 'spring', 'flakspring'],
  ['spring', 'wall', 'bouncerfort'],
  ['spring', 'shooter', 'antiairturret'],
  ['spring', 'lobber', 'springlobber'],
  ['spring', 'smacker', 'doublepuncher'],
  ['spring', 'ice', 'frostspring'],
  ['spring', 'spikebrick', 'spikespring'],
  ['spring', 'trap', 'snarespring'],
  ['spring', 'spring', 'superspring'],
  ['tingling', 'wall', 'shockwall'],
  ['tingling', 'shooter', 'sparkrepeater'],
  ['tingling', 'lobber', 'stormlobber'],
  ['tingling', 'smacker', 'thunderfist'],
  ['tingling', 'ice', 'frostvolt'],
  ['tingling', 'spikebrick', 'voltspikes'],
  ['tingling', 'trap', 'staticglue'],
  ['tingling', 'gatherer', 'sparkbank'],
  ['tingling', 'blaster', 'empmine'],
  ['tingling', 'spring', 'zapspring'],
  ['corroding', 'wall', 'acidwall'],
  ['corroding', 'shooter', 'venomrepeater'],
  ['corroding', 'lobber', 'acidmortar'],
  ['corroding', 'smacker', 'meltknuckle'],
  ['corroding', 'ice', 'slushacid'],
  ['corroding', 'spikebrick', 'acidspikes'],
  ['corroding', 'trap', 'acidpuddle'],
  ['corroding', 'gatherer', 'acidmint'],
  ['corroding', 'blaster', 'meltbomb'],
  ['corroding', 'spring', 'acidspring'],
  ['tingling', 'corroding', 'acidzapper'],
  ['tingling', 'tingling', 'voltcannon'],
  ['corroding', 'corroding', 'acidblaster'],
  ['bricktrick', 'wall', 'trickwall'],
  ['bricktrick', 'shooter', 'trickshot'],
  ['bricktrick', 'lobber', 'tricklob'],
  ['bricktrick', 'smacker', 'trickpunch'],
  ['bricktrick', 'ice', 'frosttrick'],
  ['bricktrick', 'spikebrick', 'spiketrick'],
  ['bricktrick', 'trap', 'gluetrick'],
  ['bricktrick', 'gatherer', 'trickbank'],
  ['bricktrick', 'blaster', 'trickbomb'],
  ['bricktrick', 'spring', 'trickspring'],
  ['bricktrick', 'tingling', 'zaptrick'],
  ['bricktrick', 'corroding', 'melttrick'],
  ['bricktrick', 'bricktrick', 'doubletrick'],
  ['boomerang', 'wall', 'boomerangfort'],
  ['boomerang', 'shooter', 'boomerangshooter'],
  ['boomerang', 'lobber', 'skyboomerang'],
  ['boomerang', 'smacker', 'boomerangfist'],
  ['boomerang', 'ice', 'frostboomerang'],
  ['boomerang', 'spikebrick', 'spikyboomerang'],
  ['boomerang', 'trap', 'stickyboomerang'],
  ['boomerang', 'gatherer', 'boomerangbank'],
  ['boomerang', 'blaster', 'boomboomerang'],
  ['boomerang', 'spring', 'springboomerang'],
  ['boomerang', 'tingling', 'zapboomerang'],
  ['boomerang', 'corroding', 'acidboomerang'],
  ['boomerang', 'bricktrick', 'trickboomerang'],
  ['boomerang', 'boomerang', 'twinboomerang'],
  ['magnet', 'wall', 'magnetwall'],
  ['magnet', 'shooter', 'magnetshooter'],
  ['magnet', 'lobber', 'magnetlobber'],
  ['magnet', 'smacker', 'magnetfist'],
  ['magnet', 'ice', 'frostmagnet'],
  ['magnet', 'spikebrick', 'spikymagnet'],
  ['magnet', 'trap', 'stickymagnet'],
  ['magnet', 'gatherer', 'magnetbank'],
  ['magnet', 'blaster', 'magnetmine'],
  ['magnet', 'spring', 'magnetspring'],
  ['magnet', 'tingling', 'zapmagnet'],
  ['magnet', 'corroding', 'acidmagnet'],
  ['magnet', 'bricktrick', 'trickmagnet'],
  ['magnet', 'magnet', 'megamagnet'],
  ['boomerang', 'magnet', 'magnetboomerang'],
  ['laser', 'wall', 'laserfort'],
  ['laser', 'shooter', 'lasershooter'],
  ['laser', 'lobber', 'skylaser'],
  ['laser', 'smacker', 'laserfist'],
  ['laser', 'ice', 'frostlaser'],
  ['laser', 'spikebrick', 'spikylaser'],
  ['laser', 'trap', 'stickylaser'],
  ['laser', 'gatherer', 'laserbank'],
  ['laser', 'blaster', 'lasermine'],
  ['laser', 'spring', 'springlaser'],
  ['laser', 'tingling', 'zaplaser'],
  ['laser', 'corroding', 'acidlaser'],
  ['laser', 'bricktrick', 'tricklaser'],
  ['laser', 'boomerang', 'laserboomerang'],
  ['laser', 'magnet', 'lasermagnet'],
  ['repair', 'wall', 'repairfort'],
  ['repair', 'shooter', 'repairshooter'],
  ['repair', 'lobber', 'repairlobber'],
  ['repair', 'smacker', 'repairfist'],
  ['repair', 'ice', 'frostrepair'],
  ['repair', 'spikebrick', 'spikyrepair'],
  ['repair', 'trap', 'stickyrepair'],
  ['repair', 'gatherer', 'repairbank'],
  ['repair', 'blaster', 'repairmine'],
  ['repair', 'spring', 'springrepair'],
  ['repair', 'tingling', 'zaprepair'],
  ['repair', 'corroding', 'acidrepair'],
  ['repair', 'bricktrick', 'trickrepair'],
  ['repair', 'boomerang', 'repairboomerang'],
  ['repair', 'magnet', 'repairmagnet'],
  ['laser', 'repair', 'repairlaser'],
];

function pairMatch(a: TowerKind, b: TowerKind, x: ToolKind, y: ToolKind) {
  return (a === x && b === y) || (a === y && b === x);
}

const TRIPLE_RECIPES: ReadonlyArray<readonly [ToolKind, ToolKind, ToolKind, TripleKind]> = [
  ['wall', 'shooter', 'trap', 'missilefort'],
  ['shooter', 'shooter', 'shooter', 'tripleshot'],
  ['wall', 'wall', 'wall', 'megafortress'],
  ['ice', 'tingling', 'corroding', 'elementcannon'],
  ['lobber', 'blaster', 'ice', 'frostmortar'],
  ['smacker', 'spring', 'spikebrick', 'spikedbruiser'],
  ['wall', 'gatherer', 'shooter', 'coinbastion'],
  ['trap', 'spikebrick', 'blaster', 'hazardfloor'],
  ['lobber', 'spring', 'tingling', 'stormsky'],
  ['smacker', 'corroding', 'blaster', 'meltcrusher'],
  ['gatherer', 'gatherer', 'gatherer', 'megagatherer'],
  ['ice', 'trap', 'spikebrick', 'frozenrazor'],
  ['boomerang', 'boomerang', 'boomerang', 'boomerangstorm'],
  ['magnet', 'magnet', 'magnet', 'supermagnet'],
  ['laser', 'ice', 'tingling', 'prismlaser'],
  ['laser', 'corroding', 'blaster', 'meltdownlaser'],
  ['laser', 'repair', 'wall', 'lasercastle'],
  ['laser', 'boomerang', 'shooter', 'starblaster'],
  ['magnet', 'spikebrick', 'trap', 'spikepit'],
  ['bricktrick', 'magnet', 'blaster', 'surpriseparty'],
  ['repair', 'gatherer', 'wall', 'fixitfactory'],
  ['boomerang', 'lobber', 'spring', 'skysweeper'],
  ['repair', 'smacker', 'ice', 'iceknight'],
  ['bricktrick', 'tingling', 'lobber', 'thundertrick'],
];

export const TRIPLE_ORDER: TripleKind[] = TRIPLE_RECIPES.map((r) => r[3]);

function trioMatch(a: ToolKind, b: ToolKind, c: ToolKind, x: ToolKind, y: ToolKind, z: ToolKind) {
  const got = [a, b, c].sort().join();
  const want = [x, y, z].sort().join();
  return got === want;
}

function tripleFromPieces(a: ToolKind, b: ToolKind, c: ToolKind): TripleKind | null {
  for (const [x, y, z, into] of TRIPLE_RECIPES) {
    if (trioMatch(a, b, c, x, y, z)) return into;
  }
  return null;
}

/**
 * Dropping `placed` onto `existing`.
 * Bastion works on every level. Every other merge needs `extraMerges` (Level 2+).
 * A two-Lego merge can take one matching third piece. A triple cannot merge again.
 */
export function mergeInto(placed: TowerKind, existing: TowerKind, extraMerges: boolean): AnyMergeKind | null {
  if (pairMatch(placed, existing, 'shooter', 'wall')) return 'bastion';
  if (!extraMerges) return null;
  if (isToolKind(placed) && isToolKind(existing)) {
    for (const [a, b, into] of MERGE_PAIRS) {
      if (into === 'bastion') continue;
      if (pairMatch(placed, existing, a, b)) return into;
    }
    return null;
  }
  if (!isToolKind(placed)) return null;
  const parents = mergeParents(existing);
  if (!parents) return null;
  return tripleFromPieces(parents[0], parents[1], placed);
}

/** True when dropping `placed` onto `existing` should become a Bastion. */
export function isBastionMerge(placed: TowerKind, existing: TowerKind): boolean {
  return mergeInto(placed, existing, false) === 'bastion';
}

/** The two base Legos that make a merged tower. Null for a toolbar piece or a triple. */
export function mergeParents(kind: TowerKind): readonly [ToolKind, ToolKind] | null {
  for (const [a, b, into] of MERGE_PAIRS) {
    if (into === kind) return [a, b];
  }
  return null;
}

/** The three base Legos that make a triple. Null otherwise. */
export function tripleParents(kind: TowerKind): readonly [ToolKind, ToolKind, ToolKind] | null {
  for (const [a, b, c, into] of TRIPLE_RECIPES) {
    if (into === kind) return [a, b, c];
  }
  return null;
}

export function isTripleKind(kind: TowerKind): kind is TripleKind {
  return tripleParents(kind) !== null;
}

export function isAnyMergeKind(kind: TowerKind): kind is AnyMergeKind {
  return mergeParents(kind) !== null || isTripleKind(kind);
}

export const MERGE_CUE: Record<AnyMergeKind, readonly [string, string]> = {
  bastion: ['MERGE!', 'BASTION!'],
  missiler: ['MISSILE!', 'LOCK ON!'],
  sticky: ['STICKY!', 'SPLAT!'],
  twin: ['TWIN!', 'DOUBLE!'],
  spike: ['SPIKES!', 'SNAG!'],
  haillobber: ['HAIL!', 'LOB!'],
  frostfist: ['FROST!', 'FIST!'],
  crashlobber: ['CRASH!', 'SLAM!'],
  glacier: ['GLACIER!', 'CHILL!'],
  skybastion: ['SKY!', 'BASTION!'],
  fortfist: ['FORT!', 'FIST!'],
  frostrepeater: ['FROST!', 'REPEAT!'],
  skyrepeater: ['SKY!', 'REPEAT!'],
  brawler: ['BRAWL!', 'TURRET!'],
  permafrost: ['PERMA!', 'FROST!'],
  goolobber: ['GOO!', 'LOB!'],
  stickyslammer: ['STICKY!', 'SLAM!'],
  blizzard: ['BLIZZARD!', 'DOUBLE!'],
  twinlobber: ['TWIN!', 'LOB!'],
  megasmacker: ['MEGA!', 'SMACK!'],
  thornfort: ['THORN!', 'FORT!'],
  quillshooter: ['QUILL!', 'SPIKE!'],
  burrlobber: ['BURR!', 'LOB!'],
  spikedfist: ['SPIKE!', 'FIST!'],
  iciclespike: ['ICICLE!', 'SPIKE!'],
  razorgoo: ['RAZOR!', 'GOO!'],
  megaspikes: ['MEGA!', 'SPIKES!'],
  vaultwall: ['VAULT!', 'WALL!'],
  coinshooter: ['COIN!', 'SHOT!'],
  skyharvester: ['SKY!', 'HARVEST!'],
  goldknuckle: ['GOLD!', 'KNUCKLE!'],
  frostbank: ['FROST!', 'BANK!'],
  spikemint: ['SPIKE!', 'MINT!'],
  stickymint: ['STICKY!', 'MINT!'],
  turbogatherer: ['TURBO!', 'GATHER!'],
  jackpotmine: ['JACKPOT!', 'MINE!'],
  skybank: ['SKY!', 'BANK!'],
  blastwall: ['BLAST!', 'WALL!'],
  boomshooter: ['BOOM!', 'SHOT!'],
  mortarlobber: ['MORTAR!', 'LOB!'],
  boomfist: ['BOOM!', 'FIST!'],
  cryomine: ['CRYO!', 'MINE!'],
  shrapnelmine: ['SHRAPNEL!', 'MINE!'],
  stickybomb: ['STICKY!', 'BOMB!'],
  megablaster: ['MEGA!', 'BLAST!'],
  flakspring: ['FLAK!', 'SPRING!'],
  bouncerfort: ['BOUNCE!', 'FORT!'],
  antiairturret: ['ANTI-AIR!', 'TURRET!'],
  springlobber: ['SPRING!', 'LOB!'],
  doublepuncher: ['DOUBLE!', 'PUNCH!'],
  frostspring: ['FROST!', 'SPRING!'],
  spikespring: ['SPIKE!', 'SPRING!'],
  snarespring: ['SNARE!', 'SPRING!'],
  superspring: ['SUPER!', 'SPRING!'],
  shockwall: ['SHOCK!', 'WALL!'],
  sparkrepeater: ['SPARK!', 'REPEAT!'],
  stormlobber: ['STORM!', 'LOB!'],
  thunderfist: ['THUNDER!', 'FIST!'],
  frostvolt: ['FROST!', 'VOLT!'],
  voltspikes: ['VOLT!', 'SPIKES!'],
  staticglue: ['STATIC!', 'GLUE!'],
  sparkbank: ['SPARK!', 'BANK!'],
  empmine: ['EMP!', 'MINE!'],
  zapspring: ['ZAP!', 'SPRING!'],
  acidwall: ['ACID!', 'WALL!'],
  venomrepeater: ['VENOM!', 'REPEAT!'],
  acidmortar: ['ACID!', 'MORTAR!'],
  meltknuckle: ['MELT!', 'KNUCKLE!'],
  slushacid: ['SLUSH!', 'ACID!'],
  acidspikes: ['ACID!', 'SPIKES!'],
  acidpuddle: ['ACID!', 'PUDDLE!'],
  acidmint: ['ACID!', 'MINT!'],
  meltbomb: ['MELT!', 'BOMB!'],
  acidspring: ['ACID!', 'SPRING!'],
  acidzapper: ['ACID!', 'ZAP!'],
  voltcannon: ['VOLT!', 'CANNON!'],
  acidblaster: ['ACID!', 'BLAST!'],
  missilefort: ['TRIPLE!', 'MISSILE FORT!'],
  tripleshot: ['TRIPLE!', 'SHOT!'],
  megafortress: ['TRIPLE!', 'FORTRESS!'],
  elementcannon: ['TRIPLE!', 'ELEMENTS!'],
  frostmortar: ['TRIPLE!', 'MORTAR!'],
  spikedbruiser: ['TRIPLE!', 'BRUISER!'],
  coinbastion: ['TRIPLE!', 'BASTION!'],
  hazardfloor: ['TRIPLE!', 'HAZARD!'],
  stormsky: ['TRIPLE!', 'STORM!'],
  meltcrusher: ['TRIPLE!', 'CRUSH!'],
  megagatherer: ['TRIPLE!', 'GATHER!'],
  frozenrazor: ['TRIPLE!', 'RAZOR!'],
  boomerangstorm: ['TRIPLE!', 'BOOMERS!'],
  supermagnet: ['TRIPLE!', 'MAGNET!'],
  prismlaser: ['TRIPLE!', 'PRISM!'],
  meltdownlaser: ['TRIPLE!', 'MELTDOWN!'],
  lasercastle: ['TRIPLE!', 'CASTLE!'],
  starblaster: ['TRIPLE!', 'STAR!'],
  spikepit: ['TRIPLE!', 'PIT!'],
  surpriseparty: ['TRIPLE!', 'PARTY!'],
  fixitfactory: ['TRIPLE!', 'FACTORY!'],
  skysweeper: ['TRIPLE!', 'SWEEP!'],
  iceknight: ['TRIPLE!', 'KNIGHT!'],
  thundertrick: ['TRIPLE!', 'THUNDER!'],
  trickwall: ['TRICK!', 'WALL!'],
  trickshot: ['TRICK!', 'SHOT!'],
  tricklob: ['TRICK!', 'LOB!'],
  trickpunch: ['TRICK!', 'PUNCH!'],
  frosttrick: ['FROST!', 'TRICK!'],
  spiketrick: ['SPIKE!', 'TRICK!'],
  gluetrick: ['GLUE!', 'TRICK!'],
  trickbank: ['TRICK!', 'BANK!'],
  trickbomb: ['TRICK!', 'BOMB!'],
  trickspring: ['TRICK!', 'SPRING!'],
  zaptrick: ['ZAP!', 'TRICK!'],
  melttrick: ['MELT!', 'TRICK!'],
  doubletrick: ['DOUBLE!', 'TRICK!'],
  boomerangfort: ['BOOMER!', 'FORT!'],
  boomerangshooter: ['BOOMER!', 'SHOT!'],
  skyboomerang: ['SKY!', 'BOOMER!'],
  boomerangfist: ['BOOMER!', 'FIST!'],
  frostboomerang: ['FROST!', 'BOOMER!'],
  spikyboomerang: ['SPIKY!', 'BOOMER!'],
  stickyboomerang: ['STICKY!', 'BOOMER!'],
  boomerangbank: ['BOOMER!', 'BANK!'],
  boomboomerang: ['BOOM!', 'BOOMER!'],
  springboomerang: ['SPRING!', 'BOOMER!'],
  zapboomerang: ['ZAP!', 'BOOMER!'],
  acidboomerang: ['ACID!', 'BOOMER!'],
  trickboomerang: ['TRICK!', 'BOOMER!'],
  twinboomerang: ['TWIN!', 'BOOMER!'],
  magnetwall: ['MAGNET!', 'WALL!'],
  magnetshooter: ['MAGNET!', 'SHOT!'],
  magnetlobber: ['MAGNET!', 'LOB!'],
  magnetfist: ['MAGNET!', 'FIST!'],
  frostmagnet: ['FROST!', 'MAGNET!'],
  spikymagnet: ['SPIKY!', 'MAGNET!'],
  stickymagnet: ['STICKY!', 'MAGNET!'],
  magnetbank: ['MAGNET!', 'BANK!'],
  magnetmine: ['MAGNET!', 'MINE!'],
  magnetspring: ['MAGNET!', 'SPRING!'],
  zapmagnet: ['ZAP!', 'MAGNET!'],
  acidmagnet: ['ACID!', 'MAGNET!'],
  trickmagnet: ['TRICK!', 'MAGNET!'],
  megamagnet: ['MEGA!', 'MAGNET!'],
  magnetboomerang: ['MAGNET!', 'BOOMER!'],
  laserfort: ['LASER!', 'FORT!'],
  lasershooter: ['LASER!', 'SHOT!'],
  skylaser: ['SKY!', 'LASER!'],
  laserfist: ['LASER!', 'FIST!'],
  frostlaser: ['FROST!', 'LASER!'],
  spikylaser: ['SPIKY!', 'LASER!'],
  stickylaser: ['STICKY!', 'LASER!'],
  laserbank: ['LASER!', 'BANK!'],
  lasermine: ['LASER!', 'MINE!'],
  springlaser: ['SPRING!', 'LASER!'],
  zaplaser: ['ZAP!', 'LASER!'],
  acidlaser: ['ACID!', 'LASER!'],
  tricklaser: ['TRICK!', 'LASER!'],
  laserboomerang: ['LASER!', 'BOOMER!'],
  lasermagnet: ['LASER!', 'MAGNET!'],
  repairfort: ['REPAIR!', 'FORT!'],
  repairshooter: ['REPAIR!', 'SHOT!'],
  repairlobber: ['REPAIR!', 'LOB!'],
  repairfist: ['REPAIR!', 'FIST!'],
  frostrepair: ['FROST!', 'REPAIR!'],
  spikyrepair: ['SPIKY!', 'REPAIR!'],
  stickyrepair: ['STICKY!', 'REPAIR!'],
  repairbank: ['REPAIR!', 'BANK!'],
  repairmine: ['REPAIR!', 'MINE!'],
  springrepair: ['SPRING!', 'REPAIR!'],
  zaprepair: ['ZAP!', 'REPAIR!'],
  acidrepair: ['ACID!', 'REPAIR!'],
  trickrepair: ['TRICK!', 'REPAIR!'],
  repairboomerang: ['REPAIR!', 'BOOMER!'],
  repairmagnet: ['REPAIR!', 'MAGNET!'],
  repairlaser: ['REPAIR!', 'LASER!'],
};

/** Toolbar on every level and in Endless. Merges stay off the buttons. */
export const TOOL_PAGE_1: ToolKind[] = ['wall', 'shooter', 'lobber', 'smacker', 'ice'];
export const TOOL_PAGE_2: ToolKind[] = ['spikebrick', 'trap', 'gatherer', 'blaster', 'spring'];
export const TOOL_PAGE_3: ToolKind[] = ['tingling', 'corroding', 'bricktrick', 'boomerang', 'magnet'];
export const TOOL_PAGE_4: ToolKind[] = ['laser', 'repair'];
export const TOOL_ORDER: ToolKind[] = [...TOOL_PAGE_1, ...TOOL_PAGE_2, ...TOOL_PAGE_3, ...TOOL_PAGE_4];
export const TOOL_PAGE_COUNT = 4;
export type ToolPage = 0 | 1 | 2 | 3;

export function toolsOnPage(page: ToolPage): ToolKind[] {
  if (page === 0) return TOOL_PAGE_1;
  if (page === 1) return TOOL_PAGE_2;
  if (page === 2) return TOOL_PAGE_3;
  return TOOL_PAGE_4;
}

export function nextToolPage(page: ToolPage): ToolPage {
  return ((page + 1) % TOOL_PAGE_COUNT) as ToolPage;
}

export function isToolKind(kind: TowerKind): kind is ToolKind {
  return (TOOL_ORDER as readonly string[]).includes(kind);
}

export function isTrapKind(kind: TowerKind): boolean {
  return (
    kind === 'trap' ||
    kind === 'permafrost' ||
    kind === 'razorgoo' ||
    kind === 'stickymint' ||
    kind === 'stickybomb' ||
    kind === 'staticglue' ||
    kind === 'acidpuddle' ||
    kind === 'hazardfloor' ||
    kind === 'frozenrazor' ||
    kind === 'gluetrick' ||
    kind === 'stickyboomerang' ||
    kind === 'stickymagnet' ||
    kind === 'stickylaser' ||
    kind === 'stickyrepair' ||
    kind === 'spikepit'
  );
}

export function isMineKind(kind: TowerKind): boolean {
  return (
    kind === 'blaster' ||
    kind === 'jackpotmine' ||
    kind === 'cryomine' ||
    kind === 'shrapnelmine' ||
    kind === 'stickybomb' ||
    kind === 'megablaster' ||
    kind === 'empmine' ||
    kind === 'meltbomb' ||
    kind === 'hazardfloor' ||
    kind === 'trickbomb' ||
    kind === 'boomboomerang' ||
    kind === 'magnetmine' ||
    kind === 'lasermine' ||
    kind === 'repairmine' ||
    kind === 'surpriseparty'
  );
}

/** Brick Blaster and every merge that still explodes like a floor bomb. */
export function isBlasterKind(kind: TowerKind): boolean {
  if (kind === 'blaster') return true;
  if (isMineKind(kind)) return true;
  const parents = mergeParents(kind);
  return !!parents && (parents[0] === 'blaster' || parents[1] === 'blaster');
}

/** Floor plates critters walk over. Includes glue, ice glue, spike floors, and mines. */
export function isFloorKind(kind: TowerKind): boolean {
  return (
    isTrapKind(kind) ||
    kind === 'spikebrick' ||
    kind === 'megaspikes' ||
    kind === 'spikemint' ||
    kind === 'voltspikes' ||
    kind === 'acidspikes' ||
    kind === 'spiketrick' ||
    kind === 'spikyboomerang' ||
    kind === 'spikymagnet' ||
    kind === 'spikylaser' ||
    kind === 'spikyrepair' ||
    kind === 'spikepit' ||
    isMineKind(kind)
  );
}

/** Tall spike walls that snag flyers. */
export function isFlyerSnag(kind: TowerKind): boolean {
  return kind === 'spike' || kind === 'thornfort' || kind === 'bouncerfort' || kind === 'megafortress';
}

export function isSpikeFloor(kind: TowerKind): boolean {
  return (
    kind === 'spikebrick' ||
    kind === 'razorgoo' ||
    kind === 'megaspikes' ||
    kind === 'spikemint' ||
    kind === 'shrapnelmine' ||
    kind === 'voltspikes' ||
    kind === 'acidspikes' ||
    kind === 'hazardfloor' ||
    kind === 'frozenrazor' ||
    kind === 'spiketrick' ||
    kind === 'spikyboomerang' ||
    kind === 'spikymagnet' ||
    kind === 'spikylaser' ||
    kind === 'spikyrepair' ||
    kind === 'spikepit'
  );
}

export function isGatherKind(kind: TowerKind): boolean {
  return (
    kind === 'gatherer' ||
    kind === 'turbogatherer' ||
    kind === 'vaultwall' ||
    kind === 'coinshooter' ||
    kind === 'skyharvester' ||
    kind === 'goldknuckle' ||
    kind === 'frostbank' ||
    kind === 'spikemint' ||
    kind === 'stickymint' ||
    kind === 'skybank' ||
    kind === 'sparkbank' ||
    kind === 'acidmint' ||
    kind === 'coinbastion' ||
    kind === 'megagatherer' ||
    kind === 'trickbank' ||
    kind === 'boomerangbank' ||
    kind === 'magnetbank' ||
    kind === 'laserbank' ||
    kind === 'repairbank' ||
    kind === 'fixitfactory'
  );
}

export function isSpringKind(kind: TowerKind): boolean {
  return (
    kind === 'spring' ||
    kind === 'skybank' ||
    kind === 'flakspring' ||
    kind === 'bouncerfort' ||
    kind === 'antiairturret' ||
    kind === 'springlobber' ||
    kind === 'doublepuncher' ||
    kind === 'frostspring' ||
    kind === 'spikespring' ||
    kind === 'snarespring' ||
    kind === 'superspring' ||
    kind === 'zapspring' ||
    kind === 'acidspring' ||
    kind === 'spikedbruiser' ||
    kind === 'stormsky' ||
    kind === 'trickspring' ||
    kind === 'springboomerang' ||
    kind === 'magnetspring' ||
    kind === 'springlaser' ||
    kind === 'springrepair' ||
    kind === 'skysweeper'
  );
}

export function isIceKind(kind: TowerKind): boolean {
  return (
    kind === 'ice' ||
    kind === 'haillobber' ||
    kind === 'frostfist' ||
    kind === 'glacier' ||
    kind === 'frostrepeater' ||
    kind === 'permafrost' ||
    kind === 'blizzard' ||
    kind === 'frostbank' ||
    kind === 'frostspring' ||
    kind === 'cryomine' ||
    kind === 'frostvolt' ||
    kind === 'slushacid' ||
    kind === 'elementcannon' ||
    kind === 'frostmortar' ||
    kind === 'frozenrazor' ||
    kind === 'frosttrick' ||
    kind === 'frostboomerang' ||
    kind === 'frostmagnet' ||
    kind === 'frostlaser' ||
    kind === 'frostrepair' ||
    kind === 'prismlaser' ||
    kind === 'iceknight'
  );
}

export function isElectricKind(kind: TowerKind): boolean {
  return (
    kind === 'tingling' ||
    kind === 'shockwall' ||
    kind === 'sparkrepeater' ||
    kind === 'stormlobber' ||
    kind === 'thunderfist' ||
    kind === 'frostvolt' ||
    kind === 'voltspikes' ||
    kind === 'staticglue' ||
    kind === 'sparkbank' ||
    kind === 'empmine' ||
    kind === 'zapspring' ||
    kind === 'acidzapper' ||
    kind === 'voltcannon' ||
    kind === 'elementcannon' ||
    kind === 'stormsky' ||
    kind === 'zaptrick' ||
    kind === 'zapboomerang' ||
    kind === 'zapmagnet' ||
    kind === 'zaplaser' ||
    kind === 'zaprepair' ||
    kind === 'prismlaser' ||
    kind === 'thundertrick'
  );
}


function parentsInclude(kind: TowerKind, piece: ToolKind): boolean {
  const pair = mergeParents(kind);
  if (pair && (pair[0] === piece || pair[1] === piece)) return true;
  const triple = tripleParents(kind);
  return !!triple && (triple[0] === piece || triple[1] === piece || triple[2] === piece);
}

/** Boomerang Brick and every merge or triple that still throws a boomerang. */
export function isBoomerangKind(kind: TowerKind): boolean {
  if (kind === 'boomerang') return true;
  return parentsInclude(kind, 'boomerang');
}

/** Magnet Brick and every merge or triple that still yanks bugs backward. */
export function isMagnetKind(kind: TowerKind): boolean {
  if (kind === 'magnet') return true;
  return parentsInclude(kind, 'magnet');
}

/** Laser Brick and every merge or triple that still fires a row beam. */
export function isLaserKind(kind: TowerKind): boolean {
  if (kind === 'laser') return true;
  return parentsInclude(kind, 'laser');
}

/** Repair Brick and every merge or triple that still fixes neighboring Legos. */
export function isRepairKind(kind: TowerKind): boolean {
  if (kind === 'repair') return true;
  return parentsInclude(kind, 'repair');
}

/** Brick Trick and every merge or triple that keeps the disguise. */
export function isTrickKind(kind: TowerKind): boolean {
  if (kind === 'bricktrick') return true;
  return parentsInclude(kind, 'bricktrick');
}

export function isAcidKind(kind: TowerKind): boolean {
  return (
    kind === 'corroding' ||
    kind === 'acidwall' ||
    kind === 'venomrepeater' ||
    kind === 'acidmortar' ||
    kind === 'meltknuckle' ||
    kind === 'slushacid' ||
    kind === 'acidspikes' ||
    kind === 'acidpuddle' ||
    kind === 'acidmint' ||
    kind === 'meltbomb' ||
    kind === 'acidspring' ||
    kind === 'acidzapper' ||
    kind === 'acidblaster' ||
    kind === 'elementcannon' ||
    kind === 'meltcrusher' ||
    kind === 'melttrick' ||
    kind === 'acidboomerang' ||
    kind === 'acidmagnet' ||
    kind === 'acidlaser' ||
    kind === 'acidrepair' ||
    kind === 'meltdownlaser'
  );
}

export interface EnemyStats {
  label: string;
  hp: number;
  speed: number;
  dps: number;
  reward: number;
  /** Multiplier applied to incoming stud damage while the critter is walking or chewing. */
  armor: number;
  /**
   * If set, used instead of `armor` whenever the critter is not chewing a tower.
   * Chomp Crab's shell works this way.
   */
  moveArmor?: number;
  /** Hard shell. Missiles crack it (bonus damage, big CRACK!). Studs do not. */
  shell?: boolean;
  /** Flies over every tower except a Spike Wall. Glue does nothing. Shoot it, or snag it. */
  flying?: boolean;
  /**
   * Flat studs from a Shooter, Bastion, or Twin Shot pass underneath.
   * A Lobber still hits. Missiles miss too — the flyer is above that lane of fire.
   */
  highFly?: boolean;
  /** Molten coat. Regular studs tickle it. Ice cools and shatters the lava. */
  lava?: boolean;
  /** Water-covered. Electricity conducts through the coat. */
  water?: boolean;
  /** Heavy metal armor. Ordinary studs tickle it. Acid melts the plate. */
  metal?: boolean;
  /** Sees through Brick Trick disguises and chews those towers. */
  xray?: boolean;
  /** Bubble shield absorbs the first few hits. */
  bubble?: boolean;
  /** Burrows under the first tower it meets. */
  burrow?: boolean;
  /** Heals nearby bugs. */
  medic?: boolean;
  /** Gets faster each time it takes a hit. */
  rocket?: boolean;
  /** Shiny shell deflects some straight shots. */
  mirror?: boolean;
  /** Freezes the Lego in front of it. */
  freeze?: boolean;
  /** Wraps a Lego in web so it attacks more slowly. */
  web?: boolean;
  /** Fades in and out. Ordinary shots miss while faded. */
  fade?: boolean;
  /** Heals when crawling over Sticky Traps. */
  glueHeal?: boolean;
  /** Charges and smashes the first Lego once. */
  charge?: boolean;
  /** Armored crown. Smacker cracks it. */
  crown?: boolean;
  /** Chews Legos super fast. Repair Brick is the weak spot. */
  termite?: boolean;
  /** Puffs smoke that blocks ordinary shots in its row. Laser Brick cuts through. */
  smoke?: boolean;
  /** Floats over every Lego until a Magnet Brick pulls it down. */
  balloon?: boolean;
  /** Explodes next to a Lego and hurts the Legos around it. */
  bomb?: boolean;
  /** Zigzags between rows. Glue Trap stops it. */
  zigzag?: boolean;
  /** Hides in its shell when hit. Smacker cracks it open. */
  snail?: boolean;
  /** Makes nearby bugs faster. Ice Shock cools it down. */
  glow?: boolean;
  blurb: string;
}

export const ENEMIES: Record<EnemyKind, EnemyStats> = {
  blob: { label: 'Soft Blob', hp: 60, speed: 0.42, dps: 20, reward: 5, armor: 1, blurb: 'Bouncy and slow' },
  beetle: {
    label: 'Armored Beetle',
    hp: 150,
    speed: 0.26,
    dps: 30,
    reward: 15,
    armor: 0.6,
    shell: true,
    blurb: 'Tough shell. Missiles crack it.',
  },
  roller: { label: 'Fast Roller', hp: 40, speed: 1.0, dps: 12, reward: 8, armor: 1, blurb: 'Zooms in fast' },
  pogo: { label: 'Pogo Punk', hp: 64, speed: 0.86, dps: 8, reward: 9, armor: 1, blurb: 'Springs over towers' },
  crab: {
    label: 'Chomp Crab',
    hp: 168,
    speed: 0.3,
    dps: 46,
    reward: 18,
    armor: 1,
    moveArmor: 0.32,
    shell: true,
    blurb: 'Shell holds until it chomps. Missiles crack it.',
  },
  wisp: { label: 'Fog Wisp', hp: 74, speed: 0.38, dps: 16, reward: 7, armor: 1, blurb: 'Hides in the fog' },
  skitter: { label: 'Night Skitter', hp: 44, speed: 1.42, dps: 14, reward: 8, armor: 1, blurb: 'Zips out of the dark' },
  moth: {
    label: 'Shell Moth',
    hp: 96,
    speed: 0.56,
    dps: 8,
    reward: 14,
    armor: 0.35,
    shell: true,
    flying: true,
    blurb: 'Flies over plain walls. Spikes snag it. Missiles crack the shell.',
  },
  flyingAnt: {
    label: 'Flying Ant',
    hp: 60,
    speed: 1.0,
    dps: 10,
    reward: 11,
    armor: 1,
    flying: true,
    highFly: true,
    blurb: 'Flies high. Flat studs miss. Lobbers hit it. Spikes snag it.',
  },
  leech: {
    label: 'Lava Leech',
    hp: 140,
    speed: 0.37,
    dps: 28,
    reward: 16,
    armor: 0.35,
    lava: true,
    blurb: 'Molten coat. Studs tickle it. Ice cools it.',
  },
  bumble: {
    label: 'Bumble Buzz',
    hp: 58,
    speed: 1.02,
    dps: 9,
    reward: 10,
    armor: 1,
    flying: true,
    highFly: true,
    blurb: 'Flies high. First hit makes it zip. Lobbers hit it.',
  },
  stink: {
    label: 'Stink Bug',
    hp: 118,
    speed: 0.34,
    dps: 18,
    reward: 12,
    armor: 1,
    blurb: 'Puffs a stink cloud that slows nearby towers.',
  },
  flea: {
    label: 'Zippy Flea',
    hp: 36,
    speed: 1.38,
    dps: 8,
    reward: 9,
    armor: 1,
    blurb: 'Hops walls. Floor spikes and glue catch it.',
  },
  kingCrab: {
    label: 'King Crab',
    hp: 780,
    speed: 0.26,
    dps: 78,
    reward: 42,
    armor: 0.28,
    moveArmor: 0.22,
    shell: true,
    blurb: 'Giant armored crab. Missiles and punches crack the crown shell.',
  },
  skyHornet: {
    label: 'Sky Hornet',
    hp: 460,
    speed: 0.92,
    dps: 16,
    reward: 36,
    armor: 1,
    flying: true,
    highFly: true,
    blurb: 'Giant flying hornet. Flat studs miss. Lobbers and spikes hit it.',
  },
  magmaQueen: {
    label: 'Magma Queen',
    hp: 640,
    speed: 0.3,
    dps: 34,
    reward: 38,
    armor: 0.32,
    lava: true,
    blurb: 'Molten queen. Studs tickle her. Ice cools her. She spawns leeches.',
  },
  sapBeetle: {
    label: 'Sap Beetle',
    hp: 92,
    speed: 0.7,
    dps: 10,
    reward: 14,
    armor: 1,
    blurb: 'Zaps a tower offline for 4 seconds. Floor traps ignore the zap.',
  },
  ironHornet: {
    label: 'Iron Hornet',
    hp: 88,
    speed: 0.78,
    dps: 12,
    reward: 16,
    armor: 0.38,
    shell: true,
    flying: true,
    blurb: 'Armored flyer. Spring Hitter cracks the flying shell.',
  },
  shellTank: {
    label: 'Shell Tank',
    hp: 260,
    speed: 0.18,
    dps: 36,
    reward: 22,
    armor: 0.28,
    shell: true,
    blurb: 'Slow armored tank. Brick Blaster cracks the shell.',
  },
  thief: {
    label: 'Brick Thief',
    hp: 70,
    speed: 0.62,
    dps: 14,
    reward: 12,
    armor: 1,
    blurb: 'Steals bricks while chewing. Guard the Gatherers.',
  },
  hopper: {
    label: 'Spring Hopper',
    hp: 54,
    speed: 0.92,
    dps: 10,
    reward: 11,
    armor: 1,
    blurb: 'Leaps over blocking walls. Floor traps still catch it.',
  },
  splitMite: {
    label: 'Split Mite',
    hp: 84,
    speed: 0.4,
    dps: 16,
    reward: 10,
    armor: 1,
    blurb: 'Pops into two tiny mites when defeated.',
  },
  miniMite: {
    label: 'Mini Mite',
    hp: 22,
    speed: 1.15,
    dps: 8,
    reward: 3,
    armor: 1,
    blurb: 'Tiny and fast. Does not split again.',
  },
  lakeLice: {
    label: 'Lake Lice',
    hp: 150,
    speed: 0.4,
    dps: 24,
    reward: 14,
    armor: 0.62,
    water: true,
    blurb: 'Water-covered runner. Tingling Studder zaps it.',
  },
  metalAnt: {
    label: 'Metal Ant',
    hp: 280,
    speed: 0.2,
    dps: 34,
    reward: 20,
    armor: 0.22,
    shell: true,
    metal: true,
    blurb: 'Steel armor. Ordinary studs tickle it. Corroding Stud melts it.',
  },
  xray: {
    label: 'X-Ray Bug',
    hp: 188,
    speed: 0.33,
    dps: 30,
    reward: 16,
    armor: 0.3,
    shell: true,
    xray: true,
    blurb: 'Sees through Brick Trick. Brick Blaster is the weak spot.',
  },
  bubbleBug: {
    label: 'Bubble Bug',
    hp: 118,
    speed: 0.46,
    dps: 20,
    reward: 12,
    armor: 1,
    bubble: true,
    blurb: 'Bubble shield soaks the first few hits. Boomerang Brick pops it.',
  },
  tunnelWorm: {
    label: 'Tunnel Worm',
    hp: 128,
    speed: 0.58,
    dps: 22,
    reward: 13,
    armor: 1,
    burrow: true,
    blurb: 'Burrows under the first tower. Spike Brick pokes it underground.',
  },
  medicMoth: {
    label: 'Medic Moth',
    hp: 86,
    speed: 0.8,
    dps: 10,
    reward: 14,
    armor: 1,
    flying: true,
    medic: true,
    blurb: 'Flies and heals nearby bugs. Spring Hitter punches it down.',
  },
  rocketRoach: {
    label: 'Rocket Roach',
    hp: 88,
    speed: 0.92,
    dps: 14,
    reward: 12,
    armor: 1,
    rocket: true,
    blurb: 'Gets faster as it takes damage. Magnet Brick holds it.',
  },
  mirrorBeetle: {
    label: 'Mirror Beetle',
    hp: 210,
    speed: 0.34,
    dps: 28,
    reward: 16,
    armor: 0.55,
    shell: true,
    mirror: true,
    blurb: 'Shiny shell deflects some straight shots. Lobber still hits.',
  },
  snowBeetle: {
    label: 'Snow Beetle',
    hp: 168,
    speed: 0.36,
    dps: 22,
    reward: 14,
    armor: 0.42,
    freeze: true,
    blurb: 'Freezes the Lego in front of it. Brick Blaster is the weak spot.',
  },
  webSpider: {
    label: 'Web Spider',
    hp: 132,
    speed: 0.4,
    dps: 18,
    reward: 13,
    armor: 1,
    web: true,
    blurb: 'Wraps a Lego in web so it attacks more slowly. Smacker is the weak spot.',
  },
  ghostGnat: {
    label: 'Ghost Gnat',
    hp: 78,
    speed: 0.72,
    dps: 12,
    reward: 12,
    armor: 1,
    fade: true,
    blurb: 'Fades in and out. Ordinary shots miss while faded. Tingling Studder still hits.',
  },
  glueSlug: {
    label: 'Glue Slug',
    hp: 154,
    speed: 0.32,
    dps: 20,
    reward: 14,
    armor: 1,
    glueHeal: true,
    blurb: 'Heals when it crawls over Sticky Traps. Corroding Stud is the weak spot.',
  },
  ramRhino: {
    label: 'Ram Rhino',
    hp: 188,
    speed: 0.48,
    dps: 26,
    reward: 16,
    armor: 0.7,
    charge: true,
    blurb: 'Charges and smashes the first Lego once. Brick Trick wastes the charge.',
  },
  bugKing: {
    label: 'Bug King',
    hp: 720,
    speed: 0.24,
    dps: 42,
    reward: 48,
    armor: 0.2,
    crown: true,
    blurb: 'Calls in small bugs and wears an armored crown. Smacker cracks the crown.',
  },
  termite: {
    label: 'Termite',
    hp: 96,
    speed: 0.46,
    dps: 78,
    reward: 12,
    armor: 1,
    termite: true,
    blurb: 'Chews Legos super fast. Repair Brick is the weak spot.',
  },
  smokeBug: {
    label: 'Smoke Bug',
    hp: 118,
    speed: 0.38,
    dps: 18,
    reward: 13,
    armor: 1,
    smoke: true,
    blurb: 'Puffs smoke that blocks ordinary shots in its row. Laser Brick cuts through.',
  },
  balloonBug: {
    label: 'Balloon Bug',
    hp: 88,
    speed: 0.52,
    dps: 14,
    reward: 12,
    armor: 1,
    flying: true,
    highFly: true,
    balloon: true,
    blurb: 'Floats over every Lego. Magnet Brick pulls it down to the ground.',
  },
  bombBeetle: {
    label: 'Bomb Beetle',
    hp: 124,
    speed: 0.42,
    dps: 16,
    reward: 14,
    armor: 1,
    bomb: true,
    blurb: 'Explodes next to a Lego and hurts the Legos around it. Lobber pops it from far away.',
  },
  dizzyDragonfly: {
    label: 'Dizzy Dragonfly',
    hp: 92,
    speed: 0.58,
    dps: 14,
    reward: 12,
    armor: 1,
    zigzag: true,
    blurb: 'Zigzags between rows. Glue Trap stops it.',
  },
  shellSnail: {
    label: 'Shell Snail',
    hp: 168,
    speed: 0.22,
    dps: 22,
    reward: 15,
    armor: 0.7,
    snail: true,
    blurb: 'Hides in its shell when hit and takes much less damage. Smacker cracks it open.',
  },
  glowWorm: {
    label: 'Glow Worm',
    hp: 110,
    speed: 0.34,
    dps: 16,
    reward: 13,
    armor: 1,
    glow: true,
    blurb: 'Makes nearby bugs faster. Ice Shock cools it down.',
  },
};

/** Critters the title always shows, before any level is cleared. */
export const BASE_CRITTERS: EnemyKind[] = ['blob', 'beetle', 'roller'];

export const CRITTER_ORDER: EnemyKind[] = [
  'blob',
  'beetle',
  'roller',
  'pogo',
  'crab',
  'wisp',
  'skitter',
  'moth',
  'flyingAnt',
  'leech',
  'bumble',
  'stink',
  'flea',
  'ironHornet',
  'shellTank',
  'thief',
  'hopper',
  'splitMite',
  'lakeLice',
  'metalAnt',
  'xray',
  'bubbleBug',
  'tunnelWorm',
  'medicMoth',
  'rocketRoach',
  'mirrorBeetle',
  'snowBeetle',
  'webSpider',
  'ghostGnat',
  'glueSlug',
  'ramRhino',
  'bugKing',
  'termite',
  'smokeBug',
  'balloonBug',
  'bombBeetle',
  'dizzyDragonfly',
  'shellSnail',
  'glowWorm',
];

/**
 * Clearing a level reveals one critter for later levels (title gallery).
 * The critter shows up in a later level's waves, not as a second mechanic on the level you just beat.
 */
export const REVEAL_ON_CLEAR: Partial<Record<LevelId, EnemyKind>> = {
  1: 'pogo',
  2: 'crab',
  3: 'wisp',
  4: 'skitter',
  5: 'moth',
  6: 'flyingAnt',
  7: 'leech',
  8: 'bumble',
  9: 'stink',
  10: 'shellTank',
  11: 'xray',
  12: 'bubbleBug',
  13: 'snowBeetle',
  14: 'termite',
};

export interface WaveDef {
  blob?: number;
  roller?: number;
  beetle?: number;
  pogo?: number;
  crab?: number;
  wisp?: number;
  skitter?: number;
  moth?: number;
  flyingAnt?: number;
  leech?: number;
  bumble?: number;
  stink?: number;
  flea?: number;
  kingCrab?: number;
  skyHornet?: number;
  magmaQueen?: number;
  sapBeetle?: number;
  ironHornet?: number;
  shellTank?: number;
  thief?: number;
  hopper?: number;
  splitMite?: number;
  lakeLice?: number;
  metalAnt?: number;
  xray?: number;
  bubbleBug?: number;
  tunnelWorm?: number;
  medicMoth?: number;
  rocketRoach?: number;
  mirrorBeetle?: number;
  snowBeetle?: number;
  webSpider?: number;
  ghostGnat?: number;
  glueSlug?: number;
  ramRhino?: number;
  bugKing?: number;
  termite?: number;
  smokeBug?: number;
  balloonBug?: number;
  bombBeetle?: number;
  dizzyDragonfly?: number;
  shellSnail?: number;
  glowWorm?: number;
  gap: number;
}

/**
 * Level 1 wave table. Phase 1 balance was tuned against this exact list —
 * leave the counts and gaps alone.
 */
export const WAVES: WaveDef[] = [
  { blob: 6, roller: 0, beetle: 0, gap: 4.5 },
  { blob: 8, roller: 3, beetle: 0, gap: 3.6 },
  { blob: 8, roller: 4, beetle: 2, gap: 3.1 },
  { blob: 9, roller: 6, beetle: 4, gap: 2.7 },
  { blob: 12, roller: 8, beetle: 6, gap: 2.3 },
];

/** Denser, clumpier, and meaner. Powers (not just counts) are the real spike. */
export const WAVES_L2: WaveDef[] = [
  { blob: 7, roller: 3, beetle: 0, gap: 3.3 },
  { blob: 8, roller: 5, beetle: 2, gap: 2.5 },
  { blob: 9, roller: 7, beetle: 4, gap: 2.0 },
  { blob: 11, roller: 8, beetle: 6, gap: 1.65 },
  { blob: 12, roller: 11, beetle: 8, gap: 1.35 },
];

/**
 * Longer than level 2. Bastions are merged (90 bricks from scratch, was a 70-brick
 * button), so the opener stash covers three of them and the late waves are a touch
 * looser than the button-Bastion version.
 */
export const WAVES_L3: WaveDef[] = [
  { blob: 6, pogo: 1, gap: 3.8 },
  { blob: 6, pogo: 3, beetle: 1, gap: 3.05 },
  { blob: 5, pogo: 4, beetle: 2, crab: 1, gap: 2.55 },
  { pogo: 5, roller: 3, beetle: 2, crab: 2, gap: 2.2 },
  { blob: 4, pogo: 6, roller: 4, beetle: 3, crab: 2, gap: 1.8 },
  { blob: 5, pogo: 7, roller: 4, beetle: 4, crab: 3, gap: 1.5 },
];

/** Fog lanes. Wisps are the critter. Blobs keep glue honest. A couple of shells late, not the lesson. */
export const WAVES_L4: WaveDef[] = [
  { wisp: 8, blob: 2, gap: 2.5 },
  { wisp: 6, beetle: 3, gap: 2.0 },
  { wisp: 8, beetle: 4, blob: 2, gap: 1.65 },
  { wisp: 8, beetle: 5, gap: 1.4 },
  { wisp: 9, beetle: 6, blob: 2, gap: 1.2 },
];

/** Night. Skitters are fast and fragile and hard to see until they cross midfield. */
export const WAVES_L5: WaveDef[] = [
  { skitter: 7, blob: 2, gap: 2.4 },
  { skitter: 9, blob: 2, gap: 1.9 },
  { skitter: 10, beetle: 2, gap: 1.6 },
  { skitter: 12, blob: 2, beetle: 2, gap: 1.35 },
  { skitter: 14, beetle: 3, gap: 1.15 },
];

/** Flying only. Shell moths ignore every tower except a Spike Wall. Studs tickle the shell; missiles crack it. */
export const WAVES_L6: WaveDef[] = [
  { moth: 5, gap: 3.1 },
  { moth: 8, gap: 2.2 },
  { moth: 10, gap: 1.7 },
  { moth: 12, gap: 1.4 },
  { moth: 14, gap: 1.15 },
];

/** Flying Ants mixed with shells and soft bugs, so Lobber and Smacker both matter. */
export const WAVES_L7: WaveDef[] = [
  { flyingAnt: 4, blob: 4, gap: 3.1 },
  { flyingAnt: 5, beetle: 2, blob: 3, gap: 2.5 },
  { flyingAnt: 6, beetle: 3, crab: 1, roller: 2, gap: 2.15 },
  { flyingAnt: 7, beetle: 4, crab: 2, blob: 3, gap: 1.8 },
  { flyingAnt: 8, beetle: 4, crab: 3, roller: 3, blob: 3, gap: 1.5 },
];

/** Lava Leeches mixed with Flying Ants and shell bugs, so Ice Shock and the new merges shine. */
export const WAVES_L8: WaveDef[] = [
  { leech: 4, blob: 3, gap: 3.0 },
  { leech: 5, flyingAnt: 3, beetle: 2, gap: 2.4 },
  { leech: 6, flyingAnt: 4, beetle: 2, crab: 1, gap: 2.05 },
  { leech: 7, flyingAnt: 5, beetle: 3, crab: 2, gap: 1.7 },
  { leech: 8, flyingAnt: 6, beetle: 3, crab: 3, gap: 1.4 },
];

/** Garden swarm. Bumble, Stink, and Flea mixed with earlier critters. Spike Brick is the lesson. */
export const WAVES_L9: WaveDef[] = [
  { bumble: 3, flea: 2, blob: 3, gap: 3.2 },
  { bumble: 3, stink: 2, flea: 3, roller: 2, gap: 2.6 },
  { bumble: 4, stink: 2, flea: 4, beetle: 1, blob: 2, gap: 2.2 },
  { bumble: 5, stink: 3, flea: 4, beetle: 2, flyingAnt: 2, gap: 1.9 },
  { bumble: 5, stink: 3, flea: 5, beetle: 2, flyingAnt: 2, blob: 2, gap: 1.6 },
];

/** Critter Finale. All five new bugs mixed with classic critters. */
export const WAVES_L10: WaveDef[] = [
  { hopper: 2, thief: 1, blob: 2, gap: 3.4 },
  { ironHornet: 3, hopper: 3, splitMite: 2, flyingAnt: 1, gap: 2.7 },
  { shellTank: 1, thief: 2, ironHornet: 3, beetle: 1, blob: 2, gap: 2.3 },
  { shellTank: 2, splitMite: 2, hopper: 3, ironHornet: 3, bumble: 2, gap: 2.0 },
  { shellTank: 2, thief: 3, splitMite: 3, hopper: 3, ironHornet: 4, moth: 1, blob: 2, gap: 1.7 },
];

/** Zap & Melt. Lake Lice and Metal Ant mixed with classic bugs. */
export const WAVES_L11: WaveDef[] = [
  { lakeLice: 6, blob: 3, gap: 2.8 },
  { lakeLice: 7, metalAnt: 2, beetle: 2, gap: 2.2 },
  { lakeLice: 8, metalAnt: 3, roller: 3, blob: 2, gap: 1.85 },
  { lakeLice: 8, metalAnt: 3, crab: 2, flyingAnt: 2, gap: 1.55 },
  { lakeLice: 9, metalAnt: 4, beetle: 2, blob: 2, gap: 1.35 },
];

/** Trick or Treat. Ordinary bugs make Brick Trick useful. X-Ray Bugs keep it honest. */
export const WAVES_L12: WaveDef[] = [
  { blob: 5, roller: 2, xray: 2, gap: 2.85 },
  { blob: 4, roller: 3, beetle: 1, xray: 4, gap: 2.3 },
  { blob: 4, roller: 3, beetle: 2, xray: 5, gap: 1.95 },
  { blob: 3, roller: 3, beetle: 2, xray: 6, gap: 1.65 },
  { blob: 4, roller: 3, beetle: 3, xray: 6, gap: 1.4 },
];

/** Bug Bonanza. All five new bugs, taught with their weak-spot Legos. */
export const WAVES_L13: WaveDef[] = [
  { bubbleBug: 5, blob: 3, gap: 2.55 },
  { tunnelWorm: 4, rocketRoach: 4, bubbleBug: 3, gap: 2.05 },
  { medicMoth: 4, mirrorBeetle: 3, tunnelWorm: 3, rocketRoach: 3, gap: 1.7 },
  { bubbleBug: 4, medicMoth: 4, mirrorBeetle: 3, tunnelWorm: 4, rocketRoach: 4, gap: 1.45 },
  { bubbleBug: 5, tunnelWorm: 4, medicMoth: 4, rocketRoach: 5, mirrorBeetle: 4, blob: 2, gap: 1.25 },
];

/** Bug King. New bugs arrive a few at a time, then the crowned boss. */
export const WAVES_L14: WaveDef[] = [
  { snowBeetle: 5, blob: 2, gap: 2.45 },
  { webSpider: 4, snowBeetle: 3, blob: 2, gap: 2.05 },
  { ghostGnat: 8, glueSlug: 3, webSpider: 2, gap: 1.7 },
  { ramRhino: 3, ghostGnat: 6, glueSlug: 3, snowBeetle: 2, gap: 1.45 },
  { bugKing: 1, ramRhino: 2, ghostGnat: 5, glueSlug: 2, webSpider: 2, snowBeetle: 2, gap: 1.28 },
];

/** Smoke & Sparks. New bugs arrive a few at a time, then the full mix. */
export const WAVES_L15: WaveDef[] = [
  { termite: 5, blob: 3, gap: 2.45 },
  { smokeBug: 4, termite: 3, blob: 2, gap: 2.05 },
  { balloonBug: 4, dizzyDragonfly: 4, smokeBug: 2, gap: 1.75 },
  { bombBeetle: 3, shellSnail: 3, balloonBug: 3, dizzyDragonfly: 3, gap: 1.5 },
  { glowWorm: 3, termite: 3, smokeBug: 3, balloonBug: 3, bombBeetle: 3, dizzyDragonfly: 3, shellSnail: 3, blob: 2, gap: 1.28 },
];

/** Endless opener. Three merged Bastions (270) plus a few bricks, same shape as Level 3. */
export const ENDLESS_START_BRICKS = 280;

/**
 * Escalating quarry waves. Counts and the gap clamp so a late wave stays readable.
 * Endless always uses the full roster (every critter), even if the title gallery has not revealed them yet.
 */
export function endlessWave(index: number): WaveDef {
  const n = Math.max(0, index);
  const wave = n + 1;
  const boss = wave % 5 === 0;
  const light = boss ? 0.55 : 1;
  const cut = (v: number) => Math.max(0, Math.round(v * light));
  const cycle = boss ? Math.floor(wave / 5 - 1) % 4 : -1;
  return {
    blob: cut(Math.min(14, 4 + n)),
    pogo: cut(Math.min(10, 1 + Math.floor(n * 0.55))),
    roller: n >= 1 ? cut(Math.min(8, Math.floor(n * 0.6))) : 0,
    beetle: n >= 2 ? cut(Math.min(7, Math.floor((n - 1) * 0.45))) : 0,
    crab: n >= 3 ? cut(Math.min(6, Math.floor((n - 2) * 0.35))) : 0,
    wisp: n >= 2 ? cut(Math.min(6, 1 + Math.floor((n - 2) * 0.35))) : 0,
    skitter: n >= 5 ? cut(Math.min(8, 1 + Math.floor((n - 5) * 0.45))) : 0,
    moth: n >= 4 ? cut(Math.min(8, 1 + Math.floor((n - 4) * 0.4))) : 0,
    flyingAnt: n >= 6 ? cut(Math.min(8, 1 + Math.floor((n - 6) * 0.4))) : 0,
    leech: n >= 7 ? cut(Math.min(8, 1 + Math.floor((n - 7) * 0.4))) : 0,
    bumble: n >= 8 ? cut(Math.min(8, 1 + Math.floor((n - 8) * 0.4))) : 0,
    stink: n >= 8 ? cut(Math.min(6, 1 + Math.floor((n - 8) * 0.3))) : 0,
    flea: n >= 8 ? cut(Math.min(8, 1 + Math.floor((n - 8) * 0.45))) : 0,
    ironHornet: n >= 8 ? cut(Math.min(7, 1 + Math.floor((n - 8) * 0.4))) : 0,
    shellTank: n >= 9 ? cut(Math.min(5, 1 + Math.floor((n - 9) * 0.3))) : 0,
    thief: n >= 8 ? cut(Math.min(6, 1 + Math.floor((n - 8) * 0.35))) : 0,
    hopper: n >= 9 ? cut(Math.min(7, 1 + Math.floor((n - 9) * 0.4))) : 0,
    splitMite: n >= 9 ? cut(Math.min(6, 1 + Math.floor((n - 9) * 0.35))) : 0,
    lakeLice: n >= 8 ? cut(Math.min(7, 1 + Math.floor((n - 8) * 0.4))) : 0,
    metalAnt: n >= 8 ? cut(Math.min(5, 1 + Math.floor((n - 8) * 0.3))) : 0,
    xray: n >= 9 ? cut(Math.min(6, 1 + Math.floor((n - 9) * 0.35))) : 0,
    bubbleBug: n >= 10 ? cut(Math.min(6, 1 + Math.floor((n - 10) * 0.35))) : 0,
    tunnelWorm: n >= 10 ? cut(Math.min(5, 1 + Math.floor((n - 10) * 0.3))) : 0,
    medicMoth: n >= 10 ? cut(Math.min(5, 1 + Math.floor((n - 10) * 0.3))) : 0,
    rocketRoach: n >= 10 ? cut(Math.min(6, 1 + Math.floor((n - 10) * 0.35))) : 0,
    mirrorBeetle: n >= 10 ? cut(Math.min(5, 1 + Math.floor((n - 10) * 0.3))) : 0,
    snowBeetle: n >= 11 ? cut(Math.min(5, 1 + Math.floor((n - 11) * 0.3))) : 0,
    webSpider: n >= 11 ? cut(Math.min(5, 1 + Math.floor((n - 11) * 0.3))) : 0,
    ghostGnat: n >= 11 ? cut(Math.min(6, 1 + Math.floor((n - 11) * 0.35))) : 0,
    glueSlug: n >= 11 ? cut(Math.min(5, 1 + Math.floor((n - 11) * 0.3))) : 0,
    ramRhino: n >= 11 ? cut(Math.min(4, 1 + Math.floor((n - 11) * 0.25))) : 0,
    termite: n >= 12 ? cut(Math.min(5, 1 + Math.floor((n - 12) * 0.3))) : 0,
    smokeBug: n >= 12 ? cut(Math.min(5, 1 + Math.floor((n - 12) * 0.3))) : 0,
    balloonBug: n >= 12 ? cut(Math.min(5, 1 + Math.floor((n - 12) * 0.3))) : 0,
    bombBeetle: n >= 12 ? cut(Math.min(4, 1 + Math.floor((n - 12) * 0.25))) : 0,
    dizzyDragonfly: n >= 12 ? cut(Math.min(5, 1 + Math.floor((n - 12) * 0.3))) : 0,
    shellSnail: n >= 12 ? cut(Math.min(4, 1 + Math.floor((n - 12) * 0.25))) : 0,
    glowWorm: n >= 12 ? cut(Math.min(4, 1 + Math.floor((n - 12) * 0.25))) : 0,
    sapBeetle: n >= 5 ? Math.min(6, 1 + Math.floor((n - 5) * 0.35)) : 0,
    kingCrab: cycle === 0 ? 1 : 0,
    skyHornet: cycle === 1 ? 1 : 0,
    magmaQueen: cycle === 2 ? 1 : 0,
    bugKing: cycle === 3 ? 1 : 0,
    gap: Math.max(1.05, 3.7 - n * 0.16),
  };
}

/** Per-level tweaks layered on the base critter stats. Level 1 leaves this empty. */
export type EnemyMod = Partial<Pick<EnemyStats, 'hp' | 'speed' | 'armor' | 'dps'>>;

export interface LevelPowers {
  /** Armored Beetle walks through glue with no slow. */
  beetleGlueImmune: boolean;
  /** Fast Roller hops wall tiles instead of stopping to chew them. */
  rollerHopsWalls: boolean;
  /** Soft Blob gets back up once, then scurries faster. */
  blobRevives: boolean;
}

/** Thick fog on some lanes, or a dark far-lawn the critters step out of. */
export interface Veil {
  kind: 'fog' | 'night';
  /** Fog only. Night covers every lane. */
  rows?: readonly number[];
  /** Columns at and past this index are veiled. */
  fromCol: number;
}

export interface LevelDef {
  id: LevelId;
  name: string;
  tagline: string;
  /** One line shown before the first tower is placed, and as the wave-1 toast. */
  intro: string;
  /**
   * Shown the whole ready phase when set (the one open hint).
   * Level 3 teaches Bastion. Level 6 teaches Missiler. Other levels use `intro`.
   */
  teach?: string;
  theme: Theme;
  tools: ToolKind[];
  waves: WaveDef[];
  startBricks: number;
  /** Max critters in a row that may share a lane. Level 1 stays at 2. */
  rowStreak: number;
  /** How many of the final waves bunch critters into the middle lanes. 0 keeps level 1 even. */
  hotWaves: number;
  /** Every merge except Bastion. Off on Level 1 so the lawn stays Bastion-only. */
  extraMerges: boolean;
  /** Wave 1 lane list. Defaults to the middle lanes. */
  openingRows?: readonly number[];
  veil?: Veil;
  enemyMods?: Partial<Record<EnemyKind, EnemyMod>>;
  powers: LevelPowers;
}

const LATER_POWERS: LevelPowers = { beetleGlueImmune: true, rollerHopsWalls: true, blobRevives: true };

export const LEVELS: Record<LevelId, LevelDef> = {
  1: {
    id: 1,
    name: 'Sunny Lawn',
    tagline: 'The classic lawn',
    intro: 'Pick a tower below, then tap the lawn to snap it down!',
    theme: 'lawn',
    tools: TOOL_ORDER,
    waves: WAVES,
    startBricks: START_BRICKS,
    rowStreak: 2,
    hotWaves: 0,
    extraMerges: false,
    powers: { beetleGlueImmune: false, rollerHopsWalls: false, blobRevives: false },
  },
  2: {
    id: 2,
    name: 'Critter Powers',
    tagline: 'Same lawn, trickier bugs',
    intro: 'Beetles skip glue, rollers hop walls, blobs bounce back once!',
    theme: 'lawn',
    tools: TOOL_ORDER,
    waves: WAVES_L2,
    startBricks: START_BRICKS,
    rowStreak: 4,
    hotWaves: 2,
    extraMerges: true,
    enemyMods: {
      // Tough enough to reach walls and glue, so the new powers actually show up.
      blob: { hp: 100, speed: 0.52 },
      beetle: { hp: 200, speed: 0.32, armor: 0.5 },
      roller: { hp: 86, speed: 1.62 },
    },
    powers: LATER_POWERS,
  },
  3: {
    id: 3,
    name: 'Quarry Dusk',
    tagline: 'Merge a Wall and a Shooter',
    intro: 'Pogos spring, crabs chomp, and beetles ignore glue.',
    teach: 'Shooter on a Wall, or Wall on a Shooter, makes a Bastion. Pay only that piece.',
    theme: 'quarry',
    tools: TOOL_ORDER,
    waves: WAVES_L3,
    // Three merged Bastions (3 × 90). Same opener shape as the old three 70-brick Bastions.
    startBricks: 270,
    rowStreak: 4,
    hotWaves: 3,
    extraMerges: true,
    enemyMods: {
      blob: { hp: 88, speed: 0.5 },
      beetle: { hp: 180, speed: 0.3, armor: 0.52 },
      roller: { hp: 76, speed: 1.5 },
      pogo: { hp: 64, speed: 0.9 },
      crab: { hp: 168, speed: 0.3, dps: 44 },
    },
    powers: LATER_POWERS,
  },
  4: {
    id: 4,
    name: 'Fog Lanes',
    tagline: 'The sides disappear',
    intro: 'Fog hides the side lanes. Traps still slow what you cannot see.',
    theme: 'fog',
    tools: TOOL_ORDER,
    waves: WAVES_L4,
    startBricks: 180,
    rowStreak: 3,
    hotWaves: 2,
    extraMerges: true,
    openingRows: [0, 4, 0, 4, 1, 3, 0, 4],
    veil: { kind: 'fog', rows: [0, 4], fromCol: 3 },
    enemyMods: {
      blob: { hp: 84, speed: 0.48 },
      wisp: { hp: 100, speed: 0.5 },
      beetle: { hp: 170, speed: 0.32, armor: 0.5 },
    },
    powers: LATER_POWERS,
  },
  5: {
    id: 5,
    name: 'Night Map',
    tagline: 'The far lawn goes dark',
    intro: 'Night hides the far lawn. Skitters zip out of the dark!',
    theme: 'night',
    tools: TOOL_ORDER,
    waves: WAVES_L5,
    startBricks: 160,
    rowStreak: 3,
    hotWaves: 2,
    extraMerges: true,
    openingRows: [0, 2, 4, 1, 3, 0, 4],
    veil: { kind: 'night', fromCol: 5 },
    enemyMods: {
      blob: { hp: 70, speed: 0.46 },
      skitter: { hp: 58, speed: 1.72 },
      beetle: { hp: 140, speed: 0.28, armor: 0.55 },
    },
    powers: LATER_POWERS,
  },
  6: {
    id: 6,
    name: 'Sky Moths',
    tagline: 'They fly over walls',
    intro: 'Shell moths fly over plain walls.',
    teach: 'Wall on a Wall snags moths. Shooter on a Trap cracks shells.',
    theme: 'sky',
    tools: TOOL_ORDER,
    waves: WAVES_L6,
    // Three Missilers from scratch (3 × 80) is the idea; 200 forces a mix of shooters and one merge.
    startBricks: 200,
    rowStreak: 3,
    hotWaves: 2,
    extraMerges: true,
    openingRows: [2, 1, 3, 0, 4, 2, 1],
    enemyMods: {
      // A step down from 120 HP / 0.82 speed / 0.32 armor. Two missiles finish one (54 + 54).
      // Studs still only tickle (20 × 0.38). Speed is what used to blow past a short volley.
      moth: { hp: 100, speed: 0.7, armor: 0.38 },
    },
    powers: LATER_POWERS,
  },
  7: {
    id: 7,
    name: 'Ant Airspace',
    tagline: 'Ants fly high. Shells walk low.',
    intro: 'Flying Ants zip over the lawn. Shell bugs still chew towers.',
    teach: 'Stud Lobber hits Flying Ants. Stud Smacker smacks shell bugs.',
    theme: 'lawn',
    tools: TOOL_ORDER,
    waves: WAVES_L7,
    startBricks: 250,
    rowStreak: 3,
    hotWaves: 2,
    extraMerges: true,
    openingRows: [2, 1, 3, 0, 4, 2, 1],
    enemyMods: {
      blob: { hp: 78, speed: 0.48 },
      beetle: { hp: 168, speed: 0.3, armor: 0.52 },
      crab: { hp: 160, speed: 0.3, dps: 42 },
      roller: { hp: 70, speed: 1.45 },
      flyingAnt: { hp: 60, speed: 1.0 },
    },
    powers: LATER_POWERS,
  },
  8: {
    id: 8,
    name: 'Lava Pit',
    tagline: 'Lava coats. Ice cools.',
    intro: 'Lava Leeches shrug off regular studs. Flying Ants and shells still come.',
    teach: 'Ice Shock cools Lava Leeches. Drop any two towers together to merge them!',
    theme: 'lava',
    tools: TOOL_ORDER,
    waves: WAVES_L8,
    startBricks: 280,
    rowStreak: 3,
    hotWaves: 2,
    extraMerges: true,
    openingRows: [2, 1, 3, 0, 4, 2, 1],
    enemyMods: {
      blob: { hp: 80, speed: 0.48 },
      beetle: { hp: 170, speed: 0.3, armor: 0.52 },
      crab: { hp: 162, speed: 0.3, dps: 42 },
      flyingAnt: { hp: 62, speed: 1.02 },
      leech: { hp: 140, speed: 0.37, armor: 0.35, dps: 28 },
    },
    powers: LATER_POWERS,
  },
  9: {
    id: 9,
    name: 'Bug Swarm',
    tagline: 'Bees fly. Fleas hop. Stink slows guns.',
    intro: 'Bumble Buzz flies high. Zippy Fleas hop walls. Stink Bugs puff at towers.',
    teach: 'Spike Brick pokes bugs that walk over it. Merge it with any tower!',
    theme: 'garden',
    tools: TOOL_ORDER,
    waves: WAVES_L9,
    startBricks: 360,
    rowStreak: 3,
    hotWaves: 2,
    extraMerges: true,
    openingRows: [2, 1, 3, 0, 4, 2, 1],
    enemyMods: {
      blob: { hp: 82, speed: 0.48 },
      beetle: { hp: 168, speed: 0.3, armor: 0.52 },
      roller: { hp: 72, speed: 1.48 },
      flyingAnt: { hp: 60, speed: 1.0 },
      bumble: { hp: 52, speed: 0.92 },
      stink: { hp: 108, speed: 0.32 },
      flea: { hp: 34, speed: 1.22 },
    },
    powers: LATER_POWERS,
  },
  10: {
    id: 10,
    name: 'Critter Finale',
    tagline: 'Every new bug. Every new tower.',
    intro: 'Iron Hornets fly with shells. Shell Tanks crawl. Thieves steal bricks.',
    teach: 'Gatherer catches bricks. Blaster cracks tanks. Spring punches flyers!',
    theme: 'finale',
    tools: TOOL_ORDER,
    waves: WAVES_L10,
    startBricks: 520,
    rowStreak: 3,
    hotWaves: 2,
    extraMerges: true,
    openingRows: [2, 1, 3, 0, 4, 2, 1],
    enemyMods: {
      blob: { hp: 64, speed: 0.48 },
      beetle: { hp: 170, speed: 0.3, armor: 0.52 },
      flyingAnt: { hp: 62, speed: 1.0 },
      bumble: { hp: 54, speed: 0.94 },
      moth: { hp: 92, speed: 0.62, armor: 0.38 },
      ironHornet: { hp: 82, speed: 0.74, armor: 0.4 },
      shellTank: { hp: 220, speed: 0.17, armor: 0.3 },
      thief: { hp: 62, speed: 0.58 },
      hopper: { hp: 50, speed: 0.88 },
      splitMite: { hp: 72, speed: 0.38 },
    },
    powers: LATER_POWERS,
  },
  11: {
    id: 11,
    name: 'Zap & Melt',
    tagline: 'Wet bugs. Metal ants.',
    intro: 'Lake Lice wear a water coat. Metal Ants shrug off ordinary studs.',
    teach: 'Tingling Studder zaps Lake Lice. Corroding Stud melts Metal Ants!',
    theme: 'lawn',
    tools: TOOL_ORDER,
    waves: WAVES_L11,
    startBricks: 520,
    rowStreak: 3,
    hotWaves: 2,
    extraMerges: true,
    openingRows: [2, 1, 3, 0, 4, 2, 1],
    enemyMods: {
      blob: { hp: 74, speed: 0.5 },
      beetle: { hp: 168, speed: 0.3, armor: 0.52 },
      roller: { hp: 72, speed: 1.48 },
      flyingAnt: { hp: 62, speed: 1.02 },
      lakeLice: { hp: 148, speed: 0.4, armor: 0.6 },
      metalAnt: { hp: 260, speed: 0.19, armor: 0.22 },
    },
    powers: LATER_POWERS,
  },
  12: {
    id: 12,
    name: 'Trick or Treat',
    tagline: 'Fake bugs. Real surprises.',
    intro: 'Brick Trick pretends to be a bug. X-Ray Bugs see through the disguise.',
    teach: 'Brick Trick tricks ordinary bugs. Brick Blaster pops X-Ray Bugs!',
    theme: 'garden',
    tools: TOOL_ORDER,
    waves: WAVES_L12,
    startBricks: 640,
    rowStreak: 3,
    hotWaves: 2,
    extraMerges: true,
    openingRows: [2, 1, 3, 0, 4, 2, 1],
    enemyMods: {
      blob: { hp: 78, speed: 0.48 },
      beetle: { hp: 160, speed: 0.3, armor: 0.52 },
      roller: { hp: 70, speed: 1.42 },
      xray: { hp: 172, speed: 0.32, armor: 0.26 },
    },
    powers: LATER_POWERS,
  },
  13: {
    id: 13,
    name: 'Bug Bonanza',
    tagline: 'Bubbles, tunnels, medics, rockets, mirrors.',
    intro: 'Bubble Bugs soak hits. Tunnel Worms dive. Medic Moths heal. Rocket Roaches zoom. Mirror Beetles bounce shots.',
    teach: 'Boomerang pops bubbles. Spikes poke worms. Spring hits moths. Magnet holds roaches. Lobber beats mirrors!',
    theme: 'garden',
    tools: TOOL_ORDER,
    waves: WAVES_L13,
    startBricks: 560,
    rowStreak: 3,
    hotWaves: 2,
    extraMerges: true,
    openingRows: [2, 1, 3, 0, 4, 2, 1],
    enemyMods: {
      blob: { hp: 70, speed: 0.46 },
      bubbleBug: { hp: 112, speed: 0.44 },
      tunnelWorm: { hp: 120, speed: 0.54 },
      medicMoth: { hp: 80, speed: 0.76 },
      rocketRoach: { hp: 82, speed: 0.88 },
      mirrorBeetle: { hp: 196, speed: 0.32, armor: 0.52 },
    },
    powers: LATER_POWERS,
  },
  14: {
    id: 14,
    name: 'Bug King',
    tagline: 'Freeze, webs, ghosts, glue, rams, crown.',
    intro: 'Snow Beetles freeze guns. Web Spiders slow them. Ghost Gnats fade. Glue Slugs heal on traps. Ram Rhinos charge.',
    teach: 'Blaster pops snow. Smacker hits spiders and the crown. Tingling hits gnats. Acid melts slugs. Brick Trick fools rhinos!',
    theme: 'finale',
    tools: TOOL_ORDER,
    waves: WAVES_L14,
    startBricks: 760,
    rowStreak: 3,
    hotWaves: 2,
    extraMerges: true,
    openingRows: [2, 1, 3, 0, 4, 2, 1],
    enemyMods: {
      blob: { hp: 68, speed: 0.46 },
      snowBeetle: { hp: 176, speed: 0.36, armor: 0.28 },
      webSpider: { hp: 142, speed: 0.4 },
      ghostGnat: { hp: 128, speed: 0.76 },
      glueSlug: { hp: 164, speed: 0.32 },
      ramRhino: { hp: 204, speed: 0.52, armor: 0.56 },
      bugKing: { hp: 860, speed: 0.23, armor: 0.12 },
    },
    powers: LATER_POWERS,
  },
  15: {
    id: 15,
    name: 'Smoke & Sparks',
    tagline: 'Lasers, repairs, smoke, and shells.',
    intro: 'Termites chew fast. Smoke Bugs hide the lane. Balloon Bugs float. Bomb Beetles blast nearby Legos.',
    teach: 'Repair stops Termites. Laser cuts smoke. Magnet drops balloons. Lobber pops bombs. Glue stops dragonflies. Smacker cracks snails. Ice cools glow worms!',
    theme: 'garden',
    tools: TOOL_ORDER,
    waves: WAVES_L15,
    startBricks: 820,
    rowStreak: 3,
    hotWaves: 2,
    extraMerges: true,
    openingRows: [2, 1, 3, 0, 4, 2, 1],
    enemyMods: {
      blob: { hp: 70, speed: 0.46 },
      termite: { hp: 102, speed: 0.48, dps: 82 },
      smokeBug: { hp: 124, speed: 0.38 },
      balloonBug: { hp: 92, speed: 0.54 },
      bombBeetle: { hp: 130, speed: 0.42 },
      dizzyDragonfly: { hp: 96, speed: 0.6 },
      shellSnail: { hp: 176, speed: 0.22, armor: 0.62 },
      glowWorm: { hp: 116, speed: 0.34 },
    },
    powers: LATER_POWERS,
  },
};

export const LEVEL_IDS: LevelId[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15];

export function nextLevelId(id: LevelId): LevelId | null {
  const i = LEVEL_IDS.indexOf(id);
  return i >= 0 && i < LEVEL_IDS.length - 1 ? LEVEL_IDS[i + 1] : null;
}

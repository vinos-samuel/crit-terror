import {
  CRITTER_ORDER,
  ENEMIES,
  TOWERS,
  TOOL_ORDER,
  isFloorKind,
  isGatherKind,
  isIceKind,
  isMineKind,
  isSpringKind,
  TRIPLE_ORDER,
  tripleParents,
  type EnemyKind,
  type MergeKind,
  type ToolKind,
  type TowerKind,
  type TripleKind,
} from './config';
import type { Layout, Rect } from './layout';

export type AlmanacTab = 'legos' | 'merges' | 'triples' | 'bugs';

export interface MergeRecipe {
  a: ToolKind;
  b: ToolKind;
  into: MergeKind;
}

/** Same 90 recipes as the game. Copied here so config stays untouched. */
export const ALMANAC_MERGES: readonly MergeRecipe[] = [
  { a: 'shooter', b: 'wall', into: 'bastion' },
  { a: 'shooter', b: 'trap', into: 'missiler' },
  { a: 'wall', b: 'trap', into: 'sticky' },
  { a: 'shooter', b: 'shooter', into: 'twin' },
  { a: 'wall', b: 'wall', into: 'spike' },
  { a: 'ice', b: 'lobber', into: 'haillobber' },
  { a: 'ice', b: 'smacker', into: 'frostfist' },
  { a: 'lobber', b: 'smacker', into: 'crashlobber' },
  { a: 'ice', b: 'wall', into: 'glacier' },
  { a: 'lobber', b: 'wall', into: 'skybastion' },
  { a: 'smacker', b: 'wall', into: 'fortfist' },
  { a: 'ice', b: 'shooter', into: 'frostrepeater' },
  { a: 'lobber', b: 'shooter', into: 'skyrepeater' },
  { a: 'smacker', b: 'shooter', into: 'brawler' },
  { a: 'ice', b: 'trap', into: 'permafrost' },
  { a: 'lobber', b: 'trap', into: 'goolobber' },
  { a: 'smacker', b: 'trap', into: 'stickyslammer' },
  { a: 'ice', b: 'ice', into: 'blizzard' },
  { a: 'lobber', b: 'lobber', into: 'twinlobber' },
  { a: 'smacker', b: 'smacker', into: 'megasmacker' },
  { a: 'spikebrick', b: 'wall', into: 'thornfort' },
  { a: 'spikebrick', b: 'shooter', into: 'quillshooter' },
  { a: 'spikebrick', b: 'lobber', into: 'burrlobber' },
  { a: 'spikebrick', b: 'smacker', into: 'spikedfist' },
  { a: 'spikebrick', b: 'ice', into: 'iciclespike' },
  { a: 'spikebrick', b: 'trap', into: 'razorgoo' },
  { a: 'spikebrick', b: 'spikebrick', into: 'megaspikes' },
  { a: 'gatherer', b: 'wall', into: 'vaultwall' },
  { a: 'gatherer', b: 'shooter', into: 'coinshooter' },
  { a: 'gatherer', b: 'lobber', into: 'skyharvester' },
  { a: 'gatherer', b: 'smacker', into: 'goldknuckle' },
  { a: 'gatherer', b: 'ice', into: 'frostbank' },
  { a: 'gatherer', b: 'spikebrick', into: 'spikemint' },
  { a: 'gatherer', b: 'trap', into: 'stickymint' },
  { a: 'gatherer', b: 'gatherer', into: 'turbogatherer' },
  { a: 'gatherer', b: 'blaster', into: 'jackpotmine' },
  { a: 'gatherer', b: 'spring', into: 'skybank' },
  { a: 'blaster', b: 'wall', into: 'blastwall' },
  { a: 'blaster', b: 'shooter', into: 'boomshooter' },
  { a: 'blaster', b: 'lobber', into: 'mortarlobber' },
  { a: 'blaster', b: 'smacker', into: 'boomfist' },
  { a: 'blaster', b: 'ice', into: 'cryomine' },
  { a: 'blaster', b: 'spikebrick', into: 'shrapnelmine' },
  { a: 'blaster', b: 'trap', into: 'stickybomb' },
  { a: 'blaster', b: 'blaster', into: 'megablaster' },
  { a: 'blaster', b: 'spring', into: 'flakspring' },
  { a: 'spring', b: 'wall', into: 'bouncerfort' },
  { a: 'spring', b: 'shooter', into: 'antiairturret' },
  { a: 'spring', b: 'lobber', into: 'springlobber' },
  { a: 'spring', b: 'smacker', into: 'doublepuncher' },
  { a: 'spring', b: 'ice', into: 'frostspring' },
  { a: 'spring', b: 'spikebrick', into: 'spikespring' },
  { a: 'spring', b: 'trap', into: 'snarespring' },
  { a: 'spring', b: 'spring', into: 'superspring' },
  { a: 'tingling', b: 'wall', into: 'shockwall' },
  { a: 'tingling', b: 'shooter', into: 'sparkrepeater' },
  { a: 'tingling', b: 'lobber', into: 'stormlobber' },
  { a: 'tingling', b: 'smacker', into: 'thunderfist' },
  { a: 'tingling', b: 'ice', into: 'frostvolt' },
  { a: 'tingling', b: 'spikebrick', into: 'voltspikes' },
  { a: 'tingling', b: 'trap', into: 'staticglue' },
  { a: 'tingling', b: 'gatherer', into: 'sparkbank' },
  { a: 'tingling', b: 'blaster', into: 'empmine' },
  { a: 'tingling', b: 'spring', into: 'zapspring' },
  { a: 'corroding', b: 'wall', into: 'acidwall' },
  { a: 'corroding', b: 'shooter', into: 'venomrepeater' },
  { a: 'corroding', b: 'lobber', into: 'acidmortar' },
  { a: 'corroding', b: 'smacker', into: 'meltknuckle' },
  { a: 'corroding', b: 'ice', into: 'slushacid' },
  { a: 'corroding', b: 'spikebrick', into: 'acidspikes' },
  { a: 'corroding', b: 'trap', into: 'acidpuddle' },
  { a: 'corroding', b: 'gatherer', into: 'acidmint' },
  { a: 'corroding', b: 'blaster', into: 'meltbomb' },
  { a: 'corroding', b: 'spring', into: 'acidspring' },
  { a: 'tingling', b: 'corroding', into: 'acidzapper' },
  { a: 'tingling', b: 'tingling', into: 'voltcannon' },
  { a: 'corroding', b: 'corroding', into: 'acidblaster' },
  { a: 'bricktrick', b: 'wall', into: 'trickwall' },
  { a: 'bricktrick', b: 'shooter', into: 'trickshot' },
  { a: 'bricktrick', b: 'lobber', into: 'tricklob' },
  { a: 'bricktrick', b: 'smacker', into: 'trickpunch' },
  { a: 'bricktrick', b: 'ice', into: 'frosttrick' },
  { a: 'bricktrick', b: 'spikebrick', into: 'spiketrick' },
  { a: 'bricktrick', b: 'trap', into: 'gluetrick' },
  { a: 'bricktrick', b: 'gatherer', into: 'trickbank' },
  { a: 'bricktrick', b: 'blaster', into: 'trickbomb' },
  { a: 'bricktrick', b: 'spring', into: 'trickspring' },
  { a: 'bricktrick', b: 'tingling', into: 'zaptrick' },
  { a: 'bricktrick', b: 'corroding', into: 'melttrick' },
  { a: 'bricktrick', b: 'bricktrick', into: 'doubletrick' },
  { a: 'boomerang', b: 'wall', into: 'boomerangfort' },
  { a: 'boomerang', b: 'shooter', into: 'boomerangshooter' },
  { a: 'boomerang', b: 'lobber', into: 'skyboomerang' },
  { a: 'boomerang', b: 'smacker', into: 'boomerangfist' },
  { a: 'boomerang', b: 'ice', into: 'frostboomerang' },
  { a: 'boomerang', b: 'spikebrick', into: 'spikyboomerang' },
  { a: 'boomerang', b: 'trap', into: 'stickyboomerang' },
  { a: 'boomerang', b: 'gatherer', into: 'boomerangbank' },
  { a: 'boomerang', b: 'blaster', into: 'boomboomerang' },
  { a: 'boomerang', b: 'spring', into: 'springboomerang' },
  { a: 'boomerang', b: 'tingling', into: 'zapboomerang' },
  { a: 'boomerang', b: 'corroding', into: 'acidboomerang' },
  { a: 'boomerang', b: 'bricktrick', into: 'trickboomerang' },
  { a: 'boomerang', b: 'boomerang', into: 'twinboomerang' },
  { a: 'magnet', b: 'wall', into: 'magnetwall' },
  { a: 'magnet', b: 'shooter', into: 'magnetshooter' },
  { a: 'magnet', b: 'lobber', into: 'magnetlobber' },
  { a: 'magnet', b: 'smacker', into: 'magnetfist' },
  { a: 'magnet', b: 'ice', into: 'frostmagnet' },
  { a: 'magnet', b: 'spikebrick', into: 'spikymagnet' },
  { a: 'magnet', b: 'trap', into: 'stickymagnet' },
  { a: 'magnet', b: 'gatherer', into: 'magnetbank' },
  { a: 'magnet', b: 'blaster', into: 'magnetmine' },
  { a: 'magnet', b: 'spring', into: 'magnetspring' },
  { a: 'magnet', b: 'tingling', into: 'zapmagnet' },
  { a: 'magnet', b: 'corroding', into: 'acidmagnet' },
  { a: 'magnet', b: 'bricktrick', into: 'trickmagnet' },
  { a: 'magnet', b: 'magnet', into: 'megamagnet' },
  { a: 'boomerang', b: 'magnet', into: 'magnetboomerang' },
  { a: 'laser', b: 'wall', into: 'laserfort' },
  { a: 'laser', b: 'shooter', into: 'lasershooter' },
  { a: 'laser', b: 'lobber', into: 'skylaser' },
  { a: 'laser', b: 'smacker', into: 'laserfist' },
  { a: 'laser', b: 'ice', into: 'frostlaser' },
  { a: 'laser', b: 'spikebrick', into: 'spikylaser' },
  { a: 'laser', b: 'trap', into: 'stickylaser' },
  { a: 'laser', b: 'gatherer', into: 'laserbank' },
  { a: 'laser', b: 'blaster', into: 'lasermine' },
  { a: 'laser', b: 'spring', into: 'springlaser' },
  { a: 'laser', b: 'tingling', into: 'zaplaser' },
  { a: 'laser', b: 'corroding', into: 'acidlaser' },
  { a: 'laser', b: 'bricktrick', into: 'tricklaser' },
  { a: 'laser', b: 'boomerang', into: 'laserboomerang' },
  { a: 'laser', b: 'magnet', into: 'lasermagnet' },
  { a: 'repair', b: 'wall', into: 'repairfort' },
  { a: 'repair', b: 'shooter', into: 'repairshooter' },
  { a: 'repair', b: 'lobber', into: 'repairlobber' },
  { a: 'repair', b: 'smacker', into: 'repairfist' },
  { a: 'repair', b: 'ice', into: 'frostrepair' },
  { a: 'repair', b: 'spikebrick', into: 'spikyrepair' },
  { a: 'repair', b: 'trap', into: 'stickyrepair' },
  { a: 'repair', b: 'gatherer', into: 'repairbank' },
  { a: 'repair', b: 'blaster', into: 'repairmine' },
  { a: 'repair', b: 'spring', into: 'springrepair' },
  { a: 'repair', b: 'tingling', into: 'zaprepair' },
  { a: 'repair', b: 'corroding', into: 'acidrepair' },
  { a: 'repair', b: 'bricktrick', into: 'trickrepair' },
  { a: 'repair', b: 'boomerang', into: 'repairboomerang' },
  { a: 'repair', b: 'magnet', into: 'repairmagnet' },
  { a: 'laser', b: 'repair', into: 'repairlaser' },
];

/** Campaign critters, including Bug King, plus 3 Endless bosses and Sap Beetle. Mini Mites stay off the list. */
export const ALMANAC_BUGS: readonly EnemyKind[] = [
  ...CRITTER_ORDER,
  'kingCrab',
  'skyHornet',
  'magmaQueen',
  'sapBeetle',
];

export const ALMANAC_LEGOS: readonly ToolKind[] = TOOL_ORDER;

export interface TripleRecipe {
  a: ToolKind;
  b: ToolKind;
  c: ToolKind;
  into: TripleKind;
}

export const ALMANAC_TRIPLES: readonly TripleRecipe[] = TRIPLE_ORDER.map((into) => {
  const parents = tripleParents(into)!;
  return { a: parents[0], b: parents[1], c: parents[2], into };
});

const LEGO_ROLE: Record<ToolKind, string> = {
  wall: 'GROUND',
  shooter: 'GROUND',
  lobber: 'AIR',
  smacker: 'GROUND',
  ice: 'GROUND',
  spikebrick: 'TRAP',
  trap: 'TRAP',
  gatherer: 'ECONOMY',
  blaster: 'TRAP',
  spring: 'AIR',
  tingling: 'GROUND',
  corroding: 'GROUND',
  bricktrick: 'TRICK',
  boomerang: 'GROUND',
  magnet: 'GROUND',
  laser: 'GROUND',
  repair: 'SUPPORT',
};

const LEGO_BLURB: Record<ToolKind, string> = {
  wall: 'A tough brick wall. Bugs stop and chew it, so your shooters get more time.',
  shooter: 'Fires studs down its lane. Flat shots miss high flyers, so use a Lobber for those.',
  lobber: 'Lobs studs in a high arc. Hits flyers and ground bugs in its lane.',
  smacker: 'Punches ground bugs up close. Heavy hits crack shell bugs.',
  ice: 'Fires icy studs that chill ground bugs. Ice also cools Lava Leeches.',
  spikebrick: 'Floor spikes. Ground bugs walk over it and get poked. Flyers pass over it.',
  trap: 'Sticky glue on the floor. Walking bugs slow way down. Flyers skip it.',
  gatherer: 'Catches +10 bricks every 10 seconds during a wave. Guard it — it has low HP.',
  blaster: 'A floor bomb. Ground bugs step on it and it goes KABOOM! It cracks shells.',
  spring: 'Spring-punches flyers ahead of it. Heavy hits crack flying shells.',
  tingling: 'Fires electric studs down the lane. Heavy zaps on water-covered Lake Lice.',
  corroding: 'Fires acid studs down the lane. Melts Metal Ants and cracks shells.',
  bricktrick: 'Pretends to be a bug. Ordinary bugs walk past. Then it surprise-hits and shouts TRICKED! A small stud shows it is yours.',
  boomerang: 'Throws a boomerang down the lane. It hits every bug on the way out and on the way back.',
  magnet: 'Yanks bugs in its lane backward a short way and holds them for a moment. Then it waits to yank again.',
  laser: 'Fires a beam that hits every bug in its row at once. The beam cuts through Smoke Bug smoke.',
  repair: 'Slowly fixes the Legos next to it. It does not heal itself or floor traps. Repair is the weak spot for Termites.',
};

const MERGE_BLURB: Record<MergeKind, string> = {
  bastion: 'A wall that also shoots. Drop a Shooter on a Wall, or a Wall on a Shooter.',
  missiler: 'Fires missiles that crack shells. The go-to tool when armored bugs show up.',
  sticky: 'Blocks the lane and gums up neighbors with glue-slow.',
  twin: 'Two Shooters on one square. Fires two studs in every volley.',
  spike: 'A double wall with nails. Stops flyers and pokes whoever chews it.',
  haillobber: 'Lobs icy studs. Hits flyers, chills ground bugs, and cools lava.',
  frostfist: 'A freezing punch. Cracks shells and hits Lava Leeches hard.',
  crashlobber: 'Lobs slamming studs. Hits flyers and cracks shells.',
  glacier: 'A high-HP icy wall. Chills chewers and frosts Lava Leeches.',
  skybastion: 'A wall that blocks and lobs studs at flyers and ground bugs.',
  fortfist: 'A high-HP wall that punches bugs in front and cracks shells.',
  frostrepeater: 'Fast icy studs. Chills ground bugs and cools Lava Leeches.',
  skyrepeater: 'Fires flat studs and lobbed studs, so it covers ground and air.',
  brawler: 'Shoots down the lane and punches any ground bug within one tile.',
  permafrost: 'Icy glue on the floor. Extra-strong slow plus frost damage.',
  goolobber: 'Lobs glue studs. Hits flyers and slows bugs on hit.',
  stickyslammer: 'Punches, cracks shells, and gums the bugs it hits.',
  blizzard: 'Two Ice Shocks on one square. Fires two ice studs per volley.',
  twinlobber: 'Two Lobbers on one square. Lobs two arcing studs per volley.',
  megasmacker: 'A tougher double-fisted puncher. Faster, heavier punches.',
  thornfort: 'Blocks ground bugs and flyers, and pokes whoever chews it.',
  quillshooter: 'Fires sharp spiky studs down the lane. Flat shots still miss high flyers.',
  burrlobber: 'Lobs spiky burrs at flyers and ground bugs.',
  spikedfist: 'A close-range spiky punch. Extra crack on shells.',
  iciclespike: 'Icy shards chill ground bugs and cool Lava Leeches.',
  razorgoo: 'Glue that also shreds walkers on the floor.',
  megaspikes: 'A dense double spike bed. Heavy floor damage on walkers.',
  vaultwall: 'A sturdy wall that also gathers +10 bricks.',
  coinshooter: 'Shoots studs down the lane and gathers +10 bricks.',
  skyharvester: 'Lobs studs at flyers and ground bugs, and gathers bricks.',
  goldknuckle: 'Punches shells up close and gathers +10 bricks.',
  frostbank: 'Icy studs that cool lava, plus brick gathering.',
  spikemint: 'Floor spikes that also gather bricks.',
  stickymint: 'Floor glue that also gathers bricks.',
  turbogatherer: 'Two Gatherers on one square. Pulls +20 bricks every 8 seconds.',
  jackpotmine: 'Explodes on walkers, cracks shells, and drops +45 bricks.',
  skybank: 'Spring-punches flyers and gathers bricks.',
  blastwall: 'A tough wall that explodes when bugs chew it down.',
  boomshooter: 'Fires explosive mini-blasts down the lane.',
  mortarlobber: 'Lobs explosive shells at flyers and ground bugs.',
  boomfist: 'An explosive punch with massive shell damage.',
  cryomine: 'An icy mine. Blasts shells and Lava Leeches.',
  shrapnelmine: 'Pokes walkers, then explodes.',
  stickybomb: 'Slows bugs, then detonates a wide blast.',
  megablaster: 'A giant floor bomb with a huge shell-cracking blast.',
  flakspring: 'An explosive spring punch made for flyers.',
  bouncerfort: 'Blocks ground and flyers, and spring-punches the air.',
  antiairturret: 'Shoots the lane and spring-punches flyers.',
  springlobber: 'Lobs studs and spring-punches nearby flyers.',
  doublepuncher: 'Punches ground shells and flying shells.',
  frostspring: 'Icy studs plus a spring punch for flyers.',
  spikespring: 'Spiked springs with an extra crack on flying shells.',
  snarespring: 'Slows ground bugs and spring-punches flyers.',
  superspring: 'Twin springs. Fast, heavy hits on flyers.',
  shockwall: 'A sturdy wall that zaps chewers and fires electric studs.',
  sparkrepeater: 'Rapid twin volley: one electric stud and one standard stud.',
  stormlobber: 'Lobs electric arcs. Hits flyers and zaps wet bugs.',
  thunderfist: 'A heavy electric punch. Cracks shells and zaps water coats.',
  frostvolt: 'Icy electric studs. Chills Lava Leeches and zaps wet bugs.',
  voltspikes: 'Floor spikes that shock and poke walkers.',
  staticglue: 'Floor glue that slows walkers and zaps them.',
  sparkbank: 'Zaps bugs down the lane and catches +10 bricks.',
  empmine: 'A floor mine with a massive electric and shell blast.',
  zapspring: 'Spring-punches flyers and shocks nearby ground bugs.',
  acidwall: 'A sturdy wall that corrodes chewers and shoots acid.',
  venomrepeater: 'Rapid stream of acid studs and standard studs.',
  acidmortar: 'Lobs corrosive globs at flyers, metal, and shells.',
  meltknuckle: 'A corrosive close-range punch that crushes armor.',
  slushacid: 'Cools Lava Leeches and melts metal and shells.',
  acidspikes: 'Floor spikes that corrode walkers and shells.',
  acidpuddle: 'Floor acid that slows walkers and melts metal.',
  acidmint: 'Shoots acid studs and catches +10 bricks.',
  meltbomb: 'A floor mine with a huge corrosive blast vs metal and shells.',
  acidspring: 'A corrosive spring punch for flying shells and flyers.',
  acidzapper: 'Fires electric and corrosive studs. Hits Lake Lice and Metal Ants.',
  voltcannon: 'High-voltage rapid lightning studs that shred wet bugs.',
  acidblaster: 'A heavy corrosive cannon that dissolves Metal Ants and shells.',
  trickwall: 'A disguised wall. Surprise-hits close bugs, then blocks while revealed.',
  trickshot: 'A disguised shooter. Surprise-hits, then fires studs down the lane.',
  tricklob: 'A disguised lobber. Surprise-hits and lobs studs at flyers and bugs.',
  trickpunch: 'A disguised smacker. Surprise-hits and punches bugs up close.',
  frosttrick: 'A disguised ice shooter. Surprise-hits, chills bugs, and cools lava.',
  spiketrick: 'Disguised floor spikes. Pokes walkers and surprise-hits close bugs.',
  gluetrick: 'Disguised glue. Slows walkers and surprise-hits close bugs.',
  trickbank: 'A disguised gatherer. Catches bricks and surprise-hits close bugs.',
  trickbomb: 'A disguised bomb. Surprise-hits, then explodes. X-Ray Bugs set it off.',
  trickspring: 'A disguised spring. Surprise-hits ground bugs and punches flyers.',
  zaptrick: 'A disguised zapper. Surprise-hits and fires electric studs.',
  melttrick: 'A disguised acid shooter. Surprise-hits and fires melting studs.',
  doubletrick: 'Two Brick Tricks. Bigger surprise hit and a quicker hide.',
  boomerangfort: 'A wall that blocks and throws a boomerang down the lane.',
  boomerangshooter: 'Fires studs and throws a boomerang that hits the lane twice.',
  skyboomerang: 'Lobs studs at flyers and bugs, and throws a boomerang.',
  boomerangfist: 'Punches close bugs and throws a boomerang down the lane.',
  frostboomerang: 'An icy boomerang. Hits the lane twice, chills bugs, and cools lava.',
  spikyboomerang: 'Floor spikes that poke walkers and throw a boomerang.',
  stickyboomerang: 'Floor glue that slows walkers and throws a boomerang.',
  boomerangbank: 'Throws a boomerang and gathers +10 bricks.',
  boomboomerang: 'Throws a boomerang until a walker sets off the bomb.',
  springboomerang: 'Spring-punches flyers and throws a boomerang.',
  zapboomerang: 'An electric boomerang. Hits the lane twice and zaps wet bugs.',
  acidboomerang: 'An acid boomerang. Hits the lane twice and melts metal and shells.',
  trickboomerang: 'A disguised boomerang. Surprise-hits, then throws down the lane.',
  twinboomerang: 'Two Boomerang Bricks. Throws two boomerangs down the lane.',
  magnetwall: 'A wall that blocks and yanks lane bugs backward.',
  magnetshooter: 'Fires studs and yanks bugs in the lane backward.',
  magnetlobber: 'Lobs studs at flyers and bugs, and yanks the lane.',
  magnetfist: 'Punches close bugs and yanks the lane backward.',
  frostmagnet: 'Icy studs that chill bugs, plus a magnet yank.',
  spikymagnet: 'Floor spikes that poke walkers and yank them backward.',
  stickymagnet: 'Floor glue that slows walkers and yanks them backward.',
  magnetbank: 'Yanks bugs backward and gathers +10 bricks.',
  magnetmine: 'Yanks walkers backward, then explodes when they step on it.',
  magnetspring: 'Spring-punches flyers and yanks the lane backward.',
  zapmagnet: 'Electric studs that zap wet bugs, plus a magnet yank.',
  acidmagnet: 'Acid studs that melt metal, plus a magnet yank.',
  trickmagnet: 'A disguised magnet. Surprise-hits, then yanks the lane.',
  megamagnet: 'Two Magnet Bricks. Stronger yank and a longer hold.',
  magnetboomerang: 'Throws a boomerang and yanks bugs in the lane backward.',
  laserfort: 'A wall that blocks and fires a beam that hits every bug in the row.',
  lasershooter: 'Fires studs and a row laser that hits every bug in the row.',
  skylaser: 'Lobs studs at flyers and bugs, and fires a row laser.',
  laserfist: 'Punches close bugs and fires a row laser.',
  frostlaser: 'Icy studs that chill bugs, plus a row laser.',
  spikylaser: 'Floor spikes that poke walkers and fire a row laser.',
  stickylaser: 'Floor glue that slows walkers and fires a row laser.',
  laserbank: 'Fires a row laser and gathers +10 bricks.',
  lasermine: 'Fires a row laser until a walker sets off the bomb.',
  springlaser: 'Spring-punches flyers and fires a row laser.',
  zaplaser: 'Electric studs that zap wet bugs, plus a row laser.',
  acidlaser: 'Acid studs that melt metal, plus a row laser.',
  tricklaser: 'A disguised laser. Surprise-hits, then fires a row beam.',
  laserboomerang: 'Throws a boomerang and fires a row laser.',
  lasermagnet: 'Yanks the lane backward and fires a row laser.',
  repairfort: 'A wall that blocks and slowly fixes the Legos next to it.',
  repairshooter: 'Fires studs and slowly fixes neighboring Legos.',
  repairlobber: 'Lobs studs at flyers and bugs, and slowly fixes nearby Legos.',
  repairfist: 'Punches close bugs and slowly fixes neighboring Legos.',
  frostrepair: 'Icy studs that chill bugs, plus a slow repair pulse.',
  spikyrepair: 'Floor spikes that poke walkers and slowly fix nearby Legos.',
  stickyrepair: 'Floor glue that slows walkers and slowly fixes nearby Legos.',
  repairbank: 'Gathers +10 bricks and slowly fixes neighboring Legos.',
  repairmine: 'Slowly fixes nearby Legos, then explodes when a walker steps on it.',
  springrepair: 'Spring-punches flyers and slowly fixes neighboring Legos.',
  zaprepair: 'Electric studs that zap wet bugs, plus a slow repair pulse.',
  acidrepair: 'Acid studs that melt metal, plus a slow repair pulse.',
  trickrepair: 'A disguised repair brick. Surprise-hits, then fixes neighbors.',
  repairboomerang: 'Throws a boomerang and slowly fixes neighboring Legos.',
  repairmagnet: 'Yanks the lane backward and slowly fixes neighboring Legos.',
  repairlaser: 'Fires a row laser and slowly fixes the Legos next to it.',
};

const TRIPLE_BLURB: Record<TripleKind, string> = {
  missilefort: 'A wall that blocks and fires shell-cracking missiles. Any order works.',
  tripleshot: 'Three Shooters on one square. Fires three studs in every volley. Any order works.',
  megafortress: 'Three Walls stacked high. Very tough, stops flyers, and pokes whoever chews it. Any order works.',
  elementcannon: 'Ice, Tingling, and Corroding together. Fires icy, electric, and acid studs. Any order works.',
  frostmortar: 'Lobs icy explosive shells at flyers and ground bugs. Chills and cracks. Any order works.',
  spikedbruiser: 'Spiky punches on ground bugs and flying bugs. Extra crack on shells. Any order works.',
  coinbastion: 'A wall that blocks, shoots studs, and gathers bricks. Any order works.',
  hazardfloor: 'A floor that slows walkers and pokes them, then explodes. Any order works.',
  stormsky: 'Lobs electric arcs and spring-punches flyers. Any order works.',
  meltcrusher: 'A corrosive explosive punch. Heavy hits on shells and Metal Ants. Any order works.',
  megagatherer: 'Three Gatherers on one square. Pulls more bricks than a Turbo Gatherer. Any order works.',
  frozenrazor: 'Icy sticky spikes on the floor. Slows, chills, and shreds walkers. Any order works.',
  boomerangstorm: 'Three Boomerang Bricks on one square. Throws three boomerangs at once. Any order works.',
  supermagnet: 'Three Magnet Bricks. Pulls bugs back in its row and the rows next to it. Any order works.',
  prismlaser: 'Laser, Ice Shock, and Tingling. A beam that chills bugs and zaps them. Any order works.',
  meltdownlaser: 'Laser, Corroding Stud, and Blaster. A melty beam that blows up shells. Any order works.',
  lasercastle: 'Laser, Repair Brick, and Wall. A tough wall with a beam that fixes nearby Legos. Any order works.',
  starblaster: 'Laser, Boomerang Brick, and Shooter. Fires studs, a beam, and a boomerang. Any order works.',
  spikepit: 'Magnet, Spike Brick, and Glue Trap. Pulls bugs back onto sticky spikes. Any order works.',
  surpriseparty: 'Brick Trick, Magnet, and Blaster. Pretends to be a bug, pulls real bugs close, then goes boom. Any order works.',
  fixitfactory: 'Repair Brick, Gatherer, and Wall. Collects bricks and fixes nearby Legos faster. Any order works.',
  skysweeper: 'Boomerang, Lobber, and Spring. A boomerang that hits flyers on the way out and back. Any order works.',
  iceknight: 'Repair Brick, Smacker, and Ice Shock. Punches, chills bugs, and fixes its friends. Any order works.',
  thundertrick: 'Brick Trick, Tingling, and Lobber. Pretends to be a bug, then zaps everything around it. Any order works.',
};

const BUG_TRAITS: Record<EnemyKind, string[]> = {
  blob: ['GROUND'],
  beetle: ['SHELL', 'GROUND'],
  roller: ['FAST', 'GROUND'],
  pogo: ['HOPS', 'GROUND'],
  crab: ['SHELL', 'GROUND'],
  wisp: ['FOG', 'GROUND'],
  skitter: ['FAST', 'NIGHT'],
  moth: ['SHELL', 'FLYING'],
  flyingAnt: ['FLYING'],
  leech: ['LAVA', 'GROUND'],
  bumble: ['FLYING'],
  stink: ['STINK', 'GROUND'],
  flea: ['HOPS', 'FAST'],
  kingCrab: ['BOSS', 'SHELL'],
  skyHornet: ['BOSS', 'FLYING'],
  magmaQueen: ['BOSS', 'LAVA'],
  sapBeetle: ['ZAPS', 'GROUND'],
  ironHornet: ['SHELL', 'FLYING'],
  shellTank: ['SHELL', 'GROUND'],
  thief: ['STEALS BRICKS', 'GROUND'],
  hopper: ['HOPS', 'GROUND'],
  splitMite: ['SPLITS', 'GROUND'],
  miniMite: ['FAST', 'GROUND'],
  lakeLice: ['WATER', 'GROUND'],
  metalAnt: ['SHELL', 'METAL', 'GROUND'],
  xray: ['X-RAY', 'SHELL', 'GROUND'],
  bubbleBug: ['BUBBLE', 'GROUND'],
  tunnelWorm: ['BURROW', 'GROUND'],
  medicMoth: ['HEAL', 'FLYING'],
  rocketRoach: ['FAST', 'GROUND'],
  mirrorBeetle: ['MIRROR', 'SHELL', 'GROUND'],
  snowBeetle: ['FREEZE', 'GROUND'],
  webSpider: ['WEB', 'GROUND'],
  ghostGnat: ['FADE', 'GROUND'],
  glueSlug: ['HEAL', 'GROUND'],
  ramRhino: ['CHARGE', 'GROUND'],
  bugKing: ['BOSS', 'CROWN', 'GROUND'],
  termite: ['CHEWS', 'GROUND'],
  smokeBug: ['SMOKE', 'GROUND'],
  balloonBug: ['FLYING'],
  bombBeetle: ['BOMB', 'GROUND'],
  dizzyDragonfly: ['ZIGZAG', 'GROUND'],
  shellSnail: ['SHELL', 'GROUND'],
  glowWorm: ['GLOW', 'GROUND'],
};

const BUG_BLURB: Record<EnemyKind, string> = {
  blob: 'Bouncy and slow. Any shooter can pop it. On later levels it gets back up once.',
  beetle: 'Hard shell takes less stud damage. Brick Blaster or Missiler cracks it.',
  roller: 'Low health, very fast. Shoot it early. Later, it hops over plain walls.',
  pogo: 'Springs over any tower. Glue Trap buys time so shooters can hit it.',
  crab: 'Shell holds while it walks. Brick Blaster or Missiler cracks it.',
  wisp: 'Hides in fog on the side lanes. Traps still slow what you cannot see.',
  skitter: 'Zips out of the dark. Shoot early, before it reaches your towers.',
  moth: 'Flies over plain walls. Spike Wall snags it. Missiler cracks the shell.',
  flyingAnt: 'Flies high, so flat studs miss. Stud Lobber hits it. Spikes snag it.',
  leech: 'Molten coat. Regular studs tickle it. Ice Shock cools it.',
  bumble: 'Flies high like a Flying Ant. Stud Lobber hits it. First hit makes it zip.',
  stink: 'Puffs a cloud that slows nearby towers. Floor traps keep working.',
  flea: 'Tiny, fast, and hops walls. Spike Brick and Glue Trap catch it on the floor.',
  kingCrab: 'Giant armored crab. Brick Blaster or Missiler cracks the crown shell.',
  skyHornet: 'Giant flying hornet. Flat studs miss. Lobber, Spring, or spikes hit it.',
  magmaQueen: 'Molten queen. Studs tickle her. Ice Shock cools her.',
  sapBeetle: 'Zaps a tower offline for a few seconds. Floor traps ignore the zap.',
  ironHornet: 'Armored flyer. Spring Hitter cracks its flying shell!',
  shellTank: 'Slow armored crawler. Brick Blaster blows through its heavy shell!',
  thief: 'Steals bricks while chewing. Guard Gatherers and pop it fast.',
  hopper: 'Leaps over blocking walls. Floor traps still catch it.',
  splitMite: 'Pops into two tiny mites when defeated. Keep shooting the extras.',
  miniMite: 'Tiny and fast. Does not split again.',
  lakeLice: 'Glossy water coat. Ordinary studs take a while. Tingling Studder zaps it.',
  metalAnt: 'Slow steel armor. Ordinary studs tickle it. Corroding Stud melts it.',
  xray: 'Sees through Brick Trick and chews it like any other tower. Brick Blaster pops it.',
  bubbleBug: 'A bubble shield soaks the first few hits. Boomerang Brick pops the bubbles fast.',
  tunnelWorm: 'Burrows under the first tower it meets. Spike Brick still pokes it underground.',
  medicMoth: 'Flies and heals nearby bugs. Spring Hitter punches it out of the air.',
  rocketRoach: 'Gets faster every time it takes a hit. Magnet Brick yanks it back and holds it.',
  mirrorBeetle: 'A shiny shell deflects some straight shots. Stud Lobber still hits from above.',
  snowBeetle: 'Freezes the Lego in front of it, so that Lego stops working for a short time. Brick Blaster pops the ice.',
  webSpider: 'Wraps a Lego in web so it attacks more slowly for a while. Stud Smacker punches through the web.',
  ghostGnat: 'Fades in and out. Ordinary shots miss while it is faded. Tingling Studder hits it even then.',
  glueSlug: 'Heals when it crawls over Sticky Traps. Corroding Stud melts the slug and stops the heal.',
  ramRhino: 'Charges and smashes hard into the first Lego it hits, once. Brick Trick fools it into wasting the charge.',
  bugKing: 'Calls in small bugs and wears an armored crown. Smacker cracks the crown, then Shooters finish him.',
  termite: 'Chews Legos super fast. Repair Brick slowly fixes the chewed towers so they last.',
  smokeBug: 'Puffs smoke that blocks ordinary shots in its row for a while. Laser Brick cuts through the smoke.',
  balloonBug: 'Floats over every Lego. Magnet Brick pulls it down to the ground so other towers can hit it.',
  bombBeetle: 'Explodes next to a Lego and hurts the Legos around it. Stud Lobber pops it from far away.',
  dizzyDragonfly: 'Zigzags between rows as it walks. Glue Trap stops the zigzag and slows it down.',
  shellSnail: 'Hides in its shell when hit and takes much less damage for a moment. Stud Smacker cracks it open.',
  glowWorm: 'Makes nearby bugs walk faster. Ice Shock cools it down and stops the glow.',
};

const BUG_WEAK: Record<EnemyKind, string> = {
  blob: 'Shooter, Lobber',
  beetle: 'Brick Blaster, Smacker, Corroding Stud',
  roller: 'Shooter, Lobber',
  pogo: 'Glue Trap, Shooter',
  crab: 'Brick Blaster, Smacker, Corroding Stud',
  wisp: 'Shooter, Glue Trap',
  skitter: 'Shooter, Lobber',
  moth: 'Spring Hitter, Lobber',
  flyingAnt: 'Lobber, Spike Wall',
  leech: 'Ice Shock',
  bumble: 'Lobber, Spring Hitter',
  stink: 'Spike Brick, Glue Trap',
  flea: 'Spike Brick, Glue Trap',
  kingCrab: 'Brick Blaster, Missiler, Smacker',
  skyHornet: 'Lobber, Spring Hitter, Spike Wall',
  magmaQueen: 'Ice Shock',
  sapBeetle: 'Spike Brick, Glue Trap',
  ironHornet: 'Spring Hitter, Lobber',
  shellTank: 'Brick Blaster, Smacker, Corroding Stud',
  thief: 'Shooter, Lobber',
  hopper: 'Spike Brick, Glue Trap',
  splitMite: 'Shooter, Lobber',
  miniMite: 'Shooter, Spike Brick',
  lakeLice: 'Tingling Studder',
  metalAnt: 'Corroding Stud',
  xray: 'Brick Blaster',
  bubbleBug: 'Boomerang Brick',
  tunnelWorm: 'Spike Brick',
  medicMoth: 'Spring',
  rocketRoach: 'Magnet Brick',
  mirrorBeetle: 'Lobber',
  snowBeetle: 'Brick Blaster',
  webSpider: 'Smacker',
  ghostGnat: 'Tingling Studder',
  glueSlug: 'Corroding Stud',
  ramRhino: 'Brick Trick',
  bugKing: 'Smacker',
  termite: 'Repair Brick',
  smokeBug: 'Laser Brick',
  balloonBug: 'Magnet Brick',
  bombBeetle: 'Lobber',
  dizzyDragonfly: 'Glue Trap',
  shellSnail: 'Smacker',
  glowWorm: 'Ice Shock',
};

export function hpBadge(hp: number): string {
  if (!Number.isFinite(hp)) return 'FLOOR TRAP';
  return `HP ${Math.round(hp)}`;
}

export function speedFeel(speed: number): string {
  if (speed >= 1.2) return 'ZOOMY';
  if (speed >= 0.8) return 'FAST';
  if (speed >= 0.4) return 'STEADY';
  return 'SLOW';
}

export function legoRole(kind: ToolKind): string {
  return LEGO_ROLE[kind];
}

export function legoBlurb(kind: ToolKind): string {
  return LEGO_BLURB[kind];
}

const AIR_MERGES: ReadonlySet<string> = new Set([
  'haillobber',
  'crashlobber',
  'skybastion',
  'goolobber',
  'twinlobber',
  'skyrepeater',
  'burrlobber',
  'mortarlobber',
  'stormlobber',
  'acidmortar',
  'frostmortar',
  'stormsky',
  'skyboomerang',
  'magnetlobber',
  'skylaser',
  'repairlobber',
  'skysweeper',
]);

export function mergeRole(kind: MergeKind): string {
  if (isGatherKind(kind)) return 'ECONOMY';
  if (isSpringKind(kind) || AIR_MERGES.has(kind)) return 'AIR';
  if (isMineKind(kind) || isFloorKind(kind)) return 'TRAP';
  if (isIceKind(kind)) return 'GROUND';
  return 'GROUND';
}

export function mergeBlurb(kind: MergeKind): string {
  return MERGE_BLURB[kind];
}

export function tripleBlurb(kind: TripleKind): string {
  return TRIPLE_BLURB[kind];
}

export function tripleRole(kind: TripleKind): string {
  if (isGatherKind(kind)) return 'ECONOMY';
  if (isSpringKind(kind) || kind === 'frostmortar') return 'AIR';
  if (isMineKind(kind) || isFloorKind(kind)) return 'TRAP';
  return 'GROUND';
}

export function bugTraits(kind: EnemyKind): string[] {
  return BUG_TRAITS[kind];
}

export function bugBlurb(kind: EnemyKind): string {
  return BUG_BLURB[kind];
}

export function bugWeakAgainst(kind: EnemyKind): string {
  return BUG_WEAK[kind];
}

export function tabCount(tab: AlmanacTab): number {
  if (tab === 'legos') return ALMANAC_LEGOS.length;
  if (tab === 'merges') return ALMANAC_MERGES.length;
  if (tab === 'triples') return ALMANAC_TRIPLES.length;
  return ALMANAC_BUGS.length;
}

export function pageSize(L: Layout, tab: AlmanacTab): number {
  if (tab === 'legos') return L.portrait ? 12 : 14;
  if (tab === 'triples') return 12;
  if (L.portrait) return tab === 'merges' ? 8 : 8;
  return 12;
}

export function pageCount(L: Layout, tab: AlmanacTab): number {
  return Math.max(1, Math.ceil(tabCount(tab) / pageSize(L, tab)));
}

export function legoButtonRect(L: Layout, screen: 'title' | 'play' | 'modes'): Rect {
  if (screen === 'title' || screen === 'modes') {
    if (L.portrait) return { x: 8, y: 8, w: 118, h: 52 };
    return { x: 16, y: 8, w: 132, h: 56 };
  }
  if (L.portrait) {
    return { x: 8, y: L.lawn.y + L.lawn.h + 6, w: 112, h: 56 };
  }
  // Bottom-left of the fort column: under the keep, clear of the flag, lawn, and toolbar.
  return { x: 10, y: 484, w: 122, h: 86 };
}

export interface AlmanacLayout {
  book: Rect;
  close: Rect;
  tabs: Record<AlmanacTab, Rect>;
  grid: Rect;
  tiles: Rect[];
  prev: Rect;
  next: Rect;
  pageLabel: { x: number; y: number };
  spotlight: Rect;
  paged: boolean;
  cashPill: Rect;
  upgradeBtn: Rect;
}

export function almanacLayout(L: Layout, tab: AlmanacTab, page: number): AlmanacLayout {
  const book: Rect = L.portrait
    ? { x: 16, y: 16, w: L.W - 32, h: L.H - 32 }
    : { x: 28, y: 16, w: L.W - 56, h: L.H - 32 };
  const close: Rect = { x: book.x + book.w - (L.portrait ? 118 : 132), y: book.y + 14, w: L.portrait ? 102 : 116, h: L.portrait ? 48 : 52 };
  const tabY = book.y + (L.portrait ? 70 : 18);
  const tabH = L.portrait ? 46 : 50;
  const tabW = L.portrait ? (book.w - 40) / 4 : 132;
  const tabX0 = L.portrait ? book.x + 12 : book.x + 292;
  const tabs: Record<AlmanacTab, Rect> = {
    legos: { x: tabX0, y: tabY, w: tabW - 6, h: tabH },
    merges: { x: tabX0 + tabW, y: tabY, w: tabW - 6, h: tabH },
    triples: { x: tabX0 + tabW * 2, y: tabY, w: tabW - 6, h: tabH },
    bugs: { x: tabX0 + tabW * 3, y: tabY, w: tabW - 6, h: tabH },
  };
  const bodyY = L.portrait ? tabY + tabH + 12 : book.y + 84;
  const bodyH = book.y + book.h - bodyY - 16;
  const split = L.portrait ? 0.52 : 0.58;
  const grid: Rect = {
    x: book.x + 16,
    y: bodyY,
    w: Math.round((book.w - 40) * split),
    h: bodyH,
  };
  const spotlight: Rect = {
    x: grid.x + grid.w + 12,
    y: bodyY,
    w: book.x + book.w - 16 - (grid.x + grid.w + 12),
    h: bodyH,
  };
  const paged = pageCount(L, tab) > 1;
  const pagerH = paged ? (L.portrait ? 52 : 56) : 0;
  const cols = tab === 'legos' ? (L.portrait ? 2 : 7) : tab === 'triples' ? (L.portrait ? 2 : 6) : L.portrait ? 2 : 4;
  const rows = tab === 'legos' || tab === 'triples' ? (L.portrait ? 6 : 2) : L.portrait ? 4 : 3;
  const gap = L.portrait ? 8 : 10;
  const innerW = grid.w - 16;
  const innerH = grid.h - 16 - pagerH;
  const tw = (innerW - gap * (cols - 1)) / cols;
  const th = (innerH - gap * (rows - 1)) / rows;
  const tiles: Rect[] = [];
  const size = pageSize(L, tab);
  const start = page * size;
  const count = Math.min(size, tabCount(tab) - start);
  for (let i = 0; i < count; i++) {
    const col = i % cols;
    const row = Math.floor(i / cols);
    tiles.push({
      x: grid.x + 8 + col * (tw + gap),
      y: grid.y + 8 + row * (th + gap),
      w: tw,
      h: th,
    });
  }
  const prev: Rect = { x: grid.x + 8, y: grid.y + grid.h - pagerH + 4, w: L.portrait ? 110 : 128, h: pagerH - 10 };
  const next: Rect = { x: grid.x + grid.w - (L.portrait ? 118 : 136), y: prev.y, w: L.portrait ? 110 : 128, h: prev.h };
  const cashPill: Rect = L.portrait
    ? { x: close.x - 118, y: book.y + 16, w: 108, h: 40 }
    : { x: Math.min(A_tabsEnd(tabs) + 8, close.x - 118), y: tabY + 6, w: 108, h: tabH - 12 };
  const upgradeH = L.portrait ? 46 : 52;
  const upgradeBtn: Rect = {
    x: spotlight.x + 14,
    y: spotlight.y + spotlight.h - upgradeH - 12,
    w: spotlight.w - 28,
    h: upgradeH,
  };
  return {
    book,
    close,
    tabs,
    grid,
    tiles,
    prev,
    next,
    pageLabel: { x: grid.x + grid.w / 2, y: prev.y + prev.h / 2 },
    spotlight,
    paged,
    cashPill,
    upgradeBtn,
  };
}

function A_tabsEnd(tabs: Record<AlmanacTab, Rect>) {
  return tabs.bugs.x + tabs.bugs.w;
}

export function towerLabel(kind: TowerKind): string {
  return TOWERS[kind].label;
}

export function bugLabel(kind: EnemyKind): string {
  return ENEMIES[kind].label;
}

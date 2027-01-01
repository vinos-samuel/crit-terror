# Crit-terror

A fifteen-level tower-defense game for Savyr. Snap brick towers onto the grid, merge them, and stop waves of silly critters. They pour out of the rift on the right and march toward your fortress on the left.

- Hand-drawn comic look: thick wobbly ink outlines, flat pastels, and pencil hatching. Every sprite is drawn in code on a `<canvas>`, so there are no image assets and nothing borrowed from existing brands.
- Plays with a mouse (laptop) or touch (iPad and phones). The layout adapts to landscape and portrait.
- Static site with no backend, accounts, or analytics.

## How to play

1. On the title screen, pick a level or **Endless**. Level 1 is open immediately. Clearing a level unlocks the next one. Endless is always available. Keys `1`–`9` pick a level, `0` starts Endless. Levels 10–15 are picked by tapping the title cards.
2. Pick a tower from the toolbar, then tap or click an empty square to place it. The tower stays selected so you can place several in a row. Tap the button again to deselect it.
3. Drop one base piece on another to **merge**. You pay only for the piece you just placed. A comic burst names the result. From Level 2, drop a third matching piece onto that merge to make a **triple**.
4. Press **Start Wave**. After each wave you get a short build break (tap the button to skip it).
5. Survive every wave to win. If **3 critters** reach the fortress, you lose. After a win, **Next Level** opens the following level and the title gallery reveals one new critter. After Level 15, **Endless** keeps going.

Keyboard shortcuts: `1` `2` `3` `4` `5` pick a tower on the current toolbar page. `Tab` or `Q` flips the toolbar page. `Space` starts the wave, `P` or `Esc` pauses, `Enter` replays the current level, `N` goes to the next level after a win (or Endless after Level 15).

The **LEGO** button opens the Almanac: every Lego, merge recipe, triple, and bug, unlocked from the start. It pauses a live wave. **CLOSE**, `Esc`, or a tap outside the book puts you back.

Clearing any wave, including the last wave of a level, awards **+$50**. Cash and Lego upgrade levels stay on this device. In the Almanac **LEGOS (17)** tab you can spend cash to raise a base Lego from LVL 1 to LVL 5. The first upgrade costs **$100**, then **$150**, **$200**, and **$250**. LVL 1 stats match the original lawn. Each level above that adds **+20%** damage and HP. Gatherer drops **+3** extra bricks per level. Glue Trap slows harder and chips a little. Merged Legos inherit the average upgrade of their two base pieces. Triples inherit the average upgrade of their three base pieces.

### Merges

The toolbar shows **5 towers on pages 1–3** and **2 larger towers on page 4**. Page 1 is **Wall, Shooter, Lobber, Smacker, Ice Shock**. Page 2 is **Spike Brick, Trap, Gatherer, Blaster, Spring**. Page 3 is **Tingling, Corroding, Brick Trick, Boomerang Brick, Magnet Brick**. Page 4 is **Laser Brick, Repair Brick**. Flip with the **1/4** button, or `Tab` / `Q`. Merges are never buttons.

| Drop | Onto | Result | You pay | From |
| --- | --- | --- | --- | --- |
| Shooter | Wall | **Bastion** (or the other way around) | the piece you dropped | every level |
| Shooter | Trap | **Missiler** (or the other way around) | the piece you dropped | Level 2+ |
| Wall | Trap | **Sticky Barricade** (or the other way around) | the piece you dropped | Level 2+ |
| Shooter | Shooter | **Twin Shot** | the second Shooter (50) | Level 2+ |
| Wall | Wall | **Spike Wall** | the second Wall (40) | Level 2+ |
| Ice Shock | Stud Lobber | **Hail Lobber** (or the other way around) | the piece you dropped | Level 2+ |
| Ice Shock | Stud Smacker | **Frost Fist** (or the other way around) | the piece you dropped | Level 2+ |
| Stud Lobber | Stud Smacker | **Crash Lobber** (or the other way around) | the piece you dropped | Level 2+ |
| Ice Shock | Wall | **Glacier Wall** (or the other way around) | the piece you dropped | Level 2+ |
| Stud Lobber | Wall | **Sky Bastion** (or the other way around) | the piece you dropped | Level 2+ |
| Stud Smacker | Wall | **Fort Fist** (or the other way around) | the piece you dropped | Level 2+ |
| Ice Shock | Shooter | **Frost Repeater** (or the other way around) | the piece you dropped | Level 2+ |
| Stud Lobber | Shooter | **Sky Repeater** (or the other way around) | the piece you dropped | Level 2+ |
| Stud Smacker | Shooter | **Brawler Turret** (or the other way around) | the piece you dropped | Level 2+ |
| Ice Shock | Trap | **Permafrost Trap** (or the other way around) | the piece you dropped | Level 2+ |
| Stud Lobber | Trap | **Goo Lobber** (or the other way around) | the piece you dropped | Level 2+ |
| Stud Smacker | Trap | **Sticky Slammer** (or the other way around) | the piece you dropped | Level 2+ |
| Ice Shock | Ice Shock | **Blizzard Shot** | the second Ice Shock (50) | Level 2+ |
| Stud Lobber | Stud Lobber | **Twin Lobber** | the second Lobber (50) | Level 2+ |
| Stud Smacker | Stud Smacker | **Mega Smacker** | the second Smacker (50) | Level 2+ |
| Spike Brick | Wall | **Thorn Fort** (or the other way around) | the piece you dropped | Level 2+ |
| Spike Brick | Shooter | **Quill Shooter** (or the other way around) | the piece you dropped | Level 2+ |
| Spike Brick | Lobber | **Burr Lobber** (or the other way around) | the piece you dropped | Level 2+ |
| Spike Brick | Smacker | **Spiked Fist** (or the other way around) | the piece you dropped | Level 2+ |
| Spike Brick | Ice Shock | **Icicle Spike** (or the other way around) | the piece you dropped | Level 2+ |
| Spike Brick | Trap | **Razor Goo** (or the other way around) | the piece you dropped | Level 2+ |
| Spike Brick | Spike Brick | **Mega Spikes** | the second Spike Brick (40) | Level 2+ |
| Gatherer | Wall | **Vault Wall** (or the other way around) | the piece you dropped | Level 2+ |
| Gatherer | Shooter | **Coin Shooter** (or the other way around) | the piece you dropped | Level 2+ |
| Gatherer | Lobber | **Sky Harvester** (or the other way around) | the piece you dropped | Level 2+ |
| Gatherer | Smacker | **Gold Knuckle** (or the other way around) | the piece you dropped | Level 2+ |
| Gatherer | Ice Shock | **Frost Bank** (or the other way around) | the piece you dropped | Level 2+ |
| Gatherer | Spike Brick | **Spike Mint** (or the other way around) | the piece you dropped | Level 2+ |
| Gatherer | Trap | **Sticky Mint** (or the other way around) | the piece you dropped | Level 2+ |
| Gatherer | Gatherer | **Turbo Gatherer** | the second Gatherer (30) | Level 2+ |
| Gatherer | Blaster | **Jackpot Mine** (or the other way around) | the piece you dropped | Level 2+ |
| Gatherer | Spring | **Sky Bank** (or the other way around) | the piece you dropped | Level 2+ |
| Blaster | Wall | **Blast Wall** (or the other way around) | the piece you dropped | Level 2+ |
| Blaster | Shooter | **Boom Shooter** (or the other way around) | the piece you dropped | Level 2+ |
| Blaster | Lobber | **Mortar Lobber** (or the other way around) | the piece you dropped | Level 2+ |
| Blaster | Smacker | **Boom Fist** (or the other way around) | the piece you dropped | Level 2+ |
| Blaster | Ice Shock | **Cryo Mine** (or the other way around) | the piece you dropped | Level 2+ |
| Blaster | Spike Brick | **Shrapnel Mine** (or the other way around) | the piece you dropped | Level 2+ |
| Blaster | Trap | **Sticky Bomb** (or the other way around) | the piece you dropped | Level 2+ |
| Blaster | Blaster | **Mega Blaster** | the second Blaster (40) | Level 2+ |
| Blaster | Spring | **Flak Spring** (or the other way around) | the piece you dropped | Level 2+ |
| Spring | Wall | **Bouncer Fort** (or the other way around) | the piece you dropped | Level 2+ |
| Spring | Shooter | **Anti-Air Turret** (or the other way around) | the piece you dropped | Level 2+ |
| Spring | Lobber | **Spring Lobber** (or the other way around) | the piece you dropped | Level 2+ |
| Spring | Smacker | **Double Puncher** (or the other way around) | the piece you dropped | Level 2+ |
| Spring | Ice Shock | **Frost Spring** (or the other way around) | the piece you dropped | Level 2+ |
| Spring | Spike Brick | **Spike Spring** (or the other way around) | the piece you dropped | Level 2+ |
| Spring | Trap | **Snare Spring** (or the other way around) | the piece you dropped | Level 2+ |
| Spring | Spring | **Super Spring** | the second Spring (50) | Level 2+ |
| Tingling | Wall | **Shock Wall** (or the other way around) | the piece you dropped | Level 2+ |
| Tingling | Shooter | **Spark Repeater** (or the other way around) | the piece you dropped | Level 2+ |
| Tingling | Lobber | **Storm Lobber** (or the other way around) | the piece you dropped | Level 2+ |
| Tingling | Smacker | **Thunder Fist** (or the other way around) | the piece you dropped | Level 2+ |
| Tingling | Ice Shock | **Frost Volt** (or the other way around) | the piece you dropped | Level 2+ |
| Tingling | Spike Brick | **Volt Spikes** (or the other way around) | the piece you dropped | Level 2+ |
| Tingling | Trap | **Static Glue** (or the other way around) | the piece you dropped | Level 2+ |
| Tingling | Gatherer | **Spark Bank** (or the other way around) | the piece you dropped | Level 2+ |
| Tingling | Blaster | **EMP Mine** (or the other way around) | the piece you dropped | Level 2+ |
| Tingling | Spring | **Zap Spring** (or the other way around) | the piece you dropped | Level 2+ |
| Corroding | Wall | **Acid Wall** (or the other way around) | the piece you dropped | Level 2+ |
| Corroding | Shooter | **Venom Repeater** (or the other way around) | the piece you dropped | Level 2+ |
| Corroding | Lobber | **Acid Mortar** (or the other way around) | the piece you dropped | Level 2+ |
| Corroding | Smacker | **Melt Knuckle** (or the other way around) | the piece you dropped | Level 2+ |
| Corroding | Ice Shock | **Slush Acid** (or the other way around) | the piece you dropped | Level 2+ |
| Corroding | Spike Brick | **Acid Spikes** (or the other way around) | the piece you dropped | Level 2+ |
| Corroding | Trap | **Acid Puddle** (or the other way around) | the piece you dropped | Level 2+ |
| Corroding | Gatherer | **Acid Mint** (or the other way around) | the piece you dropped | Level 2+ |
| Corroding | Blaster | **Melt Bomb** (or the other way around) | the piece you dropped | Level 2+ |
| Corroding | Spring | **Acid Spring** (or the other way around) | the piece you dropped | Level 2+ |
| Tingling | Corroding | **Acid Zapper** (or the other way around) | the piece you dropped | Level 2+ |
| Tingling | Tingling | **Volt Cannon** | the second Tingling (50) | Level 2+ |
| Corroding | Corroding | **Acid Blaster** | the second Corroding (50) | Level 2+ |
| Brick Trick | Wall | **Trick Wall** (or the other way around) | the piece you dropped | Level 2+ |
| Brick Trick | Shooter | **Trick Shot** (or the other way around) | the piece you dropped | Level 2+ |
| Brick Trick | Lobber | **Trick Lob** (or the other way around) | the piece you dropped | Level 2+ |
| Brick Trick | Smacker | **Trick Punch** (or the other way around) | the piece you dropped | Level 2+ |
| Brick Trick | Ice Shock | **Frost Trick** (or the other way around) | the piece you dropped | Level 2+ |
| Brick Trick | Spike Brick | **Spike Trick** (or the other way around) | the piece you dropped | Level 2+ |
| Brick Trick | Trap | **Glue Trick** (or the other way around) | the piece you dropped | Level 2+ |
| Brick Trick | Gatherer | **Trick Bank** (or the other way around) | the piece you dropped | Level 2+ |
| Brick Trick | Blaster | **Trick Bomb** (or the other way around) | the piece you dropped | Level 2+ |
| Brick Trick | Spring | **Trick Spring** (or the other way around) | the piece you dropped | Level 2+ |
| Brick Trick | Tingling | **Zap Trick** (or the other way around) | the piece you dropped | Level 2+ |
| Brick Trick | Corroding | **Melt Trick** (or the other way around) | the piece you dropped | Level 2+ |
| Brick Trick | Brick Trick | **Double Trick** | the second Brick Trick (50) | Level 2+ |
| Boomerang Brick | Wall | **Boomerang Fort** (or the other way around) | the piece you dropped | Level 2+ |
| Boomerang Brick | Shooter | **Boomerang Shooter** (or the other way around) | the piece you dropped | Level 2+ |
| Boomerang Brick | Lobber | **Sky Boomerang** (or the other way around) | the piece you dropped | Level 2+ |
| Boomerang Brick | Smacker | **Boomerang Fist** (or the other way around) | the piece you dropped | Level 2+ |
| Boomerang Brick | Ice Shock | **Frost Boomerang** (or the other way around) | the piece you dropped | Level 2+ |
| Boomerang Brick | Spike Brick | **Spiky Boomerang** (or the other way around) | the piece you dropped | Level 2+ |
| Boomerang Brick | Trap | **Sticky Boomerang** (or the other way around) | the piece you dropped | Level 2+ |
| Boomerang Brick | Gatherer | **Boomerang Bank** (or the other way around) | the piece you dropped | Level 2+ |
| Boomerang Brick | Blaster | **Boom Boomerang** (or the other way around) | the piece you dropped | Level 2+ |
| Boomerang Brick | Spring | **Spring Boomerang** (or the other way around) | the piece you dropped | Level 2+ |
| Boomerang Brick | Tingling | **Zap Boomerang** (or the other way around) | the piece you dropped | Level 2+ |
| Boomerang Brick | Corroding | **Acid Boomerang** (or the other way around) | the piece you dropped | Level 2+ |
| Boomerang Brick | Brick Trick | **Trick Boomerang** (or the other way around) | the piece you dropped | Level 2+ |
| Boomerang Brick | Boomerang Brick | **Twin Boomerang** | the second Boomerang Brick (50) | Level 2+ |
| Magnet Brick | Wall | **Magnet Wall** (or the other way around) | the piece you dropped | Level 2+ |
| Magnet Brick | Shooter | **Magnet Shooter** (or the other way around) | the piece you dropped | Level 2+ |
| Magnet Brick | Lobber | **Magnet Lobber** (or the other way around) | the piece you dropped | Level 2+ |
| Magnet Brick | Smacker | **Magnet Fist** (or the other way around) | the piece you dropped | Level 2+ |
| Magnet Brick | Ice Shock | **Frost Magnet** (or the other way around) | the piece you dropped | Level 2+ |
| Magnet Brick | Spike Brick | **Spiky Magnet** (or the other way around) | the piece you dropped | Level 2+ |
| Magnet Brick | Trap | **Sticky Magnet** (or the other way around) | the piece you dropped | Level 2+ |
| Magnet Brick | Gatherer | **Magnet Bank** (or the other way around) | the piece you dropped | Level 2+ |
| Magnet Brick | Blaster | **Magnet Mine** (or the other way around) | the piece you dropped | Level 2+ |
| Magnet Brick | Spring | **Magnet Spring** (or the other way around) | the piece you dropped | Level 2+ |
| Magnet Brick | Tingling | **Zap Magnet** (or the other way around) | the piece you dropped | Level 2+ |
| Magnet Brick | Corroding | **Acid Magnet** (or the other way around) | the piece you dropped | Level 2+ |
| Magnet Brick | Brick Trick | **Trick Magnet** (or the other way around) | the piece you dropped | Level 2+ |
| Magnet Brick | Magnet Brick | **Mega Magnet** | the second Magnet Brick (40) | Level 2+ |
| Boomerang Brick | Magnet Brick | **Magnet Boomerang** (or the other way around) | the piece you dropped | Level 2+ |
| Laser Brick | Wall | **Laser Fort** (or the other way around) | the piece you dropped | Level 2+ |
| Laser Brick | Shooter | **Laser Shooter** (or the other way around) | the piece you dropped | Level 2+ |
| Laser Brick | Lobber | **Sky Laser** (or the other way around) | the piece you dropped | Level 2+ |
| Laser Brick | Smacker | **Laser Fist** (or the other way around) | the piece you dropped | Level 2+ |
| Laser Brick | Ice Shock | **Frost Laser** (or the other way around) | the piece you dropped | Level 2+ |
| Laser Brick | Spike Brick | **Spiky Laser** (or the other way around) | the piece you dropped | Level 2+ |
| Laser Brick | Glue Trap | **Sticky Laser** (or the other way around) | the piece you dropped | Level 2+ |
| Laser Brick | Gatherer | **Laser Bank** (or the other way around) | the piece you dropped | Level 2+ |
| Laser Brick | Blaster | **Laser Mine** (or the other way around) | the piece you dropped | Level 2+ |
| Laser Brick | Spring | **Spring Laser** (or the other way around) | the piece you dropped | Level 2+ |
| Laser Brick | Tingling Studder | **Zap Laser** (or the other way around) | the piece you dropped | Level 2+ |
| Laser Brick | Corroding Stud | **Acid Laser** (or the other way around) | the piece you dropped | Level 2+ |
| Laser Brick | Brick Trick | **Trick Laser** (or the other way around) | the piece you dropped | Level 2+ |
| Laser Brick | Boomerang Brick | **Laser Boomerang** (or the other way around) | the piece you dropped | Level 2+ |
| Laser Brick | Magnet Brick | **Laser Magnet** (or the other way around) | the piece you dropped | Level 2+ |
| Repair Brick | Wall | **Repair Fort** (or the other way around) | the piece you dropped | Level 2+ |
| Repair Brick | Shooter | **Repair Shooter** (or the other way around) | the piece you dropped | Level 2+ |
| Repair Brick | Lobber | **Repair Lobber** (or the other way around) | the piece you dropped | Level 2+ |
| Repair Brick | Smacker | **Repair Fist** (or the other way around) | the piece you dropped | Level 2+ |
| Repair Brick | Ice Shock | **Frost Repair** (or the other way around) | the piece you dropped | Level 2+ |
| Repair Brick | Spike Brick | **Spiky Repair** (or the other way around) | the piece you dropped | Level 2+ |
| Repair Brick | Glue Trap | **Sticky Repair** (or the other way around) | the piece you dropped | Level 2+ |
| Repair Brick | Gatherer | **Repair Bank** (or the other way around) | the piece you dropped | Level 2+ |
| Repair Brick | Blaster | **Repair Mine** (or the other way around) | the piece you dropped | Level 2+ |
| Repair Brick | Spring | **Spring Repair** (or the other way around) | the piece you dropped | Level 2+ |
| Repair Brick | Tingling Studder | **Zap Repair** (or the other way around) | the piece you dropped | Level 2+ |
| Repair Brick | Corroding Stud | **Acid Repair** (or the other way around) | the piece you dropped | Level 2+ |
| Repair Brick | Brick Trick | **Trick Repair** (or the other way around) | the piece you dropped | Level 2+ |
| Repair Brick | Boomerang Brick | **Repair Boomerang** (or the other way around) | the piece you dropped | Level 2+ |
| Repair Brick | Magnet Brick | **Repair Magnet** (or the other way around) | the piece you dropped | Level 2+ |
| Laser Brick | Repair Brick | **Repair Laser** (or the other way around) | the piece you dropped | Level 2+ |

A two-Lego merge can take one matching third piece and become a triple. A triple cannot be merged again. Level 1 can still make a Bastion. Every other merge, including every triple, waits until Level 2.

### Triple merges

Available from Level 2 and in Endless. Order does not matter. You pay only the brick cost of the third piece. The triple's total cost is the sum of its three pieces.

| Pieces | Result | Total cost |
| --- | --- | --- |
| Wall + Shooter + Trap | **Missile Fort** | 120 |
| Shooter + Shooter + Shooter | **Triple Shot** | 150 |
| Wall + Wall + Wall | **Mega Fortress** | 120 |
| Ice Shock + Tingling + Corroding | **Element Cannon** | 150 |
| Lobber + Blaster + Ice Shock | **Frost Mortar** | 140 |
| Smacker + Spring + Spike Brick | **Spiked Bruiser** | 140 |
| Wall + Gatherer + Shooter | **Coin Bastion** | 120 |
| Trap + Spike Brick + Blaster | **Hazard Floor** | 110 |
| Lobber + Spring + Tingling | **Storm Sky** | 150 |
| Smacker + Corroding + Blaster | **Melt Crusher** | 140 |
| Gatherer + Gatherer + Gatherer | **Mega Gatherer** | 90 |
| Ice Shock + Trap + Spike Brick | **Frozen Razor** | 120 |
| Boomerang Brick + Boomerang Brick + Boomerang Brick | **Boomerang Storm** | 150 |
| Magnet Brick + Magnet Brick + Magnet Brick | **Super Magnet** | 120 |
| Laser Brick + Ice Shock + Tingling Studder | **Prism Laser** | 160 |
| Laser Brick + Corroding Stud + Blaster | **Meltdown Laser** | 150 |
| Laser Brick + Repair Brick + Wall | **Laser Castle** | 140 |
| Laser Brick + Boomerang Brick + Shooter | **Star Blaster** | 160 |
| Magnet Brick + Spike Brick + Glue Trap | **Spike Pit** | 110 |
| Brick Trick + Magnet Brick + Blaster | **Surprise Party** | 130 |
| Repair Brick + Gatherer + Wall | **Fix-It Factory** | 110 |
| Boomerang Brick + Lobber + Spring | **Sky Sweeper** | 150 |
| Repair Brick + Smacker + Ice Shock | **Ice Knight** | 140 |
| Brick Trick + Tingling Studder + Lobber | **Thunder Trick** | 150 |

The Almanac **TRIPLES (24)** tab lists each recipe, cost, HP, and job.

- **Bastion** — blocks and fires studs. Comic cue: **MERGE! / BASTION!**
- **Missiler** — fires missiles. Shells (Armored Beetle, Chomp Crab, Shell Moth) take a big **CRACK!** Soft critters still get hit, with a smaller puff. Comic cue: **MISSILE! / LOCK ON!** Level 6's open hint teaches it, because that is when shells are the whole wave.
- **Sticky Barricade** — blocks, and critters in the next squares (and the lanes beside it) get glue-slow. Beetles that ignore glue still ignore it. Comic cue: **STICKY! / SPLAT!**
- **Twin Shot** — fires two studs per volley. Comic cue: **TWIN! / DOUBLE!**
- **Spike Wall** — a double wall with nails facing the rift. Ground critters stop and chew it (rollers that hop a plain Wall do not hop this). Flying Shell Moths snag on it instead of sailing past, and anything chewing it takes a light poke (4 damage per second). That poke is not how you crack a shell — Missiler still is. Put spikes out toward the rift, in front of your shooters, or the moths stop behind the guns. Comic cue: **SPIKES! / SNAG!** A stuck moth also wears a **SNAG!** tag, and the first poke says **STAB!**
- **Hail Lobber** — lobs icy studs. Hits flyers, chills ground bugs, and cools Lava Leeches (**STEAM!**). Comic cue: **HAIL! / LOB!**
- **Frost Fist** — punches 1 tile ahead, chills, and deals heavy damage to Lava Leeches and shell bugs. Comic cue: **FROST! / FIST!**
- **Crash Lobber** — lobs slamming studs. Hits flyers and cracks shells. Comic cue: **CRASH! / SLAM!**
- **Glacier Wall** — high-HP icy wall. Chills chewers and deals frost damage, extra heavy vs Lava Leeches. Comic cue: **GLACIER! / CHILL!**
- **Sky Bastion** — wall that blocks and lobs studs at flyers and ground bugs. Comic cue: **SKY! / BASTION!**
- **Fort Fist** — high-HP wall that punches bugs in front and cracks shells. Comic cue: **FORT! / FIST!**
- **Frost Repeater** — faster icy studs. Chills ground bugs and cools Lava Leeches. Comic cue: **FROST! / REPEAT!**
- **Sky Repeater** — fires flat studs and lobbed studs, so it covers ground and air. Comic cue: **SKY! / REPEAT!**
- **Brawler Turret** — shoots down the lane and punches any ground bug within 1 tile. Comic cue: **BRAWL! / TURRET!**
- **Permafrost Trap** — icy glue patch. Extra-strong slow plus frost damage, extra heavy vs Lava Leeches. Comic cue: **PERMA! / FROST!**
- **Goo Lobber** — lobs glue studs. Hits flyers and applies glue-slow on hit. Comic cue: **GOO! / LOB!**
- **Sticky Slammer** — punches, cracks shells, and gums punched bugs. Comic cue: **STICKY! / SLAM!**
- **Blizzard Shot** — two ice studs per volley. Comic cue: **BLIZZARD! / DOUBLE!**
- **Twin Lobber** — two arcing studs per volley. Comic cue: **TWIN! / LOB!**
- **Mega Smacker** — tougher double-fisted puncher with faster, heavier punches. Comic cue: **MEGA! / SMACK!**
- **Spike Brick** — floor plate. Ground bugs walk over it and take spike damage (**OUCH!** / **POKE!**). Flyers pass over it. It does not block or slow. Comic cue on the toolbar: Spike Brick, 40 bricks.
- **Thorn Fort** — blocks ground bugs and flyers, and pokes whoever chews it. Comic cue: **THORN! / FORT!**
- **Quill Shooter** — fires sharp spiky studs. Flat shots still miss high flyers. Comic cue: **QUILL! / SPIKE!**
- **Burr Lobber** — lobs spiky burrs at flyers and ground bugs. Comic cue: **BURR! / LOB!**
- **Spiked Fist** — close-range spiky punch. Extra crack on shells. Comic cue: **SPIKE! / FIST!**
- **Icicle Spike** — icy shards chill ground bugs and cool Lava Leeches. Flat shards miss high flyers. Comic cue: **ICICLE! / SPIKE!**
- **Razor Goo** — glue that also shreds walkers. Comic cue: **RAZOR! / GOO!**
- **Mega Spikes** — dense double spike bed with heavy floor damage. Comic cue: **MEGA! / SPIKES!**
- **Brick-Gatherer** — catches **+10** bricks every **10s** during a wave. Low HP, so guard it. Comic cue on the toolbar: Gatherer, 30 bricks.
- **Brick Blaster** — floor bomb. Ground bugs step on it, it goes **KABOOM!**, cracks shells, and disappears. Flyers pass over it.
- **Spring Hitter** — spring-punches flyers about 1.6 tiles ahead (**BOING!**). Heavy hits on flying shells. Does not punch ground bugs.
- The 27 Gatherer, Blaster, and Spring merges keep those jobs and add the partner tower's job. Turbo Gatherer pulls **+20** every **8s**. Jackpot Mine drops **+45** bricks when it explodes.
- **Tingling Studder** fires electric studs (**ZAP!**). Lake Lice take heavy bonus damage because electricity conducts through water.
- **Corroding Stud** fires acid studs (**MELT!**). Metal Ants and heavy shells take bonus melt damage.
- The 23 Tingling and Corroding merges keep those jobs and add the partner tower's job. Acid Zapper fires both electric and corrosive studs. Volt Cannon and Acid Blaster are the double-ups.

Building a Bastion from scratch is still 40 + 50 = **90**. A Missiler from scratch is 30 + 50 = **80**. A Spike Wall from scratch is 40 + 40 = **80**. You are never charged an extra fee on top of the piece you drop.

### Level 1 — Sunny Lawn

The original lawn, same three critters, five waves. Critters do not have the Level 2 powers. The toolbar also has Lobber, Smacker, and Ice Shock so you can try them early.

| Tower | Cost | What it does |
| --- | --- | --- |
| Brick Wall | 40 | Tough block. Critters stop and chew on it. |
| Stud Shooter | 50 | Fires studs at critters in its lane. Flat studs miss Flying Ants. |
| Stud Lobber | 50 | Lobs studs in a high arc. Hits flyers and ground bugs. |
| Stud Smacker | 50 | Punches ground bugs up close. Heavy hits on shells. |
| Ice Shock | 50 | Fires icy studs. Chills ground bugs. Cools Lava Leeches. Flat ice misses Flying Ants. |
| Spike Brick | 40 | Floor spikes. Ground bugs walk over it and get poked. Flyers pass over it. |
| Glue Trap | 30 | Critters walking over it slow way down. |
| Brick-Gatherer | 30 | Catches +10 bricks every 10 seconds during a wave. |
| Brick Blaster | 40 | Floor bomb. Explodes on walkers and cracks shells. |
| Spring Hitter | 50 | Spring-punches flyers. Cracks flying shells. |
| Tingling Studder | 50 | Electric studs. Heavy zaps on Lake Lice. |
| Corroding Stud | 50 | Acid studs. Melts Metal Ants and shells. |
| Brick Trick | 50 | Pretends to be a bug, then surprise-hits. |
| Boomerang Brick | 50 | Throws a boomerang that hits the lane out and back. |
| Magnet Brick | 40 | Yanks lane bugs backward and holds them. |
| Laser Brick | 60 | Fires a beam that hits every bug in its row. |
| Repair Brick | 40 | Slowly fixes the Legos next to it. |

| Critter | Reward | Notes |
| --- | --- | --- |
| Soft Blob | 5 | Bouncy and slow |
| Armored Beetle | 15 | Hard shell takes 40% less stud damage |
| Fast Roller | 8 | Low health, very fast |

Starting stash: **150** bricks.

### Level 2 — Critter Powers

Same lawn and the same toolbar. The critters learned tricks, and the waves are longer and meaner (still five waves).

- **Armored Beetle** walks through glue. No slow. A little **NOPE!** pops up over the trap.
- **Fast Roller** hops over walls instead of stopping to chew them. Shoot it; a wall will not hold it.
- **Soft Blob** gets back up once (**AGAIN!**), then scurries faster. The **EXTRA!** badge means it still has that extra life.

They are also tougher than in Level 1, so they actually live long enough to use those tricks. Spread shooters across the lanes. A single lane stacked with towers lets the fast rollers through.

Starting stash: **150** bricks.

Levels 1 and 2 use the Bastion merge if you find it. From Level 2 the other merges work the same way, with no new toolbar buttons. Level 1's waves, stash, and toolbar are unchanged, and three opening Shooters still cover wave 1 better than one Bastion.

### Level 3 — Quarry Dusk

A new map: clay tiles, a slate fort, and an orange kiln-rift instead of the green lawn. Six waves, harder than Level 2. Starting stash: **270** bricks.

The toolbar stays **Wall, Shooter, Lobber, Smacker, Ice Shock, Spike Brick, and Trap**. There is no Bastion button. A one-line hint on the open tells you the merge rule.

**Merge cost rule:** you pay the cost of the piece you are placing, and nothing extra.

- Drop a Shooter (50) onto a Wall → pay **50**. The square becomes a Bastion.
- Drop a Wall (40) onto a Shooter → pay **40**. The square becomes a Bastion.
- Building one from scratch is 40 + 50 = **90** bricks. You are not charged an old standalone Bastion price on top.
- The new Bastion has **340** HP, blocks the lane, and fires studs. Rollers that hop plain walls stop and chew a Bastion. Pogos still spring over it.
- A merged square cannot be merged again. Level 3's open hint is the Bastion. Missiler, Sticky Barricade, Twin Shot, and Spike Wall are already available if you find them.

270 bricks is three from-scratch Bastions, matching the old opener of three Bastions.

| Tower | Cost | What it does |
| --- | --- | --- |
| Brick Wall | 40 | Cheap extra block. Pogos hop it. Crabs will chew it. Merge onto a Shooter. |
| Stud Shooter | 50 | Fires studs down its lane. Merge onto a Wall. |
| Glue Trap | 30 | Slows critters, including Pogo Punks. Beetles still ignore it. |
| Bastion | 90 total | Not a button. Wall + Shooter on one square. Blocks and shoots. |
| Missiler | 80 total | Not a button. Trap + Shooter. Missiles crack shells. |
| Sticky Barricade | 70 total | Not a button. Wall + Trap. Blocks and slows neighbors. |
| Twin Shot | 100 total | Not a button. Shooter + Shooter. Two studs. |
| Spike Wall | 80 total | Not a button. Wall + Wall. Stops flyers and pokes whoever chews it. |
| Stud Lobber | 50 | Toolbar button. Lobs studs. Hits Flying Ants. |
| Stud Smacker | 50 | Toolbar button. Punches close ground bugs. Cracks shells. |

Two new critters, plus the Level 2 powers on the original three:

| Critter | Reward | Notes |
| --- | --- | --- |
| Pogo Punk | 9 | Springs over any tower (**BOING!**). Glue is how you buy time to shoot it. |
| Chomp Crab | 18 | **SHELL** shrugs off studs while it walks. Once it starts chomping, the shell opens and it eats towers fast. |

**Bricks** come from the starting stash, from defeating critters, from a small trickle while a wave is running, and from a bonus for clearing each wave.

### Level 4 — Fog Lanes

Misty lawn. The **side lanes** wear a thick fog from the middle of the lawn to the rift, so critters there (especially **Fog Wisps**) are hard to see. Traps in those lanes still slow what you cannot see. Beetles still walk through glue. One new critter: the Fog Wisp. Starting stash: **180** bricks. Five waves.

### Level 5 — Night Map

A dark lawn. The **far half** is night, and critters are silhouettes until they cross the light line. **Night Skitters** are fast and faint in the dark, then pop out close to your towers. Shoot early. Starting stash: **160** bricks. Five waves.

### Level 6 — Sky Moths

Only **Shell Moths**. They fly over plain Walls, Bastions, Sticky Barricades, and glue. A **Spike Wall** (Wall on a Wall, toward the rift) snags them mid-lane. Studs still only tickle the shell. A Missiler (Shooter on a Trap) cracks it — the open hint names both tools, a **SHELL** tag plus **CRACK!** shows the missile weakness, and a stuck moth wears **SNAG!**. Moths on this level have **100** HP (was 120), move at **0.70** (was 0.82), and take **38%** of stud damage (was 32%). Two missiles (54 each) finish one. A pile of moths still chews a Spike Wall down before the poke (4 per second) kills them, so the wall is the stop and the Missiler is the crack. Starting stash: **200** bricks, plus any carry from Level 5. Five waves.

### Level 7 — Ant Airspace

Flying Ants mixed with shell bugs and soft bugs. Five waves. Starting stash: **250** bricks, plus any carry from Level 6.

- **Flying Ant** flies high. Glue does nothing. Flat studs from a Shooter, Bastion, or Twin Shot pass underneath. A **Stud Lobber** arcs a stud up and hits it. A **Spike Wall** still snags it.
- **Stud Smacker** punches ground bugs in front of it and deals heavy damage to Armored Beetles and Chomp Crabs.
- The open hint: Stud Lobber hits Flying Ants. Stud Smacker smacks shell bugs.

### Level 8 — Lava Pit

Lava Leeches mixed with Flying Ants and shell bugs. Five waves. Starting stash: **280** bricks, plus any carry from Level 7. Warm volcanic lawn.

- **Lava Leech** wears a molten coat. Regular studs only tickle it. Ice Shock and ice merges cool and shatter the coat for heavy bonus damage, with a **STEAM!** pop.
- Ice Shock is on the toolbar from Level 1. Flat ice studs miss Flying Ants, same as a Stud Shooter.
- The open hint: Ice Shock cools Lava Leeches. Drop any two towers together to merge them.

### Level 9 — Bug Swarm

Bumble Buzz, Stink Bug, and Zippy Flea mixed with earlier critters. Five waves. Starting stash: **360** bricks, plus any carry from Level 8. Cheerful garden lawn.

- **Bumble Buzz** flies high like a Flying Ant. Flat studs miss it. The first hit makes it zip (**BUZZ!**). Lobbers, Burr Lobber, Hail Lobber, Thorn Fort, and Spike Wall still deal with it.
- **Stink Bug** walks on the ground. When hit, it puffs a green cloud (**PUFF!**) that slows the nearest tower in front of it. Floor traps such as Spike Brick and Razor Goo keep working.
- **Zippy Flea** is tiny and fast. It hops blocking walls (**BOING!**). Spike Brick, Glue Trap, and Razor Goo catch it on the floor.
- The open hint: Spike Brick pokes bugs that walk over it. Merge it with any tower!

### Level 10 — Critter Finale

Iron Hornets, Shell Tanks, Brick Thieves, Spring Hoppers, and Split Mites mixed with earlier critters. Five waves. Starting stash: **520** bricks, plus any carry from Level 9. Gold finale lawn.

- **Iron Hornet** flies with a shell. Spring Hitter cracks it.
- **Shell Tank** is a slow armored crawler. Brick Blaster cracks it (**KABOOM!**).
- **Brick Thief** steals **5** bricks while chewing (**YOINK!**). Guard Gatherers.
- **Spring Hopper** leaps blocking walls (**HOP!**). Floor traps still catch it.
- **Split Mite** pops into two tiny mites (**SPLIT!**). Mini-mites do not split again.
- The open hint: Gatherer catches bricks. Blaster cracks tanks. Spring punches flyers!

### Level 11 — Zap & Melt

Lake Lice and Metal Ants mixed with classic bugs. Five waves. Starting stash: **520** bricks, plus any carry from Level 10. Lawn map.

- **Lake Lice** wear a water coat. Ordinary studs take a while. Tingling Studder zaps them (**ZAP!**).
- **Metal Ant** is a slow steel crawler. Ordinary studs tickle the armor. Corroding Stud melts it (**MELT!**).
- The open hint: Tingling Studder zaps Lake Lice. Corroding Stud melts Metal Ants!

### Level 12 — Trick or Treat

Brick Trick and X-Ray Bug. Five waves. Starting stash: **640** bricks, plus any carry from Level 11. Garden lawn.

- **Brick Trick** pretends to be a bug. Ordinary bugs walk past. When one gets close, it drops the disguise, shouts **TRICKED!**, and lands a surprise hit. A small Lego stud shows it is yours. X-Ray Bugs see through the disguise and chew it.
- **X-Ray Bug** wears a shell. Ordinary studs take a while. Brick Blaster cracks it.
- The open hint: Brick Trick tricks ordinary bugs. Brick Blaster pops X-Ray Bugs!

### Level 13 — Bug Bonanza

Boomerang Brick, Magnet Brick, and five new bugs. Five waves. Starting stash: **560** bricks, plus any carry from Level 12. Garden lawn.

- **Bubble Bug** has a bubble shield that soaks the first few hits. Boomerang Brick pops it.
- **Tunnel Worm** burrows under the first tower it meets. Spike Brick still pokes it.
- **Medic Moth** flies and heals nearby bugs. Spring Hitter punches it.
- **Rocket Roach** gets faster as it takes damage. Magnet Brick holds it.
- **Mirror Beetle** deflects some straight shots. Stud Lobber still hits.
- The open hint: Boomerang pops bubbles. Spikes poke worms. Spring hits moths. Magnet holds roaches. Lobber beats mirrors!

### Level 14 — Bug King

Snow Beetle, Web Spider, Ghost Gnat, Glue Slug, and Ram Rhino, then Bug King. Five waves. Starting stash: **760** bricks, plus any carry from Level 13. Gold finale lawn.

- **Snow Beetle** freezes the Lego in front of it. Brick Blaster pops the ice.
- **Web Spider** wraps a Lego so it attacks more slowly. Stud Smacker punches through.
- **Ghost Gnat** fades in and out. Ordinary shots miss while faded. Tingling Studder still hits.
- **Glue Slug** heals on Sticky Traps. Corroding Stud melts it.
- **Ram Rhino** charges and smashes the first Lego once. Brick Trick wastes the charge.
- **Bug King** calls in a capped number of small bugs and wears an armored crown. Smacker cracks the crown, then Shooters finish him.
- The open hint: Blaster pops snow. Smacker hits spiders and the crown. Tingling hits gnats. Acid melts slugs. Brick Trick fools rhinos!

### Level 15 — Smoke & Sparks

Laser Brick, Repair Brick, and seven new bugs. Five waves. Starting stash: **820** bricks, plus any carry from Level 14. Garden lawn.

- **Termite** chews Legos super fast. Repair Brick keeps the chewed towers standing.
- **Smoke Bug** puffs smoke that blocks ordinary shots in its row. Laser Brick's beam cuts through.
- **Balloon Bug** floats over every Lego. Magnet Brick pulls it down to the ground.
- **Bomb Beetle** explodes next to a Lego and hurts the Legos around it. Stud Lobber pops it from far away.
- **Dizzy Dragonfly** zigzags between rows. Glue Trap stops it.
- **Shell Snail** hides in its shell when hit. Stud Smacker cracks it open.
- **Glow Worm** makes nearby bugs faster. Ice Shock cools it down.
- The open hint: Repair stops Termites. Laser cuts smoke. Magnet drops balloons. Lobber pops bombs. Glue stops dragonflies. Smacker cracks snails. Ice cools glow worms!

### Unlocks

Clearing a level saves a best (same as before) and also:

- unlocks the next level
- reveals one critter on the title gallery

| Clear | Unlocks | Reveals |
| --- | --- | --- |
| Level 1 | Level 2 | Pogo Punk |
| Level 2 | Level 3 | Chomp Crab |
| Level 3 | Level 4 | Fog Wisp |
| Level 4 | Level 5 | Night Skitter |
| Level 5 | Level 6 | Shell Moth |
| Level 6 | Level 7 | Flying Ant |
| Level 7 | Level 8 | Lava Leech |
| Level 8 | Level 9 | Bumble Buzz |
| Level 9 | Level 10 | Stink Bug, Zippy Flea, and Iron Hornet |
| Level 10 | Level 11 | Shell Tank, Brick Thief, Spring Hopper, Split Mite, and Lake Lice |
| Level 11 | Level 12 | Metal Ant and X-Ray Bug |
| Level 12 | Level 13 | Bubble Bug |
| Level 13 | Level 14 | Tunnel Worm, Medic Moth, Rocket Roach, Mirror Beetle, and Snow Beetle |
| Level 14 | Level 15 | Web Spider, Ghost Gnat, Glue Slug, Ram Rhino, Bug King, and Termite |
| Level 15 | — | Smoke Bug, Balloon Bug, Bomb Beetle, Dizzy Dragonfly, Shell Snail, and Glow Worm |

An older save that already has a Level 3 best starts with Level 4 unlocked and Pogo, Crab, and Fog Wisp revealed. Fresh devices start on Level 1, with Blob, Beetle, and Roller in the gallery. Locked critters show as a question mark. **Endless is never locked.**

### Endless roster

Endless always uses the **full critter roster** (every type, including ones the gallery has not revealed yet), on the quarry map, with Level 3 powers. It is not gated on campaign progress. Later waves mix in wisps, skitters, shell moths, flying ants, lava leeches, bumble bees, stink bugs, and fleas; the first waves stay close to the old quarry opener so a Bastion plan can still get going. From Wave 6, Sap Beetles join, some tiles scorch for that wave, and bugs pick up extra health and speed. Every 5th wave is a boss wave: King Crab, Sky Hornet, Magma Queen, or Bug King. After waves 3, 6, 9, and so on, pick 1 of 3 perks. Endless also has a Sell button (50% refund, 75% with Master Recycler). Campaign wave tables for levels 1–11 stay the same. Endless adds Iron Hornet and Brick Thief from Wave 10, then Shell Tank, Spring Hopper, and Split Mite from Wave 11. Lake Lice and Metal Ant join after Wave 8. X-Ray Bug joins after Wave 9. Bubble Bug, Tunnel Worm, Medic Moth, Rocket Roach, and Mirror Beetle join after Wave 10. Snow Beetle, Web Spider, Ghost Gnat, Glue Slug, and Ram Rhino join after Wave 11. Termite, Smoke Bug, Balloon Bug, Bomb Beetle, Dizzy Dragonfly, Shell Snail, and Glow Worm join after Wave 12.

### Stars and personal bests

Wins get a score and 1–3 stars. Nothing is uploaded: the best score and stars for each level, plus the best Endless wave and score, are stored in `localStorage` on this device. Title cards show **Best: …**. The win screen says **New Best!** when you beat your score.

Campaign score (a win only):

```
brickPoints = min(bricks left, 250)
thrift      = max(0, 700 - 28×towers built - 22×bastions merged)
style       = lives left × 500 + brickPoints + thrift
score       = style + waves cleared × 200
```

`towers built` counts pieces placed on empty squares. `bastions built` counts **every** merge, not a second tower. The formula is unchanged: each merge pays the same thrift penalty the Bastion used to. Stars use `style`, so a longer level does not get a free star:

- **3 stars** when style is at least 1880
- **2 stars** when style is at least 950
- **1 star** for any other win

Three lives and a brick stockpile with the whole lawn paved is style 1750, which is 2 stars. 3 stars means you also kept the build small. A one-life clear that paved every square stays at 1 star.

### Endless

**Endless** is one button on the title screen, and again after you beat Level 15. It is the quarry map with the full critter roster and Level 3 powers, and the waves do not stop. Starting stash: **280** bricks (three merged Bastions). Each wave adds more critters, tightens the gap, and slowly raises health, speed, bite, and brick rewards. From Wave 6 the HUD marks the wave **HOT**, health climbs faster, and speed stays capped so bugs remain hittable. After Wave 8, kill bricks taper so a long run cannot bank infinite bricks. Every 5th wave sends a named boss with a lighter escort and a **+100** brick chest. You pay the same merge rule. When the fort falls, the screen shows the wave you reached and your score:

```
score = waves cleared × 500 + lives × 150 + min(bricks, 200)
      + max(0, 400 - 12×towers built - 8×bastions merged)
```

The best wave and the best score are kept separately on this device.

### Bricks carried between levels

Clearing a campaign level with bricks left helps the **next** level's opener. The bonus is saved on this device in the same `localStorage` record as stars and unlocks.

```
carry = min(60, bricks left)
next level starts with its normal stash + carry
```

- The cap is **60** bricks: one Shooter (50), or a Wall (40) plus change. It cannot fund a from-scratch Bastion (90) or Missiler (80) by itself, so Levels 2–15 keep their own openers.
- Only the best leftover for each next level is kept. A later clear with fewer bricks does not lower it.
- Level 1 has nothing to carry in. Beating Level 15 does not feed Endless.
- Endless always starts at **280** and never reads this bonus.
- Retrying a level, or coming back later, still uses the saved carry. Losing does not wipe it.

## Run locally

Requires Node.js 20 or newer.

```bash
npm install
npm run dev        # http://localhost:4817 (also reachable on your LAN, e.g. from an iPad)
```

Other scripts:

```bash
npm run build      # type-check + production build into dist/
npm run preview    # serve the production build on http://localhost:4818
npm run balance    # headless simulation of all 15 levels with a few bot strategies
```

## Deploy to Vercel

The build is a plain static site (`dist/`), and `vercel.json` already sets the framework, build command, and output directory.

**From the dashboard (Git):**

1. Push this repo to GitHub, GitLab, or Bitbucket.
2. In Vercel, click **Add New… → Project** and import the repo.
3. Keep the detected settings (Framework: Vite, Build: `npm run build`, Output: `dist`) and click **Deploy**.

Every push to the main branch then redeploys automatically, and pull requests get preview URLs.

**From the CLI:**

```bash
npm i -g vercel
vercel            # first run links the project and creates a preview deployment
vercel --prod     # promote to production
```

No environment variables are needed.

## Project layout

```
src/
  main.ts      boot, game loop, pointer/keyboard input, effects
  sim.ts       game rules (pure logic, no DOM): towers, critters, waves, bricks
  config.ts    all tuning numbers: costs, HP, speeds, wave makeup
  score.ts     win/endless scores, star bands, on-device personal bests
  render.ts    scene, HUD, toolbar, title and win/lose/pause screens
  sprites.ts   hand-drawn sprite recipes, cached as bitmaps per size
  ink.ts       wobbly-ink drawing helpers (outlines, hatching, comic text)
  layout.ts    landscape and portrait layouts
scripts/
  balance.ts   headless balance check
```

Fonts: [Luckiest Guy](https://fonts.google.com/specimen/Luckiest+Guy) (Apache 2.0) and [Patrick Hand](https://fonts.google.com/specimen/Patrick+Hand) (OFL), bundled via Fontsource.

# Horses of Hoofprint Bay — Sources

> Companion to `keyword-results/horsesofhoofprintbay-matrix.md`. One section per page; each section has **≥2 independent sources and ≥1 Official**.
> All URLs below were fetched on **2026-12-03** unless a different date is noted. Numbers and proper nouns are recorded as the source states them.

## Global official sources

- **A — Steam store page (app 3727090)** — https://store.steampowered.com/app/3727090/ · API payload: https://store.steampowered.com/api/appdetails?appids=3727090
  - Fetch date: 2026-12-03.
  - Key content: Developer **Thogli Studios**; publishers **The Mane Quest** and **FinPlay (CN/JP)**. Release **4 Nov, 2026**. Price **$26.99 USD** (¥68.00 CNY in the default payload). Platforms Windows + Linux (Mac = false). Genres Casual / Simulation / Sports. **47 achievements**. Single-player, Steam Cloud, Family Sharing. No Steam Workshop listed. Store copy: hand-drawn 2D stable-management covering care, training, competitions, breeding, exploration, staff and stable upgrades; starts with a run-down stable; "files open to modification" (custom palettes via textures/text files); made without generative AI.
- **A — Steam News / announcements (app 3727090)** — https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3727090&count=30&maxlength=0
  - Fetch date: 2026-12-03. These are official first-party announcements and are the strongest source for mechanics and patch changes.
  - Key items used below: 2026-11-13 v1.0.5 money multipliers/fixed horse prices/achievement validation; 2026-11-08 v1.0.2 foaling stat-loss reduction; 2026-11-04 launch; 2026-10-30 Supporter Pack; 2026-10-09 demo rebalance; 2026-08-12 prestige + personality traits + cross-country; 2026-05-27 beach/leopard patterns/stable cap 20+13; 2026-03-20 demo stats.

## beginner-guide

### Source 1: A — Steam store page + Steam News launch post
- URL: https://store.steampowered.com/app/3727090/ · https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3727090
- Fetch date: 2026-12-03
- Key content: Begins with "a plot of land with a run-down shack of a stable"; you groom, treat, train for jumping and cross-country, explore trails, breed foals, expand facilities and hire staff. v1.0.2 (2026-11-08) "sharply reduces foaling stat loss for low-endurance mares" and fixes hang/crash/save issues. Launch 2026-11-04, no Early Access, no roadmap.

### Source 2: C — GrindNStrat full guide
- URL: https://grindnstrat.com/horses-of-hoofprint-bay-guide/
- Fetch date: 2026-12-03
- Key content: Choose from **10 starter mares**, all with identical stats (age **60 rounds**, Strength **30**, Endurance **25**, Confidence **100%**); only coat differs. Stable starts at **4** horses, max **20**. Care loop: needs change every round; hay/water per stable group, grain/treats individually; green/orange condition bands; grooming uses visible dirt patches; confidence rises from favourite-spot scratching, treats, confidence training, successful jumps, praise after planned gait changes. Caprilli is the easiest competition for starters.

### Source 3: C — GamerBlurb tips and tricks
- URL: https://gamerblurb.com/articles/horses-of-hoofprint-bay-tips-and-tricks
- Fetch date: 2026-12-03
- Key content: Build income from "lessons and boarders", not competitions alone; do not expand before care and income are stable; avoid overworking horses; try the Caprilli Test; respond to gait-change windows to build Confidence; priority order = daily care → lessons/boarders → training and early competitions → bottleneck upgrades → exploration → planned breeding.

## money-guide

### Source 1: A — Steam News v1.0.5 (2026-11-13)
- URL: https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3727090
- Fetch date: 2026-12-03
- Key content: "Custom money settings" with separate **earnings and costs multipliers**; **horse prices remain fixed** because horses can be resold; changelog also covers arena-linked lesson income, stable-linked boarding fees, tack resale using the cost multiplier.

### Source 2: C — TposeGaming money guide
- URL: https://tposegaming.com/horses-of-hoofprint-bay-money/
- Fetch date: 2026-12-03
- Key content: Goals pay **50–500** once each. Riding Arena **500** to build. Beginner lessons about **40** (30 base + 10 tip). Part board **50/day**, full board **90/day**, schooling **90/day + ~320 training fee**. Caprilli Test 1 win ~**100**, Test 2 ~**200**, entry 5/10. Stud cover ~**100**. Breeding Station L1 **1,500** upfront, **15/day**; L2 **5,000/40**; L3 **15,000/100**. Horse-flip example: bought **413**, sold for **+139** profit after five days. Starter mare sells ~**700**. Stallion covering a boarded mare = **500** fine. Money achievements check balance at **10,000 / 100,000 / 250,000**.

### Source 3: C — GrindNStrat money section
- URL: https://grindnstrat.com/horses-of-hoofprint-bay-guide/
- Fetch date: 2026-12-03
- Key content: Income sources = quests, riding lessons **30–130**, boarding daily fees, competition prize money, stud services from about **100** per live cover, selling trained young adults for several thousand. Expenses = daily building upkeep, feed, vet, clothing/equipment, horse purchases, upgrades, staff salaries, competition entry, stud fees.

## breeding-guide

### Source 1: A — Steam News (prestige update 2026-08-12; launch; v1.0.2)
- URL: https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3727090
- Fetch date: 2026-12-03
- Key content: Prestige controls **breeder horse quality**; personality traits affect dirt, injury risk and spontaneous gait changes; v1.0.2 reduces foaling stat loss for low-endurance mares; launch copy confirms breeding with inherited traits and an in-game equestrian library.

### Source 2: B — Horses of Hoofprint Bay Guide (breeding page)
- URL: https://horsesofhoofprintbayguide.wiki/breeding/horses-of-hoofprint-bay-breeding
- Fetch date: 2026-12-03
- Key content: Pregnancy **8 in-game days**; mare can be worked for the first half, cannot be ridden in the second half (lunge only, no strength/endurance training); foal stays **4 days** then becomes a yearling; adult at **12 days**; no riding/breeding after **180**, retirement at **192**. Potential passes down, not current training; foal usually slightly above parents' average. Inbreeding coefficient 0 = unrelated, 0.25 = half-siblings/grandparent, 0.5 = parent-child/full-siblings, 1 = clone/identical twins and below-average foal. Good Inheritance raises potential, Bad Inheritance lowers it (testable, not inheritable). Covering always results in pregnancy; fresh semen needs station stage 2, frozen stage 3. Upgraded lab previews possible foals.

### Source 3: C — DQ7Reimagined breeding page
- URL: https://dq7reimagined.com/horses-of-hoofprint-bay/breeding/
- Fetch date: 2026-12-03
- Key content: Select a stallion by the mare's weaker potential (example Duke 47–53 STR / 19–25 END vs Quick 41–47 STR / 40–46 END). Good Mom adds current Strength/Endurance/Confidence but not potential. Good/Bad Inheritance and Good Mom are not automatically inherited. Inbreeding table matches the 0/0.25/0.5/1 scale. Coat may be inherited exactly while Endurance potential is still poor.

### Source 4: C — GrindNStrat breeding section
- URL: https://grindnstrat.com/horses-of-hoofprint-bay-guide/
- Fetch date: 2026-12-03
- Key content: Breeding can use own mares/stallions or customer mares via stud service. Selection factors: STR/END potential, inheritable traits, competition record, pedigree/bloodlines, maternal traits. Upgraded station enables frozen-semen sales.

## traits-and-quirks-guide

### Source 1: A — Steam News personality-trait update (2026-08-12)
- URL: https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3727090
- Fetch date: 2026-12-03
- Key content: Adds **personality traits affecting dirt, injury risk and spontaneous gait changes**, plus a desensitization course and cross-country route choices. Prestige changes from failed/dirty/inappropriately dressed competitions and serious illness.

### Source 2: C — GrindNStrat trait table
- URL: https://grindnstrat.com/horses-of-hoofprint-bay-guide/
- Fetch date: 2026-12-03
- Key content: Each horse can have one or more traits; some inherited, others discovered through interaction or vet exams. Table: **Hard Keeper** (more grain), **Easy Keeper** (less grain), **Snacky** (treats give more confidence), **Cuddly** (scratching gives more confidence), **Neat Freak** (dirty less often), **Mud Lover** (dirty more often), **Sure Footed** (lower injury chance), **Injury Prone** (higher injury chance), **Good Mom** (foal better current confidence/STR/END), **Good Inheritance** (better potential), **Bad Inheritance** (worse potential), **Rebellious** (random gait changes even at full confidence), **Energetic** (speeds up, needs more exercise), **Chill** (slows down, needs less exercise). Opposing traits cannot both appear in one foal.

### Source 3: C — DQ7Reimagined traits section
- URL: https://dq7reimagined.com/horses-of-hoofprint-bay/breeding/
- Fetch date: 2026-12-03
- Key content: Good/Bad Inheritance affect the genetic ceiling; Good Mom affects starting attributes; Injury Prone and Rebellious affect development and rideability. Check the "Traits and Quirks" panel; an unknown trait is not proof it is absent. Good Mom/Good Inheritance/Bad Inheritance are not automatically inherited.

## coats-colors-guide

### Source 1: A — Steam News May 27 + Oct 9 dev updates; Steam store
- URL: https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3727090 · https://store.steampowered.com/app/3727090/
- Fetch date: 2026-12-03
- Key content: May 27 adds **three-layer leopard spotting** supporting snowcap, blanket, full-body and snowflake patterns for Appaloosa/Knabstrupper-style coats. Oct 9 demo adds **Appaloosa patterns and face markings**. Store copy: textures and text files can be edited to create custom palettes for horses and characters.

### Source 2: B — Horses of Hoofprint Bay Guide (coats page)
- URL: https://horsesofhoofprintbayguide.wiki/breeding/horses-of-hoofprint-bay-coats
- Fetch date: 2026-12-03
- Key content: A foal gets **body colour and mane colour independently**, each from either parent, with slight tonal variation; white patterns are part of the mix. The game "doesn't use realistic color genetics"; genotype testing is not planned, personality traits can be tested. Tobiano first referenced in Feb 2026 patch notes. Leopard patterns use three layers (snowcap/blanket/full-body/snowflake). Community reports say names **Baghira, Samurai, Daydream, Pandora** change a horse's coat (unconfirmed rule).

### Source 3: C — HorseGameNews pattern article + GrindNStrat presets note
- URL: https://horsegamenews.com/horses-of-hoofprint-bay-coats-face-markings · https://grindnstrat.com/horses-of-hoofprint-bay-guide/
- Fetch date: 2026-12-03
- Key content: Face markings (blazes, stars, snips) and Appaloosa/Knabstrupper patterns are combinable and slider-tunable; roan and tobiano coats exist. GrindNStrat reports colour presets **Default, MPH, Rainbow** per horse (coat + mane/tail/legs), with custom presets saved save-wide. Note: the community wiki did not confirm the preset names, so treat preset naming as community-reported.

## prestige-stable-upgrades-guide

### Source 1: A — Steam News prestige update (2026-08-12) + May 27 stable cap
- URL: https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3727090
- Fetch date: 2026-12-03
- Key content: **Prestige becomes a progression score**: upgrades, wins, boarders and quality horses raise it; failed/dirty/inappropriately dressed competitions and serious illness lower it. It controls **breeder horse quality, shop tack variety and trail unlocks**. A maxed stable holds **20 horses plus 13 yearlings**; overflow boarding is available at the town breeder.

### Source 2: C — GrindNStrat buildings and prestige
- URL: https://grindnstrat.com/horses-of-hoofprint-bay-guide/
- Fetch date: 2026-12-03
- Key content: Stable starts 4, max 20; yearling paddock max 13. Buildings: Stable, Pasture, Main House, Breeding Station, Parking Lot, Riding Arena, Yearling Paddock. Prestige thresholds: **10%** Advanced Forest Trails, **25%** first tack shop upgrade (ear bonnets), **30%** Beach Trails, **40%** Mountain Trails, **50%** custom-coloured tack, **66%** new store clothing. Prestige also improves breeder quality and boarder/stud requests.

### Source 3: C — TposeGaming building costs
- URL: https://tposegaming.com/horses-of-hoofprint-bay-money/
- Fetch date: 2026-12-03
- Key content: Riding Arena L1 **500/5**, L2 **5,000/20**, L3 **10,000/100**; Parking Lot L1 **200/5**, L2 **500/10**, L3 **1,500/20**; Stable L2 **2,500/30**, L3 **10,000/80**, L4 **50,000/200**; Yearling Paddock L1 **1,500/20**, L2 **10,000/100**; Breeding Station L1 **1,500/15**, L2 **5,000/40**, L3 **15,000/100**. Starting stable upkeep **10/day**.

## achievements-guide

### Source 1: A — Steam store (47 achievements) + Steam News v1.0.5
- URL: https://store.steampowered.com/app/3727090/ · https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3727090
- Fetch date: 2026-12-03
- Key content: Store API reports **47** achievements. v1.0.5 (2026-11-13) removes achievement **save validation**, including for previously flagged saves; skipped achievements must be earned again.

### Source 2: B — Horses of Hoofprint Bay Guide (achievements page)
- URL: https://horsesofhoofprintbayguide.wiki/guide/horses-of-hoofprint-bay-achievements
- Fetch date: 2026-12-03 (unlock rates snapshot dated 2026-11-07)
- Key content: 47 achievements, nine hidden. Full list by category with requirements and global unlock rates, including 1,000 trainings, 100/1,000 competition wins, 365 days, 20/100 foals, one mare 8 births, one stallion 50 mares, 10/100/250k money, all traits, all buildings max.

### Source 3: C — GamerBlurb achievements guide
- URL: https://gamerblurb.com/guides/horses-of-hoofprint-bay-achievements-guide
- Fetch date: 2026-12-03
- Key content: 47 grouped; biggest grinds = 1,000 training sessions, 1,000 wins, 100 foals; explore forest/beach/mountains first; protect the starter bloodline for Direct Descendant; rotate routes; do Full House before Empty Nest; money milestones are current-balance, not cumulative.

## locations-guide

### Source 1: A — Steam News (May 27 beach, May/Oct trails, Aug 12 cross-country)
- URL: https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3727090
- Fetch date: 2026-12-03
- Key content: Beach trails, new trail environments and Cross Country with route choices are official additions; Oct demo adds new trail environments; prestige controls trail unlocks.

### Source 2: C — GrindNStrat trail table
- URL: https://grindnstrat.com/horses-of-hoofprint-bay-guide/
- Fetch date: 2026-12-03
- Key content: Home Forest from start (Forest Walk, Mushroom Trail, Mossy Trail); Advanced Forest at **10% prestige** (Lush Leaves, Waterfall Ride); Cross Country Forest after winning **Novice Cross Country**, upgrade **2,500**, contains a specialised training course; Beach at **30% prestige** (Beachside Stroll, Public Beach, Through the Dunes); Mountains at **40% prestige** (Mountain Hike, Mountain Peak Trail, By the Ravine). No open world; each ride is a separate side-scrolling scene.

### Source 3: C — GamerBlurb exploration tips
- URL: https://gamerblurb.com/articles/horses-of-hoofprint-bay-tips-and-tricks
- Fetch date: 2026-12-03
- Key content: Visit forest, beach and mountains; each has a first-visit achievement. Watch for lost objects while exploring. "Now I've Seen Everything" requires completing every training course and trail.

## Unconfirmed / excluded

- **USD price** is $26.99 on the Steam US payload; CNY payload shows ¥68.00. The pre-launch announcement described the game as roughly €25–30, which is a planning figure, not the live price.
- **Coat-name changes** (Baghira / Samurai / Daydream / Pandora) are community-reported and the exact rule is unconfirmed.
- **Preset names** Default / MPH / Rainbow come from one community guide; not confirmed on the store page.
- **No mods page** built: Steam lists no Workshop and the only official statement is that files are open to modification.

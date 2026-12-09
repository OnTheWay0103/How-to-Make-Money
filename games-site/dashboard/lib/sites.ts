// ---------------------------------------------------------------------------
// Site registry — add one entry per site. That's it.
// ---------------------------------------------------------------------------
// GA4 numeric Property ID: find in GA Admin → Property Settings → Property ID
// GA4 Measurement ID:      G-XXXXXXXXXX format, used only for reference
// ---------------------------------------------------------------------------

export interface SiteConfig {
  name: string;
  propertyId: string; // numeric, e.g. "543617553"
  gaId: string; // G-XXXXXXXXXX format, for reference
  createdAt?: string; // YYYY-MM-DD — 该站在 git 里的首次提交日（建站日）
}

export const SITES: SiteConfig[] = [
  {
    name: 'WitchSpire Wiki',
    propertyId: '543617553',
    gaId: 'G-VJWN6CZ5PM',
    createdAt: '2026-06-30',
  },
  {
    name: 'Mistfall Hunter Wiki',
    propertyId: '544188205',
    gaId: 'G-PHHQH61FLC',
    createdAt: '2026-07-04',
  },
  {
    name: 'Aincrad Wiki',
    propertyId: '544523266',
    gaId: 'G-109H13Q3KN',
    createdAt: '2026-07-07',
  },
  {
    name: 'The Mound Wiki',
    propertyId: '545127645',
    gaId: 'G-KDMF9VH9EZ',
    createdAt: '2026-07-11',
  },
  {
    name: 'SpiritVale Wiki',
    propertyId: '545140651',
    gaId: 'G-LMNG7L3GHJ',
    createdAt: '2026-07-12',
  },
  {
    name: 'Skills & Raids Wiki',
    propertyId: '546086695',
    gaId: 'G-393K5RDZ0B',
    createdAt: '2026-07-14',
  },
  {
    name: 'MineGeon Wiki',
    propertyId: '546785674',
    gaId: 'G-GWZ0DR4S01',
    createdAt: '2026-07-20',
  },
  {
    name: 'Sephiria Wiki',
    propertyId: '546785781',
    gaId: 'G-JP8PP1V90D',
    createdAt: '2026-07-20',
  },
  {
    name: 'Delverium Wiki',
    propertyId: '549182076',
    gaId: 'G-79NJB5KFHX',
    createdAt: '2026-08-02',
  },
  {
    name: 'DinoBlade Wiki',
    propertyId: '546785675',
    gaId: 'G-E6FDYLD3S2',
    createdAt: '2026-07-20',
  },
  {
    name: 'Echoes of Mystralia Wiki',
    propertyId: '546789393',
    gaId: 'G-16X86K2J44',
    createdAt: '2026-07-22',
  },
  {
    name: 'Tears of Metal Wiki',
    propertyId: '547226554',
    gaId: 'G-YDQ050PFB4',
    createdAt: '2026-07-23',
  },
  {
    name: 'Grain Rot Wiki',
    propertyId: '547259558',
    gaId: 'G-KFV2F7XT4J',
    createdAt: '2026-07-24',
  },
  {
    name: 'DragonSword Wiki',
    propertyId: '547224295',
    gaId: 'G-709FGNFQEM',
    createdAt: '2026-07-24',
  },
  {
    name: 'Dwarf Delve Wiki',
    propertyId: '547227774',
    gaId: 'G-6PG5B1FMPG',
    createdAt: '2026-07-25',
  },
  {
    name: 'Lunarium Wiki',
    propertyId: '547258651',
    gaId: 'G-G4GPXYJW7C',
    createdAt: '2026-07-26',
  },
  {
    name: 'Taival Wiki',
    propertyId: '547745827',
    gaId: 'G-6EBSLPDH5P',
    createdAt: '2026-07-27',
  },
  {
    name: "Vahrin's Call Wiki",
    propertyId: '547730273',
    gaId: 'G-0NTT5WMLGF',
    createdAt: '2026-07-28',
  },
  {
    name: "The Relic: First Guardian Wiki",
    propertyId: '547734314',
    gaId: 'G-JEEKBP66NL',
    createdAt: '2026-07-28',
  },
  {
    name: 'Graphite Wiki',
    propertyId: '547705730',
    gaId: 'G-1K2RZYN021',
    createdAt: '2026-07-29',
  },
  {
    name: 'Shift At Midnight Wiki',
    propertyId: '547695946',
    gaId: 'G-M8577QD2NQ',
    createdAt: '2026-07-29',
  },
  {
    name: 'Bonehold Wiki',
    propertyId: '547702399',
    gaId: 'G-FETT7T07F7',
    createdAt: '2026-07-30',
  },
  {
    name: 'Moonlight Peaks Wiki',
    propertyId: '548063476',
    gaId: 'G-Q2T75BBQN6',
    createdAt: '2026-07-31',
  },
  {
    name: 'Phantom Tower Wiki',
    propertyId: '548062479',
    gaId: 'G-D2LXC98S3C',
    createdAt: '2026-07-30',
  },
  {
    name: 'Ardent Wilds Wiki',
    propertyId: '548067951',
    gaId: 'G-16S551280V',
    createdAt: '2026-07-31',
  },
  {
    name: 'Go-Go Town! Wiki',
    propertyId: '548062566',
    gaId: 'G-BLSQ0N9M26',
    createdAt: '2026-08-01',
  },
  {
    name: 'Expeditions: Samurai Wiki',
    propertyId: '548062969',
    gaId: 'G-D09S2186H2',
    createdAt: '2026-08-01',
  },
  {
    name: 'Low-Budget Repairs Wiki',
    propertyId: '549191869',
    gaId: 'G-94GLV86TJZ',
    createdAt: '2026-08-03',
  },
  {
    name: 'Big Walk Wiki',
    propertyId: '549150733',
    gaId: 'G-107M9FTLTE',
    createdAt: '2026-08-04',
  },
  {
    name: 'IRON NEST Wiki',
    propertyId: '549157204',
    gaId: 'G-1HJWW5Z0S8',
    createdAt: '2026-08-06',
  },
  {
    name: 'Nivalis Nights Wiki',
    propertyId: '549196459',
    gaId: 'G-WH2SMVV8EB',
    createdAt: '2026-08-07',
  },
  {
    name: 'ReStory Wiki',
    propertyId: '549220928',
    gaId: 'G-ND1MCMNPCZ',
    createdAt: '2026-08-08',
  },
  {
    name: 'Beast of Reincarnation Wiki',
    propertyId: '549225649',
    gaId: 'G-LNXR9K40HE',
    createdAt: '2026-08-08',
  },
  {
    name: 'Waterpark Simulator Wiki',
    propertyId: '549187577',
    gaId: 'G-JMLQMKR4X4',
    createdAt: '2026-08-08',
  },
  {
    name: 'Crimson Moon Wiki',
    propertyId: '560644715',
    gaId: 'G-2MXQE542D4',
    createdAt: '2026-08-28',
  },
  {
    name: 'Welcome to Elderfield Wiki',
    propertyId: '560568171',
    gaId: 'G-GZTL467FJW',
    createdAt: '2026-08-31',
  },
  {
    name: 'Fallen Tear: The Ascension Wiki',
    propertyId: '560586314',
    gaId: 'G-Z3RZ4S5KPH',
    createdAt: '2026-08-31',
  },
  {
    name: 'BOMBANANA! Wiki',
    propertyId: '560599766',
    gaId: 'G-J5TCLQ5DY6',
    createdAt: '2026-09-02',
  },
  {
    name: 'Anomaly President Wiki',
    propertyId: '560566538',
    gaId: 'G-WHHJ5Y6BR8',
    createdAt: '2026-09-06',
  },
  {
    name: 'Dressmaker Wiki',
    propertyId: '560567228',
    gaId: 'G-PYE3YT7GK7',
    createdAt: '2026-09-12',
  },
  {
    // BUILD-009 — deployed 2026-09-16, Steam launch 2026-10-08.
    // GA4 property created 2026-10-24; site config injected the same day.
    name: 'Silver Pines Wiki',
    propertyId: '560583600',
    gaId: 'G-YGYXR5Q3KX',
    createdAt: '2026-09-16',
  },
  {
    name: 'Doloc Town Wiki',
    propertyId: '560560698',
    gaId: 'G-P43XZEPSCG',
    createdAt: '2026-08-22',
  },
  {
    name: 'Sovereign Tower Wiki',
    propertyId: '560600698',
    gaId: 'G-BDETT6CRYJ',
    createdAt: '2026-08-25',
  },
  {
    name: 'Cozy Game Restoration Wiki',
    propertyId: '560553821',
    gaId: 'G-YHTL4KQ97P',
    createdAt: '2026-10-24',
  },
  {
    name: 'DREADMOOR Wiki',
    propertyId: '560663534',
    gaId: 'G-264X3F7FYX',
    createdAt: '2026-10-24',
  },
  {
    name: 'Neon Abyss 2 Wiki',
    propertyId: '560679639',
    gaId: 'G-0JXZXK4RTC',
    createdAt: '2026-10-26',
  },
  {
    name: 'GONE Fishing Horror Game Wiki',
    propertyId: '560896833',
    gaId: 'G-0W6Q6W9N60',
  },
  {
    name: 'REKA Game Wiki',
    propertyId: '560923329',
    gaId: 'G-Q9SSN3Y6W7',
  },
  {
    name: 'Blind Descent Wiki',
    propertyId: '561115302',
    gaId: 'G-F0H65047R1',
  },
  {
    name: 'Probably Stolen Wiki',
    propertyId: '561119337',
    gaId: 'G-PPHEP0XC8R',
  },
  {
    name: 'Demon Bluff Wiki',
    propertyId: '561621270',
    gaId: 'G-P13TN2YD87',
  },
  {
    name: 'Zombie Assault: Resurgence Wiki',
    propertyId: '561612480',
    gaId: 'G-ZNWSBHDZ9S',
  },
  {
    name: 'Deadly Days: Roadtrip Wiki',
    propertyId: '561697826',
    gaId: 'G-B2ENQMW2F6',
  },
  // ↓ 非 wiki 矩阵站：独立项目 ~/DEV/AI/midterm2026，只做流量监控，不参与站点台账
  {
    name: 'The Midterm Ledger',
    propertyId: '561115573',
    gaId: 'G-KG3ZYPCW1W',
    createdAt: '2026-10-31',
  },
  {
    name: 'Casualties: Unknown Wiki',
    propertyId: '562100836',
    gaId: 'G-MFW4TVHZQY',
  },
  {
    name: 'SULFUR Wiki',
    propertyId: '562113014',
    gaId: 'G-DVGG1N5P6H',
  },
  {
    name: "Lacey's Flash Games Wiki",
    propertyId: '562144586',
    gaId: 'G-TPS5ZGGW8Y',
  },
  {
    name: 'Silica Wiki',
    propertyId: '562362822',
    gaId: 'G-1Q0PM6HH8B',
  },
  {
    name: 'Airframe Ultra Wiki',
    propertyId: '562380002',
    gaId: 'G-G5W2TT8K98',
  },
  {
    name: 'VOID/BREAKER Wiki',
    propertyId: '562954152',
    gaId: 'G-DZW7V9PB1M',
  },
  {
    name: 'Lightyear Frontier Wiki',
    propertyId: '562900491',
    gaId: 'G-3V1S57YXTH',
  },
  {
    name: 'Tape to Tape Wiki',
    propertyId: '563132163',
    gaId: 'G-DN7ERBL2FF',
  },
  {
    name: 'Saloon Simulator Wiki',
    propertyId: '563261688',
    gaId: 'G-9Q3V58SVYV',
  },
  {
    name: 'Godzilla: Destroy All Monsters Melee Remastered Wiki',
    propertyId: '563659298',
    gaId: 'G-BJP0BBNB7E',
  },
  {
    name: 'ZED ZONE Wiki',
    propertyId: '563730190',
    gaId: 'G-9TPQ670WF5',
  },
  {
    name: 'Warhammer Survivors Wiki',
    propertyId: '563696127',
    gaId: 'G-550GGTSX5C',
  },
  {
    name: 'TCG Card Shop Simulator Wiki',
    propertyId: '563797646',
    gaId: 'G-BXDLZR61B2',
  },
  {
    name: 'GROUND BRANCH Wiki',
    propertyId: '563968638',
    gaId: 'G-7X6PPBDF8X',
  },
  {
    name: 'Aviassembly Wiki',
    propertyId: '564199631',
    gaId: 'G-NP8MQR482H',
  },
  {
    name: '9 Kings Wiki',
    propertyId: '564289828',
    gaId: 'G-NM7WP2RDKY',
  },
  {
    name: 'Castlevania: Belmont’s Curse Wiki',
    propertyId: '564191776',
    gaId: 'G-3S49JSN1ZZ',
  },
  {
    name: 'Enshrouded Wiki',
    propertyId: '564276930',
    gaId: 'G-YFCKE4Q4JP',
  },
  {
    name: 'Paralives Wiki',
    propertyId: '564277546',
    gaId: 'G-QRHZ0M5R9Q',
  },
  {
    name: 'Deep Rock Galactic: Rogue Core Wiki',
    propertyId: '564298562',
    gaId: 'G-GXH2B3J0RP',
  },
  {
    name: 'Electoral Carnage Wiki',
    propertyId: '564454469',
    gaId: 'G-S2XPFPG1W5',
  },
  {
    name: 'CPM 2 Wiki',
    propertyId: '564444109',
    gaId: 'G-TTLLQTGDRJ',
  },
  {
    name: 'Killer Bean Wiki',
    propertyId: '564927555',
    gaId: 'G-244HLEHSGZ',
  },
  {
    name: '1666: Amsterdam Wiki',
    propertyId: '564943396',
    gaId: 'G-G9D6YS7VZM',
  },
  {
    name: 'Breathedge 2 Wiki',
    propertyId: '565037739',
    gaId: 'G-3GEDD6ZYH1',
  },
  {
    name: 'Football Life Simulator Wiki',
    propertyId: '565012802',
    gaId: 'G-YT371BGHRJ',
  },
  {
    name: 'Backrooms: Code Yellow Wiki',
    propertyId: '565117804',
    gaId: 'G-3SPELMGGSS',
  },
  {
    name: 'Mycopunk Wiki',
    propertyId: '565042742',
    gaId: 'G-M7BZWLT4JL',
  },
  {
    name: 'Carnival Hunt Wiki',
    propertyId: '565262856',
    gaId: 'G-803RVT2F4W',
  },
  {
    // 非游戏站：hqbtour 是独立的静态站（线上源码在 trending-sites/hqbtour/，
    // 归档的 Vercel 旧版在 trending-sites/hqbtour-vercel/）。
    // 只借看板看 PV，不进游戏站台账、不参与三池/止损那套口径。
    name: 'HQBTour',
    propertyId: '565283932',
    gaId: 'G-S7YPDHCSXH',
    createdAt: '2026-11-20',
  },
  {
    // 非游戏站：深圳硬件指南，静态多页站。
    // Cloudflare 版源码在 trending-sites/shenzhen-hardware-guide/，
    // Vercel 版源码在 trending-sites/shenzhen-hardware-guide-vercel/。
    // GA4 属性是既有的，两版都挂着 G-XSE8QH3PB4。
    name: 'Shenzhen Hardware Guide',
    propertyId: '565335732',
    gaId: 'G-XSE8QH3PB4',
    createdAt: '2026-11-21',
  },
  {
    name: 'Queen',
    propertyId: '565701246',
    gaId: 'G-09Q43LD5XF',
  },
  {
    name: 'Shroom and Gloom Wiki',
    propertyId: '565701247',
    gaId: 'G-48J7Y5NVTH',
  },
  {
    name: 'just volleyball Wiki',
    propertyId: '565791049',
    gaId: 'G-35BBGKWE8V',
  },
  {
    name: 'Spirit Crossing Wiki',
    propertyId: '566118706',
    gaId: 'G-G18M96ZJ4Z',
  },
  {
    name: 'Nekopara Sekai Connect Wiki',
    propertyId: '566164422',
    gaId: 'G-LRG7PMLPWD',
  },
  {
    name: 'Main Sequence Wiki',
    propertyId: '566138949',
    gaId: 'G-E02G0H351X',
  },
  {
    name: 'Pixel Gun 2 Wiki',
    propertyId: '566101634',
    gaId: 'G-0YTTQ03MJ2',
  },
  {
    name: 'Hunting Simulator 3 Wiki',
    propertyId: '566157958',
    gaId: 'G-7XSRGYHKN6',
  },
  {
    name: 'Foundation: Galactic Frontier Wiki',
    propertyId: '566197948',
    gaId: 'G-7SGRM7F6ZG',
  },
  {
    name: 'Chrono CCG Wiki',
    propertyId: '566169857',
    gaId: 'G-HTHL5KBMY6',
  },
  {
    name: 'Underkeep Wiki',
    propertyId: '566352050',
    gaId: 'G-X5PZ576W5S',
  },
  {
    name: 'PIT OF GOBLIN Wiki',
    propertyId: '566468898',
    gaId: 'G-P3P74TKDWV',
  },
  {
    name: 'Legend of Defenders Wiki',
    propertyId: '566684795',
    gaId: 'G-4764ZWQG82',
  },
  {
    name: 'Horses of Hoofprint Bay Wiki',
    propertyId: '566927207',
    gaId: 'G-6JW0V4Y8RC',
  },
  {
    name: 'Arkheron Wiki',
    propertyId: '567087705',
    gaId: 'G-VKMMK66YDV',
  },
  {
    name: 'ARES: The Iron Vanguard Wiki',
    propertyId: '567165395',
    gaId: 'G-68RM60G2JD',
  },
  {
    name: 'MONOMOON Wiki',
    propertyId: '567395110',
    gaId: 'G-R2VWQVZEYH',
  },
  {
    name: 'Rayman Legends Retold Wiki',
    propertyId: '567392805',
    gaId: 'G-17R3HT6TF5',
  },
  {
    name: 'PAYDAY: Aces High Wiki',
    propertyId: '567356198',
    gaId: 'G-SXN9QZT1ZY',
  },
  {
    name: 'Psycho-Sleuth Wiki',
    propertyId: '567398514',
    gaId: 'G-3EWFMPE4F5',
  },
  {
    name: 'Dirt Town Wiki',
    propertyId: '567525453',
    gaId: 'G-9S6HQHK4V9',
  },
  {
    name: 'Sailwind Wiki',
    propertyId: '567584290',
    gaId: 'G-6PYYR6FXX0',
  },
  {
    name: 'Starship Troopers: Extermination Wiki',
    propertyId: '567606901',
    gaId: 'G-BBFE41SJF5',
  },
  {
    name: 'Booster Pack Heroes Wiki',
    propertyId: '567571282',
    gaId: 'G-P7YSY33KVB',
  },
  {
    name: 'LYSSA: Goddess of Rage Wiki',
    propertyId: '567736895',
    gaId: 'G-SK1BN9QF2X',
  },
  {
    name: 'Am I Nima Wiki',
    propertyId: '567904928',
    gaId: 'G-806FY60H2W',
  },
  {
    name: 'Groundwork Simulator Wiki',
    propertyId: '567909267',
    gaId: 'G-815F21N072',
  },
  {
    name: 'Gunfire Reborn Builds 2026',
    propertyId: '568581785',
    gaId: 'G-0Y4SZM1D5K',
  },
];

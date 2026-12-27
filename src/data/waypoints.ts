export type ScaleMode = 'solar' | 'gaia' | 'milkyway' | 'sparc' | 'ton618';

export interface CosmicWaypoint {
  id: string;
  keyNum: string;
  scaleMode: ScaleMode;
  nameEn: string;
  nameBg: string;
  subtitleEn: string;
  subtitleBg: string;
  distanceLabelEn: string;
  distanceLabelBg: string;
  camPos: [number, number, number];
  target: [number, number, number];
  descriptionEn: string;
  descriptionBg: string;
  badge: string;
  materializeStar?: boolean;
  isBinary?: boolean;
  confirmedSystemId?: string;
  planetCount?: number;
  telemetry: {
    bpRp?: number;
    absMg?: number;
    distPc?: number;
    spectral?: string;
    isTon618?: boolean;
  };
}

export const COSMIC_WAYPOINTS: CosmicWaypoint[] = [
  {
    id: 'solar-earth',
    keyNum: '1',
    scaleMode: 'solar',
    nameEn: 'Earth 8K Ultra-HD',
    nameBg: 'Земята · 8K Ultra-HD',
    subtitleEn: 'True 8192×4096 NASA Blue/Black Marble · Sobel Relief & Cloud Shadows',
    subtitleBg: 'Реална 8192×4096 NASA карта · Sobel релеф и сенки на облаци',
    distanceLabelEn: '12,000 km (LEO)',
    distanceLabelBg: '12,000 км (Орбита)',
    camPos: [0.036, 0.0022, -0.024],
    target: [0.0274, 0.0, -0.0332],
    descriptionEn:
      'True 8K Ultra-HD Earth (8192×4096) with NASA Black Marble night cities, deterministic Sobel mountain relief over continents, mirror-flat specular oceans, cloud-cast shadows, and 100% real astronomical data only.',
    descriptionBg:
      'Истинска 8K Ultra-HD Земя (8192×4096) с нощни градове NASA Black Marble, реален Sobel планински релеф, огледални океани, сенки от облаците и 100% реални астрономически данни без измислени обекти.',
    badge: '8K ULTRA-HD',
    telemetry: { bpRp: 0.82, absMg: 4.67, distPc: 0.0000048, spectral: 'G2V' },
  },
  {
    id: 'saturn-rings',
    keyNum: '2',
    scaleMode: 'solar',
    nameEn: 'Saturn 8K Rings',
    nameBg: 'Сатурн · 8K Пръстени',
    subtitleEn: '8192×500 Lossless Cassini Rings & Real Planetary Shadow',
    subtitleBg: '8192×500 Касини пръстени с реална планетарна сянка',
    distanceLabelEn: '9.58 AU',
    distanceLabelBg: '9.58 AU',
    camPos: [-0.095, 0.011, -0.056],
    target: [-0.078, 0.0, -0.068],
    descriptionEn:
      'Close-up orbital view of Saturn and its lossless 8K (8192×500) Cassini-division ring plane with real analytic ray-sphere planetary umbra shadow against 1.85M real ESA Gaia DR4 stars.',
    descriptionBg:
      'Близък орбитален полет около Сатурн и 8K (8192×500) пръстените с реална аналитична сянка на планетата на фона на 1.85 млн. реални ESA Gaia DR4 звезди.',
    badge: '8K RINGS',
    telemetry: { bpRp: 0.82, absMg: 4.67, distPc: 0.000046, spectral: 'Planet' },
  },
  {
    id: 'proxima-centauri',
    keyNum: '3',
    scaleMode: 'gaia',
    nameEn: 'Proxima Centauri',
    nameBg: 'Проксима Кентавър',
    subtitleEn: 'M5.5V Red Dwarf · 2 Confirmed NASA Exoplanets (d, b)',
    subtitleBg: 'Червено джудже M5.5V · 2 потвърдени NASA планети (d, b)',
    distanceLabelEn: '1.30 pc (4.24 ly)',
    distanceLabelBg: '1.30 pc (4.24 св. г.)',
    camPos: [0.916, 0.004, 0.946],
    target: [0.9, -0.04, 0.93],
    descriptionEn:
      'Nearest star to the Sun (4.24 ly) hosting ONLY its 2 NASA-confirmed exoplanets: Proxima Centauri d (0.81 R⊕, 360 K, 2022) and habitable-zone Proxima Centauri b (1.07 R⊕, 234 K, 2016). Zero invented planets.',
    descriptionBg:
      'Най-близката до Слънцето звезда (4.24 св. г.) с ТОЧНО 2-те потвърдени от NASA екзопланети: Проксима d (0.81 R⊕, 360 K) и обитаемата Проксима b (1.07 R⊕, 234 K). Нула измислени обекти.',
    badge: '2 NASA WORLDS',
    materializeStar: true,
    isBinary: false,
    confirmedSystemId: 'proxima-centauri',
    planetCount: 2,
    telemetry: { bpRp: 3.8, absMg: 13.41, distPc: 1.3, spectral: 'M5.5V' },
  },
  {
    id: 'sirius-ab',
    keyNum: '4',
    scaleMode: 'gaia',
    nameEn: 'Sirius A/B Binary',
    nameBg: 'Сириус A/B (Двойна)',
    subtitleEn: 'A1V Primary + DA2 White Dwarf · 0 Confirmed Planets',
    subtitleBg: 'Звезда A1V + Бяло джудже DA2 · 0 потвърдени планети',
    distanceLabelEn: '2.64 pc (8.60 ly)',
    distanceLabelBg: '2.64 pc (8.60 св. г.)',
    camPos: [-1.59, -0.405, 2.07],
    target: [-1.61, -0.41, 2.05],
    descriptionEn:
      'Real binary system Sirius A (A1V, 25.4 L☉) and dense white dwarf Sirius B (DA2) inside ESA Gaia DR4. No confirmed exoplanets exist around Sirius A/B — strictly zero fictional planets rendered.',
    descriptionBg:
      'Реалната двойна система Сириус A (A1V, 25.4 L☉) и бялото джудже Сириус B (DA2) в ESA Gaia DR4. Няма потвърдени планети — строго нула измислени обекти.',
    badge: 'REAL BINARY',
    materializeStar: true,
    isBinary: true,
    planetCount: 0,
    telemetry: { bpRp: 0.01, absMg: 1.43, distPc: 2.64, spectral: 'A1V+DA2' },
  },
  {
    id: 'trappist-1',
    keyNum: '5',
    scaleMode: 'gaia',
    nameEn: 'TRAPPIST-1 (7 Worlds)',
    nameBg: 'TRAPPIST-1 (7 Планети)',
    subtitleEn: 'M8V Dwarf · All 7 NASA-Confirmed Terrestrial Worlds (b–h)',
    subtitleBg: 'M8V джудже · Всички 7 потвърдени от NASA планети (b–h)',
    distanceLabelEn: '12.47 pc (40.66 ly)',
    distanceLabelBg: '12.47 pc (40.66 св. г.)',
    camPos: [4.325, -9.845, -6.322],
    target: [4.31, -9.85, -6.34],
    descriptionEn:
      'Ultracool M8V dwarf with ALL 7 real NASA Exoplanet Archive worlds (TRAPPIST-1 b, c, d, e, f, g, h; 2016–2017) scaled to exact NASA radii, orbital periods, and equilibrium temperatures (400 K → 173 K).',
    descriptionBg:
      'Свръххладно M8V джудже с ВСИЧКИ 7 реални потвърдени от NASA планети (TRAPPIST-1 b, c, d, e, f, g, h), мащабирани по точни NASA радиуси, орбити и температури (400 K → 173 K).',
    badge: '7 NASA WORLDS',
    materializeStar: true,
    isBinary: false,
    confirmedSystemId: 'trappist-1',
    planetCount: 7,
    telemetry: { bpRp: 4.86, absMg: 15.17, distPc: 12.47, spectral: 'M8V' },
  },
  {
    id: '55-cancri',
    keyNum: 'C',
    scaleMode: 'gaia',
    nameEn: '55 Cancri (JWST Lava)',
    nameBg: '55 Рак · Лавова e',
    subtitleEn: 'K0IV-V Star · 5 Confirmed NASA Worlds (e, b, c, f, d)',
    subtitleBg: 'Звезда K0IV-V · 5 потвърдени NASA планети (e, b, c, f, d)',
    distanceLabelEn: '12.59 pc (41.06 ly)',
    distanceLabelBg: '12.59 pc (41.06 св. г.)',
    camPos: [-9.52, 7.71, 2.9],
    target: [-9.54, 7.7, 2.88],
    descriptionEn:
      'Confirmed 5-planet NASA system anchored by ultra-short-period lava super-Earth 55 Cancri e (1.88 R⊕, 0.74 d, 1958 K; JWST 2024 volatile atmosphere detection) plus confirmed giants b, c, f, and d.',
    descriptionBg:
      'Потвърдена 5-планетна система от NASA с лавовата супер-Земя 55 Cancri e (1.88 R⊕, 0.74 d, 1958 K; JWST 2024) и потвърдените газови гиганти b, c, f и d.',
    badge: '5 NASA WORLDS',
    materializeStar: true,
    isBinary: false,
    confirmedSystemId: '55-cancri',
    planetCount: 5,
    telemetry: { bpRp: 1.01, absMg: 5.47, distPc: 12.59, spectral: 'K0IV-V' },
  },
  {
    id: 'lhs-1140',
    keyNum: 'L',
    scaleMode: 'gaia',
    nameEn: 'LHS 1140 b (JWST Ocean)',
    nameBg: 'LHS 1140 b (JWST Океан)',
    subtitleEn: 'M4.5V Dwarf · 2 Confirmed NASA Worlds (c, b)',
    subtitleBg: 'M4.5V джудже · 2 потвърдени NASA планети (c, b)',
    distanceLabelEn: '14.99 pc (48.9 ly)',
    distanceLabelBg: '14.99 pc (48.9 св. г.)',
    camPos: [-1.46, -14.64, -2.79],
    target: [-1.48, -14.65, -2.81],
    descriptionEn:
      'M4.5V red dwarf hosting 2 confirmed NASA exoplanets: warm rocky LHS 1140 c (1.27 R⊕, 422 K) and JWST 2024 ice/ocean super-Earth candidate LHS 1140 b (1.73 R⊕, 24.74 d, 226 K).',
    descriptionBg:
      'Червено джудже M4.5V с 2 потвърдени от NASA планети: скалистата LHS 1140 c (1.27 R⊕, 422 K) и океанско-ледения кандидат на JWST 2024 LHS 1140 b (1.73 R⊕, 226 K).',
    badge: '2 NASA WORLDS',
    materializeStar: true,
    isBinary: false,
    confirmedSystemId: 'lhs-1140',
    planetCount: 2,
    telemetry: { bpRp: 3.18, absMg: 12.69, distPc: 14.99, spectral: 'M4.5V' },
  },
  {
    id: 'pleiades-m45',
    keyNum: '6',
    scaleMode: 'gaia',
    nameEn: 'Pleiades (Alcyone)',
    nameBg: 'Плеяди (Алкиона)',
    subtitleEn: 'Real B7III Blue Giant in M45 · 0 Confirmed Planets',
    subtitleBg: 'Реален син гигант B7III в M45 · 0 потвърдени планети',
    distanceLabelEn: '136 pc (444 ly)',
    distanceLabelBg: '136 pc (444 св. г.)',
    camPos: [-120.47, -54.19, -28.77],
    target: [-120.5, -54.2, -28.8],
    descriptionEn:
      'Real sapphire-blue B7III giant Alcyone surrounded by the verified ESA Gaia DR4 Pleiades (M45) open cluster. Zero invented exoplanets — strictly verified stellar astrometry.',
    descriptionBg:
      'Реалният сапфирено-син гигант Алкиона, заобиколен от верифицирания ESA Gaia DR4 звезден куп Плеяди (M45). Нула измислени планети — само реални астрометрични данни.',
    badge: 'B7III REAL',
    materializeStar: true,
    isBinary: false,
    planetCount: 0,
    telemetry: { bpRp: -0.1, absMg: -2.8, distPc: 136.0, spectral: 'B7III' },
  },
  {
    id: 'gaia-dr4-sphere',
    keyNum: '7',
    scaleMode: 'gaia',
    nameEn: 'Gaia DR4 1.85M Ocean',
    nameBg: 'Gaia DR4 1.85M Сфера',
    subtitleEn: '100% Real 0–300 pc Shell + M52 Wide Binaries',
    subtitleBg: '100% Реална сфера 0–300 pc + M52 двойни звезди',
    distanceLabelEn: '300 pc (978 ly)',
    distanceLabelBg: '300 pc (978 св. г.)',
    camPos: [315.0, 165.0, 340.0],
    target: [0.0, 0.0, 0.0],
    descriptionEn:
      '100% of all 96 ESA Gaia DR4 HEALPix tiles (1,850,384 real stars) with verified M52 v5.1 Wide-Binary gravitational bonds (Zenodo 25443409).',
    descriptionBg:
      '100% от всички 96 ESA Gaia DR4 HEALPix сектора (1,850,384 реални звезди) с верифицирани гравитационни връзки (M52 v5.1, Zenodo 25443409).',
    badge: '1.85M REAL',
    telemetry: { bpRp: 0.95, absMg: 5.1, distPc: 300.0, spectral: 'DR4' },
  },
  {
    id: 'milky-way-galaxy',
    keyNum: '8',
    scaleMode: 'milkyway',
    nameEn: 'Milky Way Galaxy',
    nameBg: 'Млечният път (100K ly)',
    subtitleEn: '4-Arm Spiral Galaxy Model · Real R = 8.178 kpc Orion Beacon',
    subtitleBg: 'Спирална галактика · Реален Орионов маяк R = 8.178 kpc',
    distanceLabelEn: '100,000 ly (31 kpc)',
    distanceLabelBg: '100,000 св. г. (31 kpc)',
    camPos: [16500.0, 12800.0, 19500.0],
    target: [0.0, 0.0, 0.0],
    descriptionEn:
      'Pull back to 100,000 light-years: our entire 1.85-million-star ESA Gaia DR4 sphere sits inside the cyan Orion Spur beacon at 8.178 kpc from Sgr A*.',
    descriptionBg:
      'Изглед от 100,000 светлинни години: цялата ни 1.85-милионна сфера на Gaia DR4 е маркирана в Орионовия ръкав на 8.178 kpc от Sgr A*.',
    badge: '100K LY',
    telemetry: { distPc: 31000, spectral: 'SBbc' },
  },
  {
    id: 'sparc-dark-sector',
    keyNum: '9',
    scaleMode: 'sparc',
    nameEn: 'SPARC 175 Galaxies',
    nameBg: 'SPARC 175 Галактики',
    subtitleEn: 'Real Spitzer 3.6 µm Extragalactic Catalog (3–130 Mpc)',
    subtitleBg: 'Реален Spitzer 3.6 µm извънгалактичен каталог (3–130 Mpc)',
    distanceLabelEn: '3–130 Mpc',
    distanceLabelBg: '3–130 Mpc',
    camPos: [92.0, 58.0, 118.0],
    target: [0.0, 0.0, 0.0],
    descriptionEn:
      '175 real Spitzer-photometry SPARC disk galaxies (Lelli, McGaugh & Schombert 2016; AETERNA M52 v3.0 Zenodo 25386539) at verified distances and rotation velocities.',
    descriptionBg:
      '175 реални SPARC спирални галактики с точни ротационни криви и разстояния (Zenodo 25386539).',
    badge: '175 REAL',
    telemetry: { distPc: 18_000_000, spectral: 'SPARC' },
  },
  {
    id: 'ton-618-quasar',
    keyNum: '0',
    scaleMode: 'ton618',
    nameEn: 'TON 618 Quasar',
    nameBg: 'Квазарът TON 618',
    subtitleEn: 'SDSS Verified Ultramassive Black Hole (40.7–66B M☉)',
    subtitleBg: 'SDSS верифицирана ултрамасивна черна дупка (40.7–66B M☉)',
    distanceLabelEn: 'z = 2.219 (10.4 Gly)',
    distanceLabelBg: 'z = 2.219 (10.4 млрд. св. г.)',
    camPos: [0.0, 0.52, 4.4],
    target: [0.0, 0.0, 0.0],
    descriptionEn:
      'SDSS hyperluminous quasar powered by an ultramassive black hole (40.7–66.0 × 10⁹ M☉). Relativistic Doppler-beamed accretion disk, Einstein lensing ring, polar jets & Rust/WASM 5-Theorem Proof Engine.',
    descriptionBg:
      'SDSS свръхярък квазар (40.7–66.0 × 10⁹ M☉) с Доплеров акреционен диск, Айнщайнов пръстен, полярни джетове и жив Rust/WASM 5-теоремно физичен калкулатор.',
    badge: 'SDSS 66B M☉',
    telemetry: { isTon618: true },
  },
];

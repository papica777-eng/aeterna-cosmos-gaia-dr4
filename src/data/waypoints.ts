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
    nameEn: 'Earth 4K Low Orbit',
    nameBg: 'Земята · 4K Орбита',
    subtitleEn: 'Photorealistic Sunrise Terminator & Rayleigh Limb',
    subtitleBg: 'Фотореалистичен изгрев, градове и Rayleigh атмосфера',
    distanceLabelEn: '12,000 km (LEO)',
    distanceLabelBg: '12,000 км (Орбита)',
    camPos: [0.036, 0.0022, -0.024],
    target: [0.0274, 0.0, -0.0332],
    descriptionEn:
      'Low-orbit sunrise over 4K Earth with live day/night city lights, specular ocean sun-glint, moving clouds, and cobalt Rayleigh atmosphere. Click ANY star in the sky to hyper-zoom right up to its boiling surface!',
    descriptionBg:
      'Ниска орбита над 4K Земята със светещи нощни градове, отблясъци в океаните и Rayleigh атмосфера. Кликни ВЪРХУ КОЯТО И ДА Е звезда, за да доближиш кипящата ѝ повърхност и планети!',
    badge: '4K EARTH',
    telemetry: { bpRp: 0.82, absMg: 4.67, distPc: 0.0000048, spectral: 'G2V' },
  },
  {
    id: 'saturn-rings',
    keyNum: '2',
    scaleMode: 'solar',
    nameEn: 'Saturn & Cassini Rings',
    nameBg: 'Сатурн и Касини',
    subtitleEn: '9.58 AU Gas Giant Ring System',
    subtitleBg: '9.58 AU Пръстенна система на Сатурн',
    distanceLabelEn: '9.58 AU',
    distanceLabelBg: '9.58 AU',
    camPos: [-0.095, 0.011, -0.056],
    target: [-0.078, 0.0, -0.068],
    descriptionEn:
      'Close-up orbital flight around 4K Saturn and its translucent Cassini-division ring plane against 1.85M real Gaia DR4 stars.',
    descriptionBg:
      'Близък орбитален полет около 4K Сатурн и полупрозрачните му пръстени на фона на 1.85 млн. реални звезди.',
    badge: '4K RINGS',
    telemetry: { bpRp: 0.82, absMg: 4.67, distPc: 0.000046, spectral: 'Planet' },
  },
  {
    id: 'proxima-centauri',
    keyNum: '3',
    scaleMode: 'gaia',
    nameEn: 'Proxima Centauri',
    nameBg: 'Проксима Кентавър',
    subtitleEn: 'Volcanic M5.5V Red Dwarf & Exoplanets',
    subtitleBg: 'Червено джудже M5.5V и екзопланети',
    distanceLabelEn: '1.30 pc (4.24 ly)',
    distanceLabelBg: '1.30 pc (4.24 св. г.)',
    camPos: [0.916, 0.004, 0.946],
    target: [0.90, -0.04, 0.93],
    descriptionEn:
      'Hyper-zoomed right into the boiling crimson photosphere of our nearest stellar neighbor (4.24 ly) with orbiting rocky & ocean exoplanets.',
    descriptionBg:
      'Хипер-зуум директно до кипящата червена фотосфера на най-близката ни звезда (4.24 св. г.) с нейните екзопланети.',
    badge: '1.30 PC',
    materializeStar: true,
    isBinary: true,
    planetCount: 3,
    telemetry: { bpRp: 3.80, absMg: 13.41, distPc: 1.30, spectral: 'M5.5V' },
  },
  {
    id: 'sirius-ab',
    keyNum: '4',
    scaleMode: 'gaia',
    nameEn: 'Sirius A/B Binary',
    nameBg: 'Сириус A/B',
    subtitleEn: 'Diamond A1V Star + White Dwarf Companion',
    subtitleBg: 'Ярка звезда A1V + Бяло джудже Сириус B',
    distanceLabelEn: '2.64 pc (8.60 ly)',
    distanceLabelBg: '2.64 pc (8.60 св. г.)',
    camPos: [-1.59, -0.405, 2.07],
    target: [-1.61, -0.41, 2.05],
    descriptionEn:
      'Blazing diamond-white A1V star (25.4 L☉) paired with dense white dwarf Sirius B — rendered in full 3D plasma granulation right inside Gaia DR4.',
    descriptionBg:
      'Ослепителната A1V звезда Сириус A в двойка с бялото джудже Сириус B в пълна 3D плазмена гранулация.',
    badge: 'BINARY',
    materializeStar: true,
    isBinary: true,
    planetCount: 3,
    telemetry: { bpRp: 0.01, absMg: 1.43, distPc: 2.64, spectral: 'A1V' },
  },
  {
    id: 'trappist-1',
    keyNum: '5',
    scaleMode: 'gaia',
    nameEn: 'TRAPPIST-1e System',
    nameBg: 'Системата TRAPPIST-1e',
    subtitleEn: '7 Earth-Sized Worlds · Habitable Zone',
    subtitleBg: '7 земеподобни свята · Обитаема зона',
    distanceLabelEn: '12.47 pc (40.66 ly)',
    distanceLabelBg: '12.47 pc (40.66 св. г.)',
    camPos: [4.325, -9.845, -6.322],
    target: [4.31, -9.85, -6.34],
    descriptionEn:
      'Ultracool M8V dwarf hosting 7 compact Earth-sized worlds including habitable-zone ocean candidate TRAPPIST-1e (0.92 R⊕, 5.65 g/cm³).',
    descriptionBg:
      'Свръххладно M8V джудже със 7 земеподобни свята, включително океанския кандидат TRAPPIST-1e.',
    badge: '7 WORLDS',
    materializeStar: true,
    planetCount: 5,
    telemetry: { bpRp: 4.86, absMg: 15.17, distPc: 12.47, spectral: 'M8V' },
  },
  {
    id: 'pleiades-m45',
    keyNum: '6',
    scaleMode: 'gaia',
    nameEn: 'Pleiades (Alcyone)',
    nameBg: 'Плеяди (Алкиона)',
    subtitleEn: 'Electric-Blue B7III Giant in M45 Cluster',
    subtitleBg: 'Син гигант B7III в купа Плеяди (M45)',
    distanceLabelEn: '136 pc (444 ly)',
    distanceLabelBg: '136 pc (444 св. г.)',
    camPos: [-120.47, -54.19, -28.77],
    target: [-120.5, -54.2, -28.8],
    descriptionEn:
      'Hyper-zoom into blazing sapphire-blue B-giant Alcyone surrounded by the real Gaia DR4 Pleiades star cluster.',
    descriptionBg:
      'Хипер-зуум до сапфирено-синия гигант Алкиона, заобиколен от реалния Gaia DR4 куп Плеяди.',
    badge: 'B7III GIANT',
    materializeStar: true,
    planetCount: 3,
    telemetry: { bpRp: -0.10, absMg: -2.80, distPc: 136.0, spectral: 'B7III' },
  },
  {
    id: 'gaia-dr4-sphere',
    keyNum: '7',
    scaleMode: 'gaia',
    nameEn: 'Gaia DR4 1.85M Ocean',
    nameBg: 'Gaia DR4 1.85M Сфера',
    subtitleEn: 'Full 0–300 pc Shell + M52 Wide Binaries',
    subtitleBg: 'Пълна сфера 0–300 pc + M52 двойни звезди',
    distanceLabelEn: '300 pc (978 ly)',
    distanceLabelBg: '300 pc (978 св. г.)',
    camPos: [315.0, 165.0, 340.0],
    target: [0.0, 0.0, 0.0],
    descriptionEn:
      '100% of all 96 ESA Gaia DR4 HEALPix tiles (1,850,384 real stars) with glowing M52 v5.1 Wide-Binary gravitational bonds (Zenodo 25443409).',
    descriptionBg:
      '100% от всички 96 ESA Gaia DR4 HEALPix сектора (1,850,384 реални звезди) със светещи гравитационни връзки (M52 v5.1).',
    badge: '1.85M STARS',
    telemetry: { bpRp: 0.95, absMg: 5.1, distPc: 300.0, spectral: 'DR4' },
  },
  {
    id: 'milky-way-galaxy',
    keyNum: '8',
    scaleMode: 'milkyway',
    nameEn: 'Milky Way Galaxy',
    nameBg: 'Млечният път (100K ly)',
    subtitleEn: 'Full 3D 4-Arm Spiral Galaxy · Orion Spur Beacon',
    subtitleBg: 'Пълна 3D спирална галактика · R = 8.18 kpc',
    distanceLabelEn: '100,000 ly (31 kpc)',
    distanceLabelBg: '100,000 св. г. (31 kpc)',
    camPos: [16500.0, 12800.0, 19500.0],
    target: [0.0, 0.0, 0.0],
    descriptionEn:
      'Pull back to 100,000 light-years: our entire 1.85-million-star ESA Gaia DR4 sphere sits inside the cyan Orion Spur beacon at 8.178 kpc from Sgr A*.',
    descriptionBg:
      'Изглед от 100,000 светлинни години: цялата ни 1.85-милионна сфера на Gaia DR4 е маркирана в Орионовия ръкав на 8.178 kpc от галактическия център.',
    badge: '100K LY',
    telemetry: { distPc: 31000, spectral: 'SBbc' },
  },
  {
    id: 'sparc-dark-sector',
    keyNum: '9',
    scaleMode: 'sparc',
    nameEn: 'SPARC 175 Galaxies',
    nameBg: 'SPARC 175 Галактики',
    subtitleEn: 'Extragalactic Dark Sector & Cosmic Web',
    subtitleBg: 'Извънгалактичен Тъмен Сектор (3–130 Mpc)',
    distanceLabelEn: '3–130 Mpc',
    distanceLabelBg: '3–130 Mpc',
    camPos: [92.0, 58.0, 118.0],
    target: [0.0, 0.0, 0.0],
    descriptionEn:
      '175 real Spitzer-photometry SPARC disk galaxies (Lelli, McGaugh & Schombert 2016; AETERNA M52 v3.0 Zenodo 25386539) linked by Cosmic Web filaments.',
    descriptionBg:
      '175 реални SPARC спирални галактики с точни ротационни криви и космически нишки (Zenodo 25386539).',
    badge: '175 GALAXIES',
    telemetry: { distPc: 18_000_000, spectral: 'SPARC' },
  },
  {
    id: 'ton-618-quasar',
    keyNum: '0',
    scaleMode: 'ton618',
    nameEn: 'TON 618 Quasar',
    nameBg: 'Квазарът TON 618',
    subtitleEn: '66 Billion M☉ Relativistic Kerr Black Hole',
    subtitleBg: '66 млрд. M☉ Релативистична черна дупка',
    distanceLabelEn: 'z = 2.219 (10.4 Gly)',
    distanceLabelBg: 'z = 2.219 (10.4 млрд. св. г.)',
    camPos: [0.0, 0.52, 4.4],
    target: [0.0, 0.0, 0.0],
    descriptionEn:
      'Hyperluminous quasar powered by an ultramassive black hole (40.7–66.0 × 10⁹ M☉). Relativistic Doppler-beamed accretion disk, Einstein lensing ring, polar jets & Rust/WASM 5-Theorem Proof Engine.',
    descriptionBg:
      'Свръхярък квазар (40.7–66.0 × 10⁹ M☉) с Доплеров акреционен диск, Айнщайнов пръстен, полярни джетове и жив Rust/WASM 5-теоремно физичен калкулатор.',
    badge: '66B M☉',
    telemetry: { isTon618: true },
  },
];

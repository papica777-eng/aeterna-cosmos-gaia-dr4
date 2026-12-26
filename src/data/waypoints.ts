export type ScaleMode = 'solar' | 'gaia' | 'sparc' | 'ton618';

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
    nameEn: 'Earth & Solar System',
    nameBg: 'Земята и Слънчевата система',
    subtitleEn: '4K Day/Night Terminator & Keplerian Orbits',
    subtitleBg: '4K Ден/Нощ терминатор и Кеплерови орбити',
    distanceLabelEn: '1.00 AU (Origin)',
    distanceLabelBg: '1.00 AU (Начало)',
    camPos: [0.055, 0.028, 0.072],
    target: [0.0, 0.0, 0.0],
    descriptionEn:
      'Origin of the ESA Gaia DR4 reference frame. 4K day/night Earth with Rayleigh scattering, moving cloud layer, and full Keplerian Solar System nested inside 1.85M real stars.',
    descriptionBg:
      'Начало на координатната система на ESA Gaia DR4. 4K Земя с ден/нощ терминатор, Rayleigh атмосфера и цялата Слънчева система в сърцето на 1.85 млн. реални звезди.',
    badge: '4K SOLAR',
    telemetry: { bpRp: 0.82, absMg: 4.67, distPc: 0.0000048, spectral: 'G2V' },
  },
  {
    id: 'saturn-rings',
    keyNum: '2',
    scaleMode: 'solar',
    nameEn: 'Saturn & Cassini Rings',
    nameBg: 'Сатурн и пръстените Касини',
    subtitleEn: '9.58 AU Gas Giant Ring System',
    subtitleBg: '9.58 AU Пръстенна система на Сатурн',
    distanceLabelEn: '9.58 AU',
    distanceLabelBg: '9.58 AU',
    camPos: [-0.092, 0.032, 0.115],
    target: [-0.068, 0.0, 0.062],
    descriptionEn:
      'High-resolution 4K Saturn with translucent alpha-mapped Cassini division rings orbiting the Sun amidst the 8K Milky Way backdrop.',
    descriptionBg:
      '4K Сатурн с полупрозрачни пръстени и процепа Касини на фона на 8K Млечния път.',
    badge: '4K RINGS',
    telemetry: { bpRp: 0.82, absMg: 4.67, distPc: 0.000046, spectral: 'Planet' },
  },
  {
    id: 'proxima-centauri',
    keyNum: '3',
    scaleMode: 'gaia',
    nameEn: 'Alpha & Proxima Centauri',
    nameBg: 'Алфа и Проксима Кентавър',
    subtitleEn: 'Nearest Stellar System to the Sun',
    subtitleBg: 'Най-близката звездна система до Слънцето',
    distanceLabelEn: '1.30 pc (4.24 ly)',
    distanceLabelBg: '1.30 pc (4.24 св. г.)',
    camPos: [3.2, 1.4, 3.8],
    target: [0.92, -0.03, 0.93],
    descriptionEn:
      'First interstellar waypoint inside the live ESA Gaia DR4 3D catalog. Red dwarf Proxima Centauri (M5.5Ve) hosts Earth-mass exoplanet Proxima b.',
    descriptionBg:
      'Първата междузвездна точка в живия ESA Gaia DR4 3D каталог. Червеното джудже Проксима Кентавър приютява екзопланетата Проксима b.',
    badge: '1.30 PC',
    telemetry: { bpRp: 3.80, absMg: 13.41, distPc: 1.30, spectral: 'M5.5V' },
  },
  {
    id: 'sirius-ab',
    keyNum: '4',
    scaleMode: 'gaia',
    nameEn: 'Sirius A/B Binary',
    nameBg: 'Двойната система Сириус A/B',
    subtitleEn: 'Brightest Star in Earth’s Night Sky',
    subtitleBg: 'Най-ярката звезда на земното небе',
    distanceLabelEn: '2.64 pc (8.60 ly)',
    distanceLabelBg: '2.64 pc (8.60 св. г.)',
    camPos: [-5.4, 1.8, 6.2],
    target: [-1.61, -0.41, 2.05],
    descriptionEn:
      'Luminous A1V main-sequence star (25.4 L☉) paired with ultra-dense white dwarf Sirius B, anchored directly in the Gaia DR4 local bubble.',
    descriptionBg:
      'Ярка звезда от клас A1V (25.4 L☉) в двойка с бялото джудже Сириус B, позиционирана директно в локалния балон на Gaia DR4.',
    badge: '2.64 PC',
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
    camPos: [12.8, -5.2, -16.5],
    target: [4.31, -9.85, -6.34],
    descriptionEn:
      'Ultracool M8V dwarf hosting TRAPPIST-1e (0.92 R⊕, 5.65 g/cm³, 0.66 S⊕) — primary AETERNA Solar Gravitational Lens (550 AU) target.',
    descriptionBg:
      'Свръххладно M8V джудже със земеподобната TRAPPIST-1e (0.92 R⊕, 5.65 g/cm³) — ключова цел на AETERNA SGL 550 AU.',
    badge: 'EXOPLANET',
    telemetry: { bpRp: 4.86, absMg: 15.17, distPc: 12.47, spectral: 'M8V' },
  },
  {
    id: 'hyades-cluster',
    keyNum: '6',
    scaleMode: 'gaia',
    nameEn: 'Hyades Open Cluster',
    nameBg: 'Разсеяният куп Хиади',
    subtitleEn: 'Nearest Co-Moving Stellar Cluster',
    subtitleBg: 'Най-близкият съдвижещ се звезден куп',
    distanceLabelEn: '46.4 pc (151 ly)',
    distanceLabelBg: '46.4 pc (151 св. г.)',
    camPos: [-68.0, -8.0, 26.0],
    target: [-42.5, -16.8, -0.6],
    descriptionEn:
      'Hundreds of gravitationally born stars moving together through the Galactic disk. Scrub the ±100,000 yr Time-Warp slider to watch the Hyades stream in 3D!',
    descriptionBg:
      'Стотици звезди с общ произход, движещи се заедно в Галактическия диск. Плъзни Time-Warp (±100 000 г.), за да видиш реалния им 3D поток!',
    badge: '46.4 PC',
    telemetry: { bpRp: 1.15, absMg: 0.20, distPc: 46.4, spectral: 'Cluster' },
  },
  {
    id: 'pleiades-m45',
    keyNum: '7',
    scaleMode: 'gaia',
    nameEn: 'Pleiades (M45)',
    nameBg: 'Плеяди (M45)',
    subtitleEn: 'Hot Sapphire B-Type Star Cluster',
    subtitleBg: 'Горещ сапфирен куп от B-звезди',
    distanceLabelEn: '136 pc (444 ly)',
    distanceLabelBg: '136 pc (444 св. г.)',
    camPos: [-156.0, -34.0, 12.0],
    target: [-120.5, -54.2, -28.8],
    descriptionEn:
      'Iconic 100-million-year-old blue supergiant & B-star open cluster resolved directly inside our real ESA Gaia DR4 0–200 pc shell.',
    descriptionBg:
      'Емблематичен 100-милионен син куп от горещи B-звезди, визуализиран директно от реалните данни на ESA Gaia DR4 (0–200 pc).',
    badge: '136 PC',
    telemetry: { bpRp: -0.10, absMg: -2.80, distPc: 136.0, spectral: 'B7III' },
  },
  {
    id: 'gaia-dr4-sphere',
    keyNum: '8',
    scaleMode: 'gaia',
    nameEn: 'Gaia DR4 1.85M Ocean',
    nameBg: 'Gaia DR4 1.85 млн. звезди',
    subtitleEn: 'Full 0–300 pc Shell + M52 Wide Binaries',
    subtitleBg: 'Пълна сфера 0–300 pc + M52 двойни звезди',
    distanceLabelEn: '300 pc (978 ly)',
    distanceLabelBg: '300 pc (978 св. г.)',
    camPos: [315.0, 185.0, 340.0],
    target: [0.0, 0.0, 0.0],
    descriptionEn:
      '100% of all 96 ESA Gaia DR4 HEALPix tiles (0–200 pc + 200–300 pc) with glowing M52 v5.1 Wide-Binary gravitational bonds (Zenodo DOI: 10.5281/zenodo.25443409).',
    descriptionBg:
      '100% от всички 96 ESA Gaia DR4 HEALPix сектора (0–300 pc) със светещи гравитационни връзки на широки двойни звезди (M52 v5.1, Zenodo 25443409).',
    badge: '1.85M STARS',
    telemetry: { bpRp: 0.95, absMg: 5.1, distPc: 300.0, spectral: 'DR4' },
  },
  {
    id: 'sparc-dark-sector',
    keyNum: '9',
    scaleMode: 'sparc',
    nameEn: 'SPARC 175 Galaxies',
    nameBg: 'SPARC 175 Галактики',
    subtitleEn: 'Extragalactic Dark Sector & Rotation Curves',
    subtitleBg: 'Извънгалактичен Тъмен Сектор (3–130 Mpc)',
    distanceLabelEn: '3–130 Mpc',
    distanceLabelBg: '3–130 Mpc',
    camPos: [95.0, 62.0, 125.0],
    target: [0.0, 0.0, 0.0],
    descriptionEn:
      'Zoom out past the Milky Way into 175 real Spitzer-photometry SPARC disk galaxies (Lelli, McGaugh & Schombert 2016; AETERNA M52 v3.0 Zenodo 25386539).',
    descriptionBg:
      'Излез извън Млечния път сред 175 реални SPARC спирални галактики с точни ротационни криви и Радиална зависимост на ускорението (RAR).',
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
    camPos: [0.0, 0.55, 4.6],
    target: [0.0, 0.0, 0.0],
    descriptionEn:
      'Hyperluminous quasar powered by an ultramassive black hole (40.7–66.0 × 10⁹ M☉). Live relativistic Doppler-beamed accretion disk, Einstein lensing ring, polar jets & Rust/WASM 5-Theorem Proof Engine.',
    descriptionBg:
      'Свръхярък квазар с ултрамасивна черна дупка (40.7–66.0 × 10⁹ M☉). Релативистичен акреционен диск с Доплеров ефект, Айнщайнов пръстен, полярни джетове и жив Rust/WASM калкулатор.',
    badge: '66B M☉',
    telemetry: { isTon618: true },
  },
];


import type * as THREE from 'three';
import type { GaiaStarChunk } from './gaiaLoader';

export interface PickedGaiaStar {
  name: string;
  tier: number;
  index: number;
  x: number;
  y: number;
  z: number;
  distPc: number;
  bpRp: number;
  absMg: number;
  appG: number;
  flags: number;
  spectral: string;
  isBinary: boolean;
}

const SPEC_LABELS = ['O/B', 'A', 'F', 'G', 'K', 'M', 'WD', 'RG'];

// Precomputed 65,536-entry LUT for signed-sqrt Int16 coordinate unpacking (zero Math.sqrt during picking!)
const UNPACK_LUT = new Float32Array(65536);
for (let i = 0; i < 65536; i++) {
  const q = i - 32768;
  const norm = q / 32767.0;
  UNPACK_LUT[i] = Math.sign(norm) * norm * norm * 320.0;
}

function unpackI16(v: number): number {
  return UNPACK_LUT[v + 32768];
}

export function pickStarAlongRay(
  chunks: GaiaStarChunk[],
  rayOrigin: THREE.Vector3,
  rayDir: THREE.Vector3,
  timeYears: number,
  maxTiers = 4,
  coneRad = 0.016
): PickedGaiaStar | null {
  const ox = rayOrigin.x;
  const oy = rayOrigin.y;
  const oz = rayOrigin.z;
  const dx = rayDir.x;
  const dy = rayDir.y;
  const dz = rayDir.z;
  const maxTanSq = coneRad * coneRad;
  const timeScale = timeYears * 1.022712e-6;

  let bestScore = Infinity;
  let best: PickedGaiaStar | null = null;

  const limit = Math.min(chunks.length, maxTiers);
  for (let c = 0; c < limit; c++) {
    const ch = chunks[c];
    const pos = ch.pos;
    const vel = ch.vel;
    const props = ch.props;
    const n = ch.count;
    const velScale = (ch.velMax / 127.0) * timeScale;

    for (let i = 0; i < n; i++) {
      const i3 = i * 3;
      let sx = unpackI16(pos[i3]);
      let sy = unpackI16(pos[i3 + 1]);
      let sz = unpackI16(pos[i3 + 2]);
      if (timeYears !== 0) {
        sx += vel[i3] * velScale;
        sy += vel[i3 + 1] * velScale;
        sz += vel[i3 + 2] * velScale;
      }

      const vx = sx - ox;
      const vy = sy - oy;
      const vz = sz - oz;
      const t = vx * dx + vy * dy + vz * dz;
      if (t <= 0.02) continue;

      const lenSq = vx * vx + vy * vy + vz * vz;
      const perpSq = lenSq - t * t;
      const tanSq = perpSq / (t * t);
      if (tanSq < maxTanSq) {
        const i4 = i * 4;
        const absMg = (props[i4 + 1] / 255.0) * 22.0 - 6.0;
        // Favor brighter stars slightly inside the narrow click cone
        const score = tanSq * (1.0 + Math.max(0, absMg + 2.0) * 0.08);
        if (score < bestScore) {
          bestScore = score;
          const bpRp = (props[i4] / 255.0) * 5.6 - 0.6;
          const appG = (props[i4 + 2] / 255.0) * 19.0 - 2.0;
          const flags = props[i4 + 3];
          const specIdx = (flags >> 4) & 0x07;
          const distPc = Math.sqrt(sx * sx + sy * sy + sz * sz);
          best = {
            name: `Gaia DR4 #${ch.tier}-${i}`,
            tier: ch.tier,
            index: i,
            x: sx,
            y: sy,
            z: sz,
            distPc,
            bpRp,
            absMg,
            appG,
            flags,
            spectral: SPEC_LABELS[specIdx] ?? 'G',
            isBinary: (flags & 4) !== 0,
          };
        }
      }
    }
  }
  return best;
}

export function pickRandomShowcaseStar(chunks: GaiaStarChunk[]): PickedGaiaStar | null {
  if (!chunks.length) return null;
  const ch = chunks[Math.floor(Math.random() * chunks.length)];
  const i = Math.floor(Math.random() * ch.count);
  const i3 = i * 3;
  const i4 = i * 4;
  const sx = unpackI16(ch.pos[i3]);
  const sy = unpackI16(ch.pos[i3 + 1]);
  const sz = unpackI16(ch.pos[i3 + 2]);
  const bpRp = (ch.props[i4] / 255.0) * 5.6 - 0.6;
  const absMg = (ch.props[i4 + 1] / 255.0) * 22.0 - 6.0;
  const appG = (ch.props[i4 + 2] / 255.0) * 19.0 - 2.0;
  const flags = ch.props[i4 + 3];
  const specIdx = (flags >> 4) & 0x07;
  const distPc = Math.sqrt(sx * sx + sy * sy + sz * sz);

  return {
    name: `Gaia DR4 #${ch.tier}-${i}`,
    tier: ch.tier,
    index: i,
    x: sx,
    y: sy,
    z: sz,
    distPc,
    bpRp,
    absMg,
    appG,
    flags,
    spectral: SPEC_LABELS[specIdx] ?? 'G',
    isBinary: (flags & 4) !== 0,
  };
}


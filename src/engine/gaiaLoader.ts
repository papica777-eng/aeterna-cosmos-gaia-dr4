export interface TierInfo {
  tier: number;
  file: string;
  count: number;
  gzip_bytes: number;
}

export interface CatalogManifest {
  dataset: string;
  total_stars: number;
  shell_0_200pc: number;
  shell_200_300pc: number;
  stars_with_rv: number;
  wide_binary_pairs: number;
  sparc_galaxies: number;
  max_pc: number;
  vel_max_kms: number;
  tiers: TierInfo[];
  spectral_counts: number[];
  hr_grid_size: number;
  hr_bprp_range: [number, number];
  hr_mg_range: [number, number];
  hr_grid: number[];
  m52_verdict: {
    doi: string;
    stage_b_pairs: number;
    stage_c_clean_pairs: number;
    residual_ratio_range: string;
    verdict: string;
  };
}

export interface GaiaStarChunk {
  tier: number;
  count: number;
  maxPc: number;
  velMax: number;
  pos: Int16Array;
  vel: Int8Array;
  props: Uint8Array;
}

export interface SparcGalaxy {
  name: string;
  hubble_type: number;
  dist_mpc: number;
  inc_deg: number;
  lum_1e9: number;
  reff_kpc: number;
  rdisk_kpc: number;
  mhi_1e9: number;
  vflat_kms: number;
  quality: number;
  x: number;
  y: number;
  z: number;
}

export interface SearchableStar {
  name: string;
  source_id: string;
  x: number;
  y: number;
  z: number;
  dist_pc: number;
  g_mag: number;
  abs_mg: number;
  bp_rp: number;
  rv: number | null;
  spectral: string;
  is_named: boolean;
}

async function fetchGzipArrayBuffer(url: string): Promise<ArrayBuffer> {
  const resp = await fetch(url);
  if (!resp.ok) throw new Error(`HTTP ${resp.status} for ${url}`);
  // Check if response is already transparently decompressed or raw gzip
  const raw = await resp.arrayBuffer();
  const bytes = new Uint8Array(raw);
  if (bytes.length >= 2 && bytes[0] === 0x1f && bytes[1] === 0x8b) {
    const ds = new DecompressionStream('gzip');
    const stream = new Blob([raw]).stream().pipeThrough(ds);
    return await new Response(stream).arrayBuffer();
  }
  return raw;
}

export async function loadManifest(baseUrl: string): Promise<CatalogManifest> {
  const resp = await fetch(`${baseUrl}data/catalog_manifest.json`);
  if (!resp.ok) throw new Error(`Manifest HTTP ${resp.status}`);
  return (await resp.json()) as CatalogManifest;
}

export async function loadGaiaChunk(baseUrl: string, file: string): Promise<GaiaStarChunk> {
  const buf = await fetchGzipArrayBuffer(`${baseUrl}data/${file}`);
  const dv = new DataView(buf);
  const magic =
    String.fromCharCode(dv.getUint8(0), dv.getUint8(1), dv.getUint8(2), dv.getUint8(3));
  if (magic !== 'AETG') {
    throw new Error(`Invalid Gaia chunk magic "${magic}" in ${file}`);
  }
  const count = dv.getUint32(8, true);
  const tier = dv.getUint32(12, true);
  const maxPc = dv.getFloat32(16, true);
  const velMax = dv.getFloat32(20, true);

  let offset = 32;
  const posBytes = count * 3 * 2;
  const pos = new Int16Array(buf, offset, count * 3);
  offset += posBytes;

  const velBytes = count * 3;
  const vel = new Int8Array(buf, offset, count * 3);
  offset += velBytes;

  const props = new Uint8Array(buf, offset, count * 4);

  return { tier, count, maxPc, velMax, pos, vel, props };
}

export async function loadWideBinaries(baseUrl: string): Promise<Float32Array> {
  const buf = await fetchGzipArrayBuffer(`${baseUrl}data/wide_binaries.bin.gz`);
  const dv = new DataView(buf);
  const count = dv.getUint32(0, true);
  return new Float32Array(buf, 4, count * 6);
}

export async function loadSparcGalaxies(baseUrl: string): Promise<SparcGalaxy[]> {
  const resp = await fetch(`${baseUrl}data/sparc_galaxies.json`);
  if (!resp.ok) return [];
  return (await resp.json()) as SparcGalaxy[];
}

export async function loadSearchableStars(baseUrl: string): Promise<SearchableStar[]> {
  const resp = await fetch(`${baseUrl}data/searchable_stars.json`);
  if (!resp.ok) return [];
  return (await resp.json()) as SearchableStar[];
}


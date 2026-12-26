<script lang="ts">
  import type { CatalogManifest } from '../engine/gaiaLoader';
  import type { QualityTier } from '../engine/CosmosRenderer';
  import type { Lang } from '../data/i18n';
  import { I18N } from '../data/i18n';
  import HRDiagramCanvas from './HRDiagramCanvas.svelte';

  let {
    lang,
    manifest,
    loadedStars,
    quality,
    timeYears,
    spectralFilter,
    showWideBinaries,
    showShells,
    showGrid,
    showOrbits,
    bloomStrength,
    onQuality,
    onTimeYears,
    onSpectralFilter,
    onWideBinaries,
    onShells,
    onGrid,
    onOrbits,
    onBloom,
  }: {
    lang: Lang;
    manifest: CatalogManifest | null;
    loadedStars: number;
    quality: QualityTier;
    timeYears: number;
    spectralFilter: number;
    showWideBinaries: boolean;
    showShells: boolean;
    showGrid: boolean;
    showOrbits: boolean;
    bloomStrength: number;
    onQuality: (q: QualityTier) => void;
    onTimeYears: (y: number) => void;
    onSpectralFilter: (f: number) => void;
    onWideBinaries: (v: boolean) => void;
    onShells: (v: boolean) => void;
    onGrid: (v: boolean) => void;
    onOrbits: (v: boolean) => void;
    onBloom: (v: number) => void;
  } = $props();

  const t = $derived(I18N[lang]);

  const SPECTRAL_OPTIONS = [
    { code: -1, label: 'All' },
    { code: 0, label: 'O/B' },
    { code: 1, label: 'A' },
    { code: 2, label: 'F' },
    { code: 3, label: 'G' },
    { code: 4, label: 'K' },
    { code: 5, label: 'M' },
    { code: 6, label: 'WD' },
    { code: 7, label: 'RG' },
    { code: 9, label: 'Binaries' },
  ];
</script>

<aside class="control-drawer" aria-label="Observatory Controls">
  <div class="drawer-sec">
    <h3>{t.quality}</h3>
    <div class="row-between" style="margin-bottom:0.45rem;">
      <span>{t.starsLoaded}</span>
      <b style="font-family:'JetBrains Mono',monospace; color:#34d399;">
        {loadedStars.toLocaleString()} / {(manifest?.total_stars ?? 1850384).toLocaleString()}
      </b>
    </div>
    <div class="pill-row">
      <button type="button" class="mini-pill" class:active={quality === 'ultra'} onclick={() => onQuality('ultra')}>
        ULTRA (1.85M)
      </button>
      <button type="button" class="mini-pill" class:active={quality === 'high'} onclick={() => onQuality('high')}>
        HIGH (600K)
      </button>
      <button type="button" class="mini-pill" class:active={quality === 'lite'} onclick={() => onQuality('lite')}>
        LITE (120K)
      </button>
    </div>
  </div>

  <div class="drawer-sec">
    <h3>{t.timeWarp}</h3>
    <div class="row-between" style="margin-bottom:0.35rem;">
      <b style="font-family:'JetBrains Mono',monospace; color:#ffd98a;">
        {timeYears === 0 ? 'J2016.0' : `${timeYears > 0 ? '+' : ''}${timeYears.toLocaleString()} yr`}
      </b>
      <button type="button" class="mini-pill" onclick={() => onTimeYears(0)}>{t.resetEpoch}</button>
    </div>
    <input
      type="range"
      min="-100000"
      max="100000"
      step="1000"
      value={timeYears}
      oninput={(e) => onTimeYears(Number((e.currentTarget as HTMLInputElement).value))}
    />
  </div>

  <div class="drawer-sec">
    <h3>{t.spectralFilter}</h3>
    <div class="pill-row">
      {#each SPECTRAL_OPTIONS as opt}
        <button
          type="button"
          class="mini-pill"
          class:active={spectralFilter === opt.code}
          onclick={() => onSpectralFilter(opt.code)}
        >
          {opt.code === -1 ? t.allStars : opt.code === 9 ? t.binariesOnly : opt.label}
        </button>
      {/each}
    </div>
  </div>

  <div class="drawer-sec">
    <h3>{t.layers}</h3>
    <label class="toggle-row">
      <span>{t.wideBinaries}</span>
      <input type="checkbox" checked={showWideBinaries} onchange={(e) => onWideBinaries(e.currentTarget.checked)} />
    </label>
    <label class="toggle-row">
      <span>{t.distanceShells}</span>
      <input type="checkbox" checked={showShells} onchange={(e) => onShells(e.currentTarget.checked)} />
    </label>
    <label class="toggle-row">
      <span>{t.galacticGrid}</span>
      <input type="checkbox" checked={showGrid} onchange={(e) => onGrid(e.currentTarget.checked)} />
    </label>
    <label class="toggle-row">
      <span>{t.planetOrbits}</span>
      <input type="checkbox" checked={showOrbits} onchange={(e) => onOrbits(e.currentTarget.checked)} />
    </label>
    <div class="row-between" style="margin-top:0.45rem;">
      <span>{t.bloomStrength}</span>
      <b style="font-family:'JetBrains Mono',monospace;">{bloomStrength.toFixed(2)}</b>
    </div>
    <input
      type="range"
      min="0"
      max="1.25"
      step="0.05"
      value={bloomStrength}
      oninput={(e) => onBloom(Number((e.currentTarget as HTMLInputElement).value))}
    />
  </div>

  <div class="drawer-sec">
    <h3>{t.hrTitle}</h3>
    <HRDiagramCanvas {manifest} caption={t.hrSub} />
  </div>
</aside>


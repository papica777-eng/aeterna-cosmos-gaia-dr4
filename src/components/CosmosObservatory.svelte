<script lang="ts">
  import { onMount } from 'svelte';
  import { CosmosRenderer, type QualityTier } from '../engine/CosmosRenderer';
  import type { CatalogManifest, SearchableStar, SparcGalaxy } from '../engine/gaiaLoader';
  import { COSMIC_WAYPOINTS, type CosmicWaypoint, type ScaleMode } from '../data/waypoints';
  import { I18N, type Lang } from '../data/i18n';
  import InspectorCard from './InspectorCard.svelte';
  import ControlDrawer from './ControlDrawer.svelte';
  import SearchPalette from './SearchPalette.svelte';
  import ProvenanceModal from './ProvenanceModal.svelte';

  let { baseUrl }: { baseUrl: string } = $props();

  let canvasHost: HTMLDivElement | undefined = $state();
  let renderer: CosmosRenderer | null = null;

  let lang: Lang = $state('en');
  let bootDone = $state(false);
  let hudVisible = $state(true);
  let drawerOpen = $state(true);
  let searchOpen = $state(false);
  let provenanceOpen = $state(false);
  let autoVoyageActive = $state(false);

  let manifest: CatalogManifest | null = $state(null);
  let searchableStars: SearchableStar[] = $state([]);
  let sparcGalaxies: SparcGalaxy[] = $state([]);
  let loadedStars = $state(0);
  let totalStars = $state(1850384);
  let fps = $state(60);
  let camDist = $state(0.09);
  let scaleMode: ScaleMode = $state('solar');

  let activeWaypoint: CosmicWaypoint = $state(COSMIC_WAYPOINTS[0]);
  let selectedName: string | null = $state(null);
  let selectedMeta: { bpRp?: number; absMg?: number; distPc?: number; spectral?: string } | null = $state(null);

  let quality: QualityTier = $state('ultra');
  let timeYears = $state(0);
  let spectralFilter = $state(-1);
  let showWideBinaries = $state(true);
  let showShells = $state(true);
  let showGrid = $state(false);
  let showOrbits = $state(true);
  let bloomStrength = $state(0.28);

  const t = $derived(I18N[lang]);
  const loadPct = $derived(Math.min(100, Math.round((loadedStars / Math.max(1, totalStars)) * 100)));

  const distDisplay = $derived.by(() => {
    if (scaleMode === 'ton618') return 'z = 2.219 (10.4 Gly)';
    if (scaleMode === 'sparc') return `${camDist.toFixed(1)} Mpc`;
    if (camDist < 0.25) return `${(camDist * 206264.8).toFixed(0)} AU`;
    return `${camDist.toFixed(1)} pc (${(camDist * 3.26156).toFixed(0)} ly)`;
  });

  function selectWaypoint(wp: CosmicWaypoint) {
    selectedName = null;
    selectedMeta = null;
    activeWaypoint = wp;
    renderer?.flyToWaypoint(wp);
  }

  function toggleAutoVoyage() {
    if (autoVoyageActive) {
      renderer?.stopAutoVoyage();
      autoVoyageActive = false;
    } else {
      renderer?.startAutoVoyage();
      autoVoyageActive = true;
    }
  }

  onMount(() => {
    if (!canvasHost) return;
    const isMobile = window.innerWidth < 768;
    if (isMobile) {
      quality = 'high';
      drawerOpen = false;
    }

    renderer = new CosmosRenderer(canvasHost, baseUrl, {
      onManifest: (m) => {
        manifest = m;
        totalStars = m.total_stars;
      },
      onSearchableReady: (stars, galaxies) => {
        searchableStars = stars;
        sparcGalaxies = galaxies;
      },
      onProgress: (loaded, total) => {
        loadedStars = loaded;
        totalStars = total;
      },
      onTelemetry: (f, d, m) => {
        fps = f;
        camDist = d;
        scaleMode = m;
      },
      onWaypointChange: (wp) => {
        activeWaypoint = wp;
      },
      onTier0Ready: () => {
        bootDone = true;
      },
    });
    if (isMobile) renderer.setQuality('high');

    // Expose safe debug/verification hook for automated HQ inspection
    (window as unknown as Record<string, unknown>).__AETERNA_COSMOS__ = {
      flyTo: (id: string) => {
        const wp = COSMIC_WAYPOINTS.find((w) => w.id === id);
        if (wp) selectWaypoint(wp);
      },
      getStats: () => ({
        loadedStars,
        totalStars,
        fps,
        scaleMode,
        bootDone,
        activeWaypointId: activeWaypoint.id,
      }),
    };

    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === 'h' || e.key === 'H') hudVisible = !hudVisible;
      else if (e.key === '/') {
        e.preventDefault();
        searchOpen = true;
      } else if (e.key === 'Escape') {
        searchOpen = false;
        provenanceOpen = false;
      } else if (e.key === ' ') {
        e.preventDefault();
        toggleAutoVoyage();
      } else {
        const wp = COSMIC_WAYPOINTS.find((w) => w.keyNum === e.key);
        if (wp) selectWaypoint(wp);
      }
    };
    window.addEventListener('keydown', onKey);

    return () => {
      window.removeEventListener('keydown', onKey);
      renderer?.dispose();
      renderer = null;
    };
  });
</script>

<div class="cosmos-root">
  <div class="cosmos-canvas" bind:this={canvasHost}></div>

  <div class="boot-curtain" class:hidden={bootDone}>
    <h1>{t.loadingTitle}</h1>
    <p>{t.loadingSub}</p>
    <div class="boot-bar"><span style={`width:${Math.max(12, loadPct)}%`}></span></div>
  </div>

  {#if hudVisible}
    <header class="hud-top">
      <div class="brand-pill">
        <span class="brand-orb"></span>
        <div class="brand-text">
          <strong>{t.brandTitle}</strong>
          <span>{t.brandSub}</span>
        </div>
      </div>

      <div class="telemetry-chip">
        <span><b>{loadedStars.toLocaleString()}</b> STARS</span>
        <span class="sep">|</span>
        <span><b>{distDisplay}</b></span>
        <span class="sep">|</span>
        <span><b>{fps}</b> FPS</span>
      </div>

      <div class="top-actions">
        <button type="button" class="hud-btn" onclick={() => (searchOpen = true)}>🔍 Search</button>
        <button type="button" class="hud-btn-gold" class:active={autoVoyageActive} onclick={toggleAutoVoyage}>
          {autoVoyageActive ? `■ ${t.stopVoyage}` : `▶ ${t.autoVoyage}`}
        </button>
        <button type="button" class="hud-btn" class:active={drawerOpen} onclick={() => (drawerOpen = !drawerOpen)}>
          ⚙ {t.controls}
        </button>
        <button type="button" class="hud-btn" onclick={() => (provenanceOpen = true)}>DOI</button>
        <button type="button" class="hud-btn" onclick={() => (lang = lang === 'en' ? 'bg' : 'en')}>
          {lang === 'en' ? 'BG' : 'EN'}
        </button>
        <button type="button" class="hud-btn" onclick={() => (hudVisible = false)}>H</button>
      </div>
    </header>

    <InspectorCard waypoint={activeWaypoint} {lang} {selectedName} {selectedMeta} />

    {#if drawerOpen}
      <ControlDrawer
        {lang}
        {manifest}
        {loadedStars}
        {quality}
        {timeYears}
        {spectralFilter}
        {showWideBinaries}
        {showShells}
        {showGrid}
        {showOrbits}
        {bloomStrength}
        onQuality={(q) => {
          quality = q;
          renderer?.setQuality(q);
        }}
        onTimeYears={(y) => {
          timeYears = y;
          renderer?.setTimeYears(y);
        }}
        onSpectralFilter={(f) => {
          spectralFilter = f;
          renderer?.setSpectralFilter(f);
        }}
        onWideBinaries={(v) => {
          showWideBinaries = v;
          renderer?.setWideBinariesVisible(v);
        }}
        onShells={(v) => {
          showShells = v;
          renderer?.setShellsVisible(v);
        }}
        onGrid={(v) => {
          showGrid = v;
          renderer?.setGridVisible(v);
        }}
        onOrbits={(v) => {
          showOrbits = v;
          renderer?.setOrbitsVisible(v);
        }}
        onBloom={(v) => {
          bloomStrength = v;
          renderer?.setBloomStrength(v);
        }}
      />
    {/if}

    <nav class="voyage-dock" aria-label="Cosmic Voyage Waypoints">
      {#each COSMIC_WAYPOINTS as wp}
        <button
          type="button"
          class="wp-btn"
          class:active={activeWaypoint.id === wp.id && !selectedName}
          onclick={() => selectWaypoint(wp)}
        >
          <span class="wp-num">{wp.keyNum}</span>
          <span>{lang === 'en' ? wp.nameEn : wp.nameBg}</span>
        </button>
      {/each}
    </nav>
  {:else}
    <button type="button" class="hud-restore-btn" onclick={() => (hudVisible = true)}>
      {t.showHud}
    </button>
  {/if}

  <SearchPalette
    open={searchOpen}
    {lang}
    stars={searchableStars}
    galaxies={sparcGalaxies}
    onClose={() => (searchOpen = false)}
    onSelectWaypoint={selectWaypoint}
    onSelectStar={(s) => {
      selectedName = s.name;
      selectedMeta = { bpRp: s.bp_rp, absMg: s.abs_mg, distPc: s.dist_pc, spectral: s.spectral };
      renderer?.flyToPoint(s.x, s.y, s.z, 'gaia');
    }}
    onSelectGalaxy={(g) => {
      selectedName = `SPARC ${g.name}`;
      selectedMeta = { distPc: g.dist_mpc * 1_000_000, spectral: `Vflat ${g.vflat_kms} km/s` };
      renderer?.flyToPoint(g.x, g.y, g.z, 'sparc');
    }}
  />

  <ProvenanceModal open={provenanceOpen} {lang} {manifest} onClose={() => (provenanceOpen = false)} />
</div>

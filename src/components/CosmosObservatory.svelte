<script lang="ts">
  import { onMount } from 'svelte';
  import { CosmosRenderer, type QualityTier } from '../engine/CosmosRenderer';
  import type { CatalogManifest, SearchableStar, SparcGalaxy } from '../engine/gaiaLoader';
  import type { MaterializedPlanetInfo } from '../engine/ProceduralStarSystem';
  import type { PickedGaiaStar } from '../engine/starPicker';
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
  let drawerOpen = $state(false); // Unobstructed IMAX space by default!
  let searchOpen = $state(false);
  let provenanceOpen = $state(false);
  let megaZoomRunning = $state(false);

  let manifest: CatalogManifest | null = $state(null);
  let searchableStars: SearchableStar[] = $state([]);
  let sparcGalaxies: SparcGalaxy[] = $state([]);
  let loadedStars = $state(0);
  let totalStars = $state(1850384);
  let fps = $state(60);
  let camDist = $state(0.01);
  let scaleMode: ScaleMode = $state('solar');
  let megaZoomU = $state(0.0);

  let activeWaypoint: CosmicWaypoint = $state(COSMIC_WAYPOINTS[0]);
  let selectedName: string | null = $state(null);
  let selectedMeta: { bpRp?: number; absMg?: number; distPc?: number; spectral?: string; isBinary?: boolean } | null = $state(null);
  let selectedStarFull: PickedGaiaStar | null = $state(null);
  let systemPlanets: MaterializedPlanetInfo[] = $state([]);

  let hoveredStar: PickedGaiaStar | null = $state(null);
  let hoverPos = $state({ x: 0, y: 0 });

  let quality: QualityTier = $state('ultra');
  let timeYears = $state(0);
  let spectralFilter = $state(-1);
  let showWideBinaries = $state(true);
  let showShells = $state(false);
  let showGrid = $state(false);
  let showOrbits = $state(false);
  let bloomStrength = $state(0.28);

  const t = $derived(I18N[lang]);
  const loadPct = $derived(Math.min(100, Math.round((loadedStars / Math.max(1, totalStars)) * 100)));

  const distDisplay = $derived.by(() => {
    if (scaleMode === 'ton618') return 'z = 2.219 (10.4 Gly)';
    if (scaleMode === 'sparc') return `${camDist.toFixed(1)} Mpc`;
    if (scaleMode === 'milkyway') return `${(camDist / 1000).toFixed(1)} kpc (${Math.round(camDist * 3.26156).toLocaleString()} ly)`;
    if (camDist < 0.02) return `${Math.round(camDist * 3.086e13 / 1e6).toLocaleString()} M km`;
    if (camDist < 0.25) return `${(camDist * 206264.8).toFixed(0)} AU`;
    return `${camDist.toFixed(1)} pc (${(camDist * 3.26156).toFixed(0)} ly)`;
  });

  function selectWaypoint(wp: CosmicWaypoint) {
    megaZoomRunning = false;
    selectedName = null;
    selectedMeta = null;
    selectedStarFull = null;
    if (!wp.materializeStar) systemPlanets = [];
    activeWaypoint = wp;
    renderer?.flyToWaypoint(wp);
  }

  function toggleMegaZoom() {
    if (megaZoomRunning) {
      renderer?.stopViralMegaZoom();
      megaZoomRunning = false;
    } else {
      selectedName = null;
      selectedMeta = null;
      systemPlanets = [];
      renderer?.startViralMegaZoom();
      megaZoomRunning = true;
    }
  }

  function jumpRandomStar() {
    megaZoomRunning = false;
    renderer?.flyToRandomRealStar();
  }

  onMount(() => {
    if (!canvasHost) return;
    const isMobile = window.innerWidth < 768;
    if (isMobile) quality = 'high';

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
      onTelemetry: (f, d, m, u) => {
        fps = f;
        camDist = d;
        scaleMode = m;
        megaZoomU = u;
      },
      onWaypointChange: (wp) => {
        activeWaypoint = wp;
      },
      onStarSelected: (star, planets) => {
        selectedStarFull = star;
        selectedName = star.name;
        selectedMeta = {
          bpRp: star.bpRp,
          absMg: star.absMg,
          distPc: star.distPc,
          spectral: star.spectral,
          isBinary: star.isBinary,
        };
        systemPlanets = planets;
      },
      onStarHovered: (star, sx, sy) => {
        hoveredStar = star;
        hoverPos = { x: sx, y: sy };
      },
      onTier0Ready: () => {
        bootDone = true;
      },
    });
    if (isMobile) renderer.setQuality('high');

    (window as unknown as Record<string, unknown>).__AETERNA_COSMOS__ = {
      flyTo: (id: string, instant = false) => {
        const wp = COSMIC_WAYPOINTS.find((w) => w.id === id);
        if (wp) {
          megaZoomRunning = false;
          selectedName = null;
          selectedMeta = null;
          selectedStarFull = null;
          if (!wp.materializeStar) systemPlanets = [];
          activeWaypoint = wp;
          renderer?.flyToWaypoint(wp, instant ? 0 : 2.0);
        }
      },
      setMegaZoom: (u: number) => {
        megaZoomRunning = false;
        renderer?.setMegaZoomLog(u);
      },
      flyToRandomStar: () => jumpRandomStar(),
      flyToPlanetIndex: (idx: number) => renderer?.flyToMaterializedPlanet(idx, 0.8),
      getStats: () => ({
        loadedStars,
        totalStars,
        fps,
        scaleMode,
        bootDone,
        activeWaypointId: activeWaypoint.id,
        materializedPlanets: systemPlanets.length,
        planetNames: systemPlanets.map((p) => p.name),
      }),
    };

    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === 'h' || e.key === 'H') hudVisible = !hudVisible;
      else if (e.key === 'r' || e.key === 'R') jumpRandomStar();
      else if (e.key === '/') {
        e.preventDefault();
        searchOpen = true;
      } else if (e.key === 'Escape') {
        searchOpen = false;
        provenanceOpen = false;
      } else if (e.key === ' ') {
        e.preventDefault();
        toggleMegaZoom();
      } else {
        const keyUp = e.key.toUpperCase();
        const wp = COSMIC_WAYPOINTS.find((w) => w.keyNum.toUpperCase() === keyUp);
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

  {#if hoveredStar && hudVisible}
    <div class="star-hover-reticle" style={`left:${hoverPos.x + 16}px; top:${hoverPos.y - 12}px;`}>
      <strong>{hoveredStar.name}</strong>
      <span>{hoveredStar.distPc.toFixed(1)} pc · {hoveredStar.spectral} · Click to Hyper-Zoom</span>
    </div>
  {/if}

  {#if !bootDone}
    <div class="boot-curtain">
      <h1>{t.loadingTitle}</h1>
      <p>{t.loadingSub}</p>
      <div class="boot-bar"><span style={`width:${Math.max(12, loadPct)}%`}></span></div>
    </div>
  {/if}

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
        <button type="button" class="hud-btn-gold" class:active={megaZoomRunning} onclick={toggleMegaZoom}>
          {megaZoomRunning ? '■ STOP MEGA-ZOOM' : '🚀 MEGA-ZOOM'}
        </button>
        <button type="button" class="hud-btn" onclick={jumpRandomStar}>🎲 Random Star</button>
        <button type="button" class="hud-btn" onclick={() => (searchOpen = true)}>🔍 Search</button>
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

    <InspectorCard
      waypoint={activeWaypoint}
      {lang}
      {selectedName}
      {selectedMeta}
      {systemPlanets}
      onFocusStar={() => {
        if (selectedStarFull) {
          renderer?.materializeAndFlyToStar(
            {
              name: selectedStarFull.name,
              x: selectedStarFull.x,
              y: selectedStarFull.y,
              z: selectedStarFull.z,
              bpRp: selectedStarFull.bpRp,
              absMg: selectedStarFull.absMg,
              distPc: selectedStarFull.distPc,
              isBinary: selectedStarFull.isBinary,
            },
            selectedStarFull,
            1.4
          );
        }
      }}
      onFocusPlanet={(idx) => renderer?.flyToMaterializedPlanet(idx)}
    />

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

    <div class="megazoom-bar" aria-label="Continuous Cosmic Mega-Zoom">
      <span class="mz-label">🌍 10⁴ km</span>
      <input
        type="range"
        min="0"
        max="1"
        step="0.002"
        value={megaZoomU}
        oninput={(e) => {
          megaZoomRunning = false;
          renderer?.stopViralMegaZoom();
          renderer?.setMegaZoomLog(Number((e.currentTarget as HTMLInputElement).value));
        }}
      />
      <span class="mz-label">🕳️ 10.4 Gly</span>
    </div>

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
      renderer?.materializeAndFlyToStar({
        name: s.name,
        x: s.x,
        y: s.y,
        z: s.z,
        bpRp: s.bp_rp,
        absMg: s.abs_mg,
        distPc: s.dist_pc,
      });
    }}
    onSelectGalaxy={(g) => {
      selectedName = `SPARC ${g.name}`;
      selectedMeta = { distPc: g.dist_mpc * 1_000_000, spectral: `Vflat ${g.vflat_kms} km/s` };
      systemPlanets = [];
      renderer?.setMegaZoomLog(0.84);
    }}
  />

  <ProvenanceModal open={provenanceOpen} {lang} {manifest} onClose={() => (provenanceOpen = false)} />
</div>

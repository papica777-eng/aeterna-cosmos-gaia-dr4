<script lang="ts">
  import type { CosmicWaypoint } from '../data/waypoints';
  import type { Lang } from '../data/i18n';
  import { I18N } from '../data/i18n';
  import { wasmBridge } from '../engine/wasmBridge';
  import type { MaterializedPlanetInfo } from '../engine/ProceduralStarSystem';

  let {
    waypoint,
    lang,
    selectedName,
    selectedMeta,
    systemPlanets,
    onFocusStar,
    onFocusPlanet,
  }: {
    waypoint: CosmicWaypoint;
    lang: Lang;
    selectedName: string | null;
    selectedMeta: { bpRp?: number; absMg?: number; distPc?: number; spectral?: string } | null;
    systemPlanets: MaterializedPlanetInfo[];
    onFocusStar: () => void;
    onFocusPlanet: (idx: number) => void;
  } = $props();

  let massBillions = $state(66.0);
  let probeRRs = $state(1.05);

  const t = $derived(I18N[lang]);
  const isTon = $derived(Boolean(waypoint.telemetry.isTon618) && !selectedName);

  const tonMetrics = $derived(wasmBridge.evalTon618(massBillions, probeRRs));

  const starMetrics = $derived.by(() => {
    const src = selectedMeta ?? waypoint.telemetry;
    if (src.bpRp === undefined || src.absMg === undefined || src.distPc === undefined) return null;
    return wasmBridge.evalStarPhysics(src.bpRp, src.absMg, Math.max(0.5, src.distPc));
  });
</script>

<aside class="inspector-card" aria-label="Astrophysics Telemetry">
  <div class="ins-head">
    <div>
      <span class="ins-badge">{selectedName ? 'GAIA DR4 TARGET' : waypoint.badge}</span>
      <h2>{selectedName ?? (lang === 'en' ? waypoint.nameEn : waypoint.nameBg)}</h2>
      <div class="ins-sub">
        {selectedName
          ? (selectedMeta?.spectral ?? 'Star')
          : lang === 'en'
            ? waypoint.subtitleEn
            : waypoint.subtitleBg}
      </div>
    </div>
  </div>

  {#if !selectedName}
    <p class="ins-desc">{lang === 'en' ? waypoint.descriptionEn : waypoint.descriptionBg}</p>
  {/if}

  {#if systemPlanets.length > 0 && !isTon}
    <div style="margin-bottom:0.65rem;">
      <div class="m-label" style="margin-bottom:0.3rem; font-size:0.64rem; color:#e8c170; font-family:'JetBrains Mono',monospace;">
        {lang === 'en' ? '3D SYSTEM EXPLORER (CLICK TO ORBIT)' : '3D СИСТЕМА (КЛИКНИ ЗА ОРБИТА)'}
      </div>
      <div class="pill-row">
        <button type="button" class="mini-pill active" onclick={onFocusStar}>☀ Star</button>
        {#each systemPlanets as pl}
          <button type="button" class="mini-pill" onclick={() => onFocusPlanet(pl.index)}>
            🪐 {pl.name} · {pl.archetypeName.split(' ')[0]}
          </button>
        {/each}
      </div>
    </div>
  {/if}

  {#if isTon}
    <div style="margin-bottom:0.65rem;">
      <div class="row-between" style="margin-bottom:0.3rem; font-size:0.72rem;">
        <span>{t.massModel}</span>
        <div style="display:flex; gap:0.3rem;">
          <button
            type="button"
            class="mini-pill"
            class:active={massBillions === 40.7}
            onclick={() => (massBillions = 40.7)}
          >
            40.7B (Ge)
          </button>
          <button
            type="button"
            class="mini-pill"
            class:active={massBillions === 66.0}
            onclick={() => (massBillions = 66.0)}
          >
            66.0B (Shemmer)
          </button>
        </div>
      </div>

      <div class="row-between" style="font-size:0.72rem; margin-bottom:0.2rem;">
        <span>{t.probeRadius}</span>
        <b style="font-family:'JetBrains Mono',monospace; color:#38bdf8;">{probeRRs.toFixed(2)} R_s</b>
      </div>
      <input type="range" min="1.01" max="20" step="0.05" bind:value={probeRRs} style="width:100%;" />
    </div>

    <div class="metrics-grid">
      <div class="metric-box">
        <div class="m-label">{t.rsLabel}</div>
        <div class="m-val">{tonMetrics.rsAu.toFixed(1)} AU</div>
      </div>
      <div class="metric-box">
        <div class="m-label">{t.tidalLabel}</div>
        <div class="m-val">{tonMetrics.tidalG.toExponential(2)} g</div>
      </div>
      <div class="metric-box">
        <div class="m-label">{t.ffLabel}</div>
        <div class="m-val">{tonMetrics.freeFallRsDays.toFixed(2)} d</div>
      </div>
      <div class="metric-box">
        <div class="m-label">{t.hawkingLabel}</div>
        <div class="m-val">{tonMetrics.hawkingTempK.toExponential(2)} K</div>
      </div>
      <div class="metric-box">
        <div class="m-label">{t.lqgLabel}</div>
        <div class="m-val">{tonMetrics.lqgBounceM.toExponential(2)} m</div>
      </div>
      <div class="metric-box">
        <div class="m-label">{t.boussoLabel}</div>
        <div class="m-val">10^{tonMetrics.log10BoussoQubits.toFixed(2)} q</div>
      </div>
      <div class="metric-box">
        <div class="m-label">{t.scrLabel}</div>
        <div class="m-val">{tonMetrics.mssScramblingDays.toFixed(1)} d</div>
      </div>
      <div class="metric-box">
        <div class="m-label">{t.gjwLabel}</div>
        <div class="m-val">{tonMetrics.gjwDeltaV.toFixed(4)}</div>
      </div>
    </div>
  {:else if starMetrics}
    <div class="metrics-grid">
      <div class="metric-box">
        <div class="m-label">T_eff (WASM)</div>
        <div class="m-val">{Math.round(starMetrics.tEffK).toLocaleString()} K</div>
      </div>
      <div class="metric-box">
        <div class="m-label">Luminosity</div>
        <div class="m-val">
          {starMetrics.luminositySolar >= 100
            ? starMetrics.luminositySolar.toFixed(0)
            : starMetrics.luminositySolar.toFixed(2)} L☉
        </div>
      </div>
      <div class="metric-box">
        <div class="m-label">Radius</div>
        <div class="m-val">{starMetrics.radiusSolar.toFixed(2)} R☉</div>
      </div>
      <div class="metric-box">
        <div class="m-label">Distance</div>
        <div class="m-val">
          {selectedName
            ? `${(selectedMeta?.distPc ?? 0).toFixed(2)} pc`
            : lang === 'en'
              ? waypoint.distanceLabelEn
              : waypoint.distanceLabelBg}
        </div>
      </div>
    </div>
  {/if}
</aside>

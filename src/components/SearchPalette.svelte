<script lang="ts">
  import type { SearchableStar, SparcGalaxy } from '../engine/gaiaLoader';
  import { COSMIC_WAYPOINTS, type CosmicWaypoint } from '../data/waypoints';
  import type { Lang } from '../data/i18n';
  import { I18N } from '../data/i18n';

  let {
    open,
    lang,
    stars,
    galaxies,
    onClose,
    onSelectWaypoint,
    onSelectStar,
    onSelectGalaxy,
  }: {
    open: boolean;
    lang: Lang;
    stars: SearchableStar[];
    galaxies: SparcGalaxy[];
    onClose: () => void;
    onSelectWaypoint: (wp: CosmicWaypoint) => void;
    onSelectStar: (s: SearchableStar) => void;
    onSelectGalaxy: (g: SparcGalaxy) => void;
  } = $props();

  let query = $state('');
  const t = $derived(I18N[lang]);

  const results = $derived.by(() => {
    const q = query.trim().toLowerCase();
    const wpHits = COSMIC_WAYPOINTS.filter(
      (w) => !q || w.nameEn.toLowerCase().includes(q) || w.nameBg.toLowerCase().includes(q)
    ).slice(0, 6);
    const starHits = stars
      .filter((s) => (!q ? s.is_named : s.name.toLowerCase().includes(q) || s.source_id.includes(q)))
      .slice(0, 14);
    const galHits = galaxies
      .filter((g) => q && g.name.toLowerCase().includes(q))
      .slice(0, 8);
    return { wpHits, starHits, galHits };
  });
</script>

{#if open}
  <!-- svelte-ignore a11y_click_events_have_key_events a11y_no_static_element_interactions -->
  <div class="modal-backdrop" onclick={onClose}>
    <div class="modal-card" onclick={(e) => e.stopPropagation()}>
      <div class="modal-head">
        <h2>COSMIC CATALOG SEARCH</h2>
        <button type="button" class="hud-btn" onclick={onClose}>{t.close}</button>
      </div>
      <!-- svelte-ignore a11y_autofocus -->
      <input
        class="search-input"
        type="search"
        autofocus
        placeholder={t.searchPlaceholder}
        bind:value={query}
      />
      <div class="search-results">
        {#each results.wpHits as wp}
          <button
            type="button"
            class="search-item"
            onclick={() => {
              onSelectWaypoint(wp);
              onClose();
            }}
          >
            <span>{lang === 'en' ? wp.nameEn : wp.nameBg}</span>
            <span class="si-meta">{wp.badge}</span>
          </button>
        {/each}
        {#each results.starHits as s}
          <button
            type="button"
            class="search-item"
            onclick={() => {
              onSelectStar(s);
              onClose();
            }}
          >
            <span>{s.name}</span>
            <span class="si-meta">{s.dist_pc.toFixed(1)} pc · {s.spectral} · G={s.g_mag.toFixed(1)}</span>
          </button>
        {/each}
        {#each results.galHits as g}
          <button
            type="button"
            class="search-item"
            onclick={() => {
              onSelectGalaxy(g);
              onClose();
            }}
          >
            <span>SPARC Galaxy {g.name}</span>
            <span class="si-meta">{g.dist_mpc.toFixed(1)} Mpc · V_flat={g.vflat_kms.toFixed(0)} km/s</span>
          </button>
        {/each}
      </div>
    </div>
  </div>
{/if}


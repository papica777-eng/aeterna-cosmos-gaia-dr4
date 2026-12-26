<script lang="ts">
  import type { CatalogManifest } from '../engine/gaiaLoader';

  let { manifest, caption }: { manifest: CatalogManifest | null; caption: string } = $props();
  let canvasEl: HTMLCanvasElement | undefined = $state();

  $effect(() => {
    if (!canvasEl || !manifest || !manifest.hr_grid.length) return;
    const ctx = canvasEl.getContext('2d');
    if (!ctx) return;

    const N = manifest.hr_grid_size;
    const W = canvasEl.width;
    const H = canvasEl.height;
    ctx.fillStyle = '#03060f';
    ctx.fillRect(0, 0, W, H);

    let maxLog = 1;
    for (let i = 0; i < manifest.hr_grid.length; i++) {
      const v = manifest.hr_grid[i];
      if (v > 0) maxLog = Math.max(maxLog, Math.log1p(v));
    }

    const cw = W / N;
    const ch = H / N;
    for (let gy = 0; gy < N; gy++) {
      for (let gx = 0; gx < N; gx++) {
        const count = manifest.hr_grid[gy * N + gx];
        if (count === 0) continue;
        const norm = Math.log1p(count) / maxLog;
        const t = gx / N;
        const r = Math.round(t < 0.35 ? 120 + t * 380 : 255);
        const g = Math.round(t < 0.35 ? 185 + t * 180 : 250 - (t - 0.35) * 230);
        const b = Math.round(t < 0.4 ? 255 - t * 120 : Math.max(50, 210 - (t - 0.4) * 280));
        ctx.fillStyle = `rgba(${r},${g},${b},${0.16 + norm * 0.84})`;
        ctx.fillRect(gx * cw, gy * ch, cw + 0.6, ch + 0.6);
      }
    }

    // Subtle scientific labels
    ctx.font = '600 9px "JetBrains Mono", monospace';
    ctx.fillStyle = 'rgba(232, 193, 112, 0.85)';
    ctx.fillText('Red Giants', W * 0.56, H * 0.24);
    ctx.fillStyle = 'rgba(138, 180, 255, 0.85)';
    ctx.fillText('Main Sequence', W * 0.14, H * 0.45);
    ctx.fillStyle = 'rgba(200, 225, 255, 0.8)';
    ctx.fillText('White Dwarfs', W * 0.08, H * 0.86);
  });
</script>

<div class="hr-canvas-wrap">
  <canvas bind:this={canvasEl} width="280" height="168"></canvas>
  <div class="hr-caption">{caption}</div>
</div>


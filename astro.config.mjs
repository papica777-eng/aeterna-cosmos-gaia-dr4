import { defineConfig } from 'astro/config';
import svelte, { vitePreprocess } from '@astrojs/svelte';

export default defineConfig({
  site: 'https://papica777-eng.github.io',
  base: '/aeterna-cosmos-gaia-dr4',
  output: 'static',
  trailingSlash: 'ignore',
  integrations: [
    svelte({ preprocess: vitePreprocess() }),
  ],
  build: {
    assets: '_astro',
  },
  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          api: 'modern-compiler',
        },
      },
    },
  },
});


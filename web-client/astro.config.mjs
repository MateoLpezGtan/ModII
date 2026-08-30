import { defineConfig } from 'astro/config';
import path from 'path';

import svelte from '@astrojs/svelte';

export default defineConfig({
  vite: {
    resolve: {
      alias: {
        '@': path.resolve('./src')
      }
    }
  },

  integrations: [svelte()],
});
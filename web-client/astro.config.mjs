import { defineConfig } from 'astro/config';
import path from 'path';

import svelte from '@astrojs/svelte';

import node from '@astrojs/node';

export default defineConfig({
  vite: {
    resolve: {
      alias: {
        '@': path.resolve('./src')
      }
    }
  },

  integrations: [svelte()],

  adapter: node({
    mode: 'standalone',
  }),
});
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import svelte from '@astrojs/svelte';
import tailwind from '@astrojs/tailwind';

// https://astro.build/config
export default defineConfig({
  site: 'https://quickminitools.com',
  integrations: [
    react(),
    svelte(),
    tailwind({
      config: {
        content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
        plugins: [],
        daisyui: {
          themes: ['light'],
        },
      },
    }),
  ],
  vite: {
    resolve: {
      alias: {
        '@': '/src',
      },
    },
    ssr: {
      external: ['net-ping', 'dns', 'geoip-lite', 'ping', 'public-ip', 'whois-json'],
    },
  },
  output: 'static',
}); 
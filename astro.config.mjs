import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

export default defineConfig({
  site: 'https://icontree.cosmoscope.workers.dev',
  output: 'static',
  integrations: [react()],
  server: { port: 4321 },
});

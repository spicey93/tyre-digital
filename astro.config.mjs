import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://tyre.digital',
  compressHTML: true,
  build: {
    inlineStylesheets: 'auto',
  },
});

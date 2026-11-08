import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://lipadaviation.com',
  trailingSlash: 'always',
  build: { format: 'directory' },
});

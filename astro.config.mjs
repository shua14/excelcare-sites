import { defineConfig } from 'astro/config';

import cloudflare from "@astrojs/cloudflare";

export default defineConfig({
  site: 'https://excelcarewayne.com',
  trailingSlash: 'always',
  adapter: cloudflare()
});
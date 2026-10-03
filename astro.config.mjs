// @ts-check
import { defineConfig } from 'astro/config';

// SITE_URL / BASE_PATH are set by the GitHub Pages workflow.
// Deployed as the user site (smailerthegoat.github.io) the base is "/";
// deployed from a project repo (e.g. /portfolio) the base is "/portfolio".
export default defineConfig({
  site: process.env.SITE_URL ?? 'https://smailerthegoat.github.io',
  base: process.env.BASE_PATH ?? '/',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});

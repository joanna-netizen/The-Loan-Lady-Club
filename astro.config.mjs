// @ts-check
import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://loanladyclub.com',
  output: 'static',
  // One address per page, no trailing slash. Matches canonicals, RSS, llms.txt and internal links.
  trailingSlash: 'never',
  integrations: [tailwind(), sitemap()],
  // Old WordPress URLs are permanent (308) redirects in vercel.json, not meta-refresh pages.
});
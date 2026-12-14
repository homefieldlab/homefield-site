import { defineConfig } from 'astro/config';

// Static site. build.format 'file' writes how-we-work.html (not how-we-work/index.html),
// which matches the existing URLs together with Vercel's cleanUrls.
export default defineConfig({
  site: 'https://homefieldlab.com',
  output: 'static',
  build: { format: 'file' },
  trailingSlash: 'never',
  // The old How we work page now lives on Services.
  redirects: {
    '/how-we-work': '/work-with-us',
    '/services': '/work-with-us',
    '/about': '/team',
    '/field-notes': '/writing',
    '/field-notes/hidden-cost-of-sports-saas': '/writing/hidden-cost-of-sports-saas',
    // The skill's README points here.
    '/skills/roster-social-check': '/resources/keep-roster-accounts-straight/guide',
  },
});

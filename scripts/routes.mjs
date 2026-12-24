// Shared route data for build-time tooling (prerender + sitemap).
// The city list is parsed out of src/lib/cities.ts so there is exactly one
// source of truth for the 100 cities — this file never duplicates it.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

export function getCitySlugs() {
  const src = fs.readFileSync(path.join(repoRoot, 'src/lib/cities.ts'), 'utf8');
  const match = src.match(/export const cities = \[([\s\S]*?)\];/);
  if (!match) {
    throw new Error('routes.mjs: could not parse the cities array from src/lib/cities.ts');
  }
  const names = [...match[1].matchAll(/"([^"]+)"/g)].map((m) => m[1]);
  if (names.length === 0) {
    throw new Error('routes.mjs: no cities parsed from src/lib/cities.ts');
  }
  return names.map((name) => name.toLowerCase().replace(/\s+/g, '-'));
}

// Canonical service hub slugs. The duplicate courts hub
// (/athletic-courts-and-sports-facilities) is intentionally excluded: it
// 301-redirects to /sports-courts via vercel.json.
export const HUB_SERVICES = [
  'residential-fencing',
  'commercial-fencing',
  'sports-courts',
  'access-control',
  'automatic-gates',
];

// The sitemap route set (matches the URL inventory the site has always
// published: home, near-me, 5 hubs, 100 cities, 500 city x service),
// plus the guides added by the SEO queue (batch 1, Nov 30, 2026;
// batch 2, Dec 1, 2026).
const GUIDE_ROUTES = ['/guides/fence-repair-cost', '/guides/vinyl-fence-cost', '/guides/wood-fence-cost', '/guides/chain-link-fence-cost', '/guides/aluminum-fence-cost', '/guides/metal-fence-cost', '/guides/privacy-fence-cost', '/guides/cedar-fence-cost', '/guides/iron-fence-cost', '/guides/fence-installation-cost', '/guides/how-to-stain-a-fence', '/guides/repair-or-replace-fence', '/guides/how-often-stain-cedar-fence-texas', '/guides/cedar-vs-pine-fence', '/guides/texas-pool-fence-code', '/guides/gate-installation-cost', '/guides/fence-removal-cost', '/guides/fence-permits-dfw', '/guides/ranch-farm-fencing'];

// City x service pages that are not part of the 5 hub services cross
// product: the repair city pages from the SEO queue (batch 2, Dec 1,
// 2026). Each is an explicit app route; listing it here is what gets it
// prerendered and into the sitemap.
const EXTRA_CITY_SERVICE_ROUTES = ['/north-richland-hills/fence-repair', '/lewisville/fence-repair', '/keller/fence-repair', '/allen/fence-repair', '/red-oak/fence-repair', '/princeton/fence-repair', '/saginaw/fence-repair', '/sanger/fence-repair', '/carrollton/fence-repair', '/argyle/fence-repair', '/colleyville/fence-repair', '/grand-prairie/fence-repair', '/midlothian/fence-repair', '/white-settlement/fence-repair', '/southlake/fence-repair', '/roanoke/fence-repair', '/mesquite/fence-repair', '/royse-city/fence-repair', '/sherman/fence-repair', '/bridgeport/fence-repair', '/rockwall/fence-repair', '/river-oaks/fence-repair', '/denton/fence-repair', '/cleburne/fence-repair', '/prosper/fence-repair', '/aledo/fence-repair', '/benbrook/fence-repair', '/denison/fence-repair', '/seagoville/fence-repair', '/white-settlement/fence-staining', '/everman/fence-staining', '/mckinney/fence-repair', '/farmers-branch/fence-repair', '/waxahachie/fence-repair', '/forney/fence-repair', '/haltom-city/fence-repair', '/garland/fence-repair', '/bedford/fence-repair', '/anna/fence-repair', '/anna/fence-staining', '/fate/fence-repair', '/rowlett/fence-repair', '/decatur/fence-repair', '/grapevine/fence-repair', '/hurst/fence-repair', '/irving/fence-repair', '/granbury/fence-repair', '/plano/fence-repair', '/river-oaks/fence-staining', '/haltom-city/fence-staining', '/kennedale/fence-staining', '/benbrook/fence-staining', '/frisco/fence-repair', '/melissa/fence-staining', '/azle/fence-repair', '/euless/fence-repair', '/burleson/fence-repair', '/crowley/fence-repair', '/crowley/fence-staining', '/seagoville/fence-staining', '/watauga/fence-staining', '/aledo/fence-staining', '/north-richland-hills/fence-staining', '/celina/fence-staining', '/joshua/fence-repair', '/mansfield/fence-repair', '/glenn-heights/fence-repair', '/greenville/fence-repair', '/euless/fence-staining', '/hurst/fence-staining', '/arlington/fence-repair', '/murphy/fence-repair', '/richardson/fence-repair', '/wylie/fence-repair', '/saginaw/fence-staining'];

// Per city fence permit pages (Dec 1, 2026): one page per city on the
// permit guide hub, served by the single parameterized route
// /:city/fence-permits. Listing each path here is what gets it
// prerendered and into the sitemap.
const CITY_PERMIT_ROUTES = ['/allen/fence-permits', '/alvarado/fence-permits', '/anna/fence-permits', '/arlington/fence-permits', '/aubrey/fence-permits', '/azle/fence-permits', '/bedford/fence-permits', '/benbrook/fence-permits', '/carrollton/fence-permits', '/cedar-hill/fence-permits', '/celina/fence-permits', '/cleburne/fence-permits', '/colleyville/fence-permits', '/coppell/fence-permits', '/crowley/fence-permits', '/dallas/fence-permits', '/decatur/fence-permits', '/denton/fence-permits', '/desoto/fence-permits', '/duncanville/fence-permits', '/ennis/fence-permits', '/euless/fence-permits', '/everman/fence-permits', '/fairview/fence-permits', '/farmers-branch/fence-permits', '/flower-mound/fence-permits', '/forest-hill/fence-permits', '/forney/fence-permits', '/frisco/fence-permits', '/garland/fence-permits', '/glenn-heights/fence-permits', '/granbury/fence-permits', '/grand-prairie/fence-permits', '/grapevine/fence-permits', '/greenville/fence-permits', '/haltom-city/fence-permits', '/heath/fence-permits', '/hurst/fence-permits', '/hutchins/fence-permits', '/irving/fence-permits', '/joshua/fence-permits', '/justin/fence-permits', '/kaufman/fence-permits', '/keller/fence-permits', '/lake-dallas/fence-permits', '/lake-worth/fence-permits', '/lancaster/fence-permits', '/lavon/fence-permits', '/lewisville/fence-permits', '/mansfield/fence-permits', '/mesquite/fence-permits', '/midlothian/fence-permits', '/murphy/fence-permits', '/north-richland-hills/fence-permits', '/pilot-point/fence-permits', '/plano/fence-permits', '/princeton/fence-permits', '/prosper/fence-permits', '/richardson/fence-permits', '/richland-hills/fence-permits', '/roanoke/fence-permits', '/rockwall/fence-permits', '/rowlett/fence-permits', '/royse-city/fence-permits', '/saginaw/fence-permits', '/sanger/fence-permits', '/sherman/fence-permits', '/southlake/fence-permits', '/springtown/fence-permits', '/sunnyvale/fence-permits', '/terrell/fence-permits', '/the-colony/fence-permits', '/venus/fence-permits', '/watauga/fence-permits', '/white-settlement/fence-permits', '/wylie/fence-permits', '/houston/fence-permits'];

export function getSitemapRoutes() {
  const cities = getCitySlugs();
  const routes = [
    { path: '/', changefreq: 'monthly', priority: '1.0' },
    { path: '/fence-companies-near-me', changefreq: 'monthly', priority: '0.9' },
    { path: '/security-fencing', changefreq: 'monthly', priority: '0.8' },
    { path: '/fence-calculator', changefreq: 'monthly', priority: '0.9' },
    { path: '/embed', changefreq: 'monthly', priority: '0.6' },
    { path: '/embeds', changefreq: 'monthly', priority: '0.6' },
    { path: '/tools/permit-checker', changefreq: 'monthly', priority: '0.7' },
    { path: '/tools/repair-or-replace', changefreq: 'monthly', priority: '0.7' },
    { path: '/tools/pool-compliance', changefreq: 'monthly', priority: '0.7' },
    { path: '/tools/stain-schedule', changefreq: 'monthly', priority: '0.7' },
  ];
  for (const guide of GUIDE_ROUTES) {
    routes.push({ path: guide, changefreq: 'monthly', priority: '0.8' });
  }
  for (const extra of EXTRA_CITY_SERVICE_ROUTES) {
    routes.push({ path: extra, changefreq: 'monthly', priority: '0.8' });
  }
  for (const permit of CITY_PERMIT_ROUTES) {
    routes.push({ path: permit, changefreq: 'monthly', priority: '0.8' });
  }
  for (const service of HUB_SERVICES) {
    routes.push({ path: `/${service}`, changefreq: 'monthly', priority: '0.8' });
  }
  for (const city of cities) {
    routes.push({ path: `/${city}`, changefreq: 'monthly', priority: '0.8' });
  }
  for (const city of cities) {
    for (const service of HUB_SERVICES) {
      routes.push({ path: `/${city}/${service}`, changefreq: 'monthly', priority: '0.7' });
    }
  }
  return routes;
}

// Everything the prerenderer renders: the sitemap routes plus the two legal
// pages (real routes in the app, linked from the footer, historically not in
// the sitemap) plus the chromeless embed endpoints (in the sitemap only as
// their webmaster and landing pages; the iframe targets themselves stay out)
// plus the cold traffic landing page /lp/estimate (prerendered so it serves
// as fast static HTML, but noindex and never in the sitemap).
export function getPrerenderRoutes() {
  const paths = getSitemapRoutes().map((r) => r.path);
  paths.push('/privacy-policy', '/terms-and-conditions', '/embed/estimate', '/embed/permit-checker', '/embed/repair-or-replace', '/embed/pool-compliance', '/embed/stain-schedule', '/lp/estimate', '/lp/estimate-b');
  return paths;
}

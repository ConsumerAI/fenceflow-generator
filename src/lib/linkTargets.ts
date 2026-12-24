import { cities } from '@/lib/cities';

/**
 * Structural link target inventory for the internal linking guard and the
 * automatic cross-link blocks in SeoPageLayout.
 *
 * Why this exists: the SEO batch pages carry hand authored link lists
 * (linkGroups in src/data/seoBatch*Content.ts). Those lists drift as new
 * batches land: they have pointed at cities that are not part of the site
 * (Addison, Parker, Farmersville), at fence repair and permit pages that
 * were never built for that city, and at a /calculator path that does not
 * exist. Newer pages also never got added to older pages' lists, which is
 * how six fence repair pages ended up with zero inbound links in the
 * Dec 11, 2026 link graph audit.
 *
 * The sets below mirror the route inventory in scripts/routes.mjs (the
 * build time source of truth for what gets prerendered and sitemapped).
 * When a fence repair city or a permit city is added there, add it here
 * too, or the guard will treat links to it as dead.
 */

export const citySlugSet: Set<string> = new Set(
  cities.map((name) => name.toLowerCase().replace(/\s+/g, '-')),
);

/** Hub service slugs and the short labels used in neighbor block anchors. */
export const HUB_SERVICE_LABELS: Record<string, string> = {
  'residential-fencing': 'Residential fencing',
  'commercial-fencing': 'Commercial fencing',
  'sports-courts': 'Sports courts',
  'access-control': 'Access control',
  'automatic-gates': 'Automatic gates',
};

/** Cities that have a dedicated /{city}/fence-repair page (routes.mjs EXTRA_CITY_SERVICE_ROUTES). */
export const REPAIR_CITIES: string[] = [
  'aledo', 'allen', 'anna', 'argyle', 'arlington', 'azle',
  'bedford', 'benbrook', 'bridgeport', 'burleson', 'carrollton', 'cleburne',
  'colleyville', 'crowley', 'decatur', 'denison', 'denton', 'euless',
  'farmers-branch', 'fate', 'forney', 'frisco', 'garland', 'glenn-heights',
  'granbury', 'grand-prairie', 'grapevine', 'greenville', 'haltom-city', 'hurst',
  'irving', 'joshua', 'keller', 'lewisville', 'mansfield', 'mckinney',
  'mesquite', 'midlothian', 'murphy', 'north-richland-hills', 'plano', 'princeton',
  'prosper', 'red-oak', 'richardson', 'river-oaks', 'roanoke', 'rockwall',
  'rowlett', 'royse-city', 'saginaw', 'sanger', 'seagoville', 'sherman',
  'southlake', 'waxahachie', 'white-settlement', 'wylie',
];

export const repairCitySet: Set<string> = new Set(REPAIR_CITIES);

/** Cities that have a dedicated /{city}/fence-staining page (routes.mjs EXTRA_CITY_SERVICE_ROUTES). Completed with the repair list on Dec 16, 2026 at the SEO completion program's final link graph audit: the staining family was missing from this inventory entirely, so the guard dropped every staining link group entry and every staining page sat at zero inbound content links. */
export const STAINING_CITIES: string[] = [
  'aledo', 'anna', 'benbrook', 'celina', 'crowley', 'euless',
  'everman', 'haltom-city', 'hurst', 'kennedale', 'melissa', 'north-richland-hills',
  'river-oaks', 'saginaw', 'seagoville', 'watauga', 'white-settlement',
];

export const stainingCitySet: Set<string> = new Set(STAINING_CITIES);

/** Staining cities whose geographic neighbors include no other staining city. Seagoville is the standing case: no staining page exists in or near southeast Dallas County, so its block falls back to the nearest staining cities. */
export const STAINING_FALLBACK_NEIGHBORS: Record<string, string[]> = {
  'seagoville': ['everman', 'euless'],
};

/** Extra one way staining links for geographic isolates, mirroring REPAIR_EXTRA_LINKS. */
export const STAINING_EXTRA_LINKS: Record<string, string[]> = {
  'euless': ['seagoville'],
  'watauga': ['saginaw'],
};


/** Cities that have a /{city}/fence-permits page (routes.mjs CITY_PERMIT_ROUTES). */
export const PERMIT_CITIES: string[] = [
  'allen', 'alvarado', 'anna', 'arlington', 'aubrey', 'azle', 'bedford',
  'benbrook', 'carrollton', 'cedar-hill', 'celina', 'cleburne', 'colleyville',
  'coppell', 'crowley', 'dallas', 'decatur', 'denton', 'desoto', 'duncanville',
  'ennis', 'euless', 'everman', 'fairview', 'farmers-branch', 'flower-mound',
  'forest-hill', 'forney', 'frisco', 'garland', 'glenn-heights', 'granbury',
  'grand-prairie', 'grapevine', 'greenville', 'haltom-city', 'heath', 'houston', 'hurst',
  'hutchins', 'irving', 'joshua', 'justin', 'kaufman', 'keller', 'lake-dallas',
  'lake-worth', 'lancaster', 'lavon', 'lewisville', 'mansfield', 'mesquite',
  'midlothian', 'murphy', 'north-richland-hills', 'pilot-point', 'plano',
  'princeton', 'prosper', 'richardson', 'richland-hills', 'roanoke', 'rockwall',
  'rowlett', 'royse-city', 'saginaw', 'sanger', 'sherman', 'southlake',
  'springtown', 'sunnyvale', 'terrell', 'the-colony', 'venus', 'watauga',
  'white-settlement', 'wylie',
];

export const permitCitySet: Set<string> = new Set(PERMIT_CITIES);

/**
 * Repair cities whose geographic neighbors (src/data/cityNeighbors.ts)
 * include no other repair city. Their automatic repair block falls back to
 * these nearest repair cities instead, chosen by county and corridor.
 */
export const REPAIR_FALLBACK_NEIGHBORS: Record<string, string[]> = {
  'allen': ['princeton', 'prosper'],
  'bridgeport': ['saginaw', 'aledo'],
  'grand-prairie': ['midlothian', 'mesquite'],
  'mesquite': ['rockwall', 'royse-city'],
  'midlothian': ['red-oak', 'grand-prairie'],
  'prosper': ['princeton', 'allen'],
  'rockwall': ['royse-city', 'mesquite'],
};

/**
 * Extra one way repair links for geographic isolates: the source city's
 * neighbor list is healthy, but the target repair city sits outside every
 * other repair city's neighbor list, so without this it would receive no
 * link from the automatic blocks. Bridgeport is the standing case: its
 * Wise County neighbors have no repair pages.
 */
export const REPAIR_EXTRA_LINKS: Record<string, string[]> = {
  'saginaw': ['bridgeport'],
};

/** The guide family (routes.mjs GUIDE_ROUTES) with short index labels. */
export const GUIDE_INDEX: { slug: string; label: string }[] = [
  { slug: 'guides/fence-repair-cost', label: 'Fence repair cost' },
  { slug: 'guides/vinyl-fence-cost', label: 'Vinyl fence cost' },
  { slug: 'guides/wood-fence-cost', label: 'Wood fence cost' },
  { slug: 'guides/chain-link-fence-cost', label: 'Chain link fence cost' },
  { slug: 'guides/aluminum-fence-cost', label: 'Aluminum fence cost' },
  { slug: 'guides/metal-fence-cost', label: 'Metal fence cost' },
  { slug: 'guides/privacy-fence-cost', label: 'Privacy fence cost' },
  { slug: 'guides/cedar-fence-cost', label: 'Cedar fence cost' },
  { slug: 'guides/iron-fence-cost', label: 'Iron fence cost' },
  { slug: 'guides/fence-installation-cost', label: 'Fence installation cost' },
  { slug: 'guides/how-to-stain-a-fence', label: 'How to stain a fence' },
  { slug: 'guides/repair-or-replace-fence', label: 'Repair or replace a fence' },
  { slug: 'guides/how-often-stain-cedar-fence-texas', label: 'How often to stain a cedar fence' },
  { slug: 'guides/cedar-vs-pine-fence', label: 'Cedar vs pine fence' },
  { slug: 'guides/texas-pool-fence-code', label: 'Texas pool fence code' },
  { slug: 'guides/gate-installation-cost', label: 'Gate installation cost' },
  { slug: 'guides/fence-removal-cost', label: 'Fence removal cost' },
  { slug: 'guides/fence-permits-dfw', label: 'Fence permits in DFW' },
  { slug: 'guides/ranch-farm-fencing', label: 'Ranch and farm fencing' },
];

/**
 * The free tools family (routes.mjs TOOL routes, AppRoutes /tools/*).
 * Until Dec 11, 2026 nothing structural linked to the tools pages: each
 * carried only 2 to 3 inbound content links, all from the embeds pages
 * and one sibling cross reference, so the audit flagged them as the
 * weakest linked indexable pages on the site. SeoPageLayout now renders
 * a tool card for the pages whose readers the tool directly serves,
 * driven by this inventory: every city permit page and the permit guide
 * point at the permit checker (the checker runs on the same compiled
 * city rules), every city repair page and the repair guides point at
 * the repair or replace checker, the pool code guide points at the pool
 * compliance checker, and the two stain guides point at the stain
 * schedule calculator. Card text is condensed from each tool page's own
 * meta description, so the cards state only what the tools state.
 */
export interface ToolLink {
  href: string;
  label: string;
  text: string;
}

export const PERMIT_CHECKER_LINK: ToolLink = {
  href: '/tools/permit-checker',
  label: 'Fence permit checker',
  text: 'Pick your city, the kind of fence work, and the height, and get the permit answer from the city\u2019s own published rules.',
};

export const REPAIR_REPLACE_LINK: ToolLink = {
  href: '/tools/repair-or-replace',
  label: 'Repair or replace checker',
  text: 'Six questions about your fence\u2019s condition, and you get a repair, replace, or repair now verdict with the reasoning shown.',
};

export const POOL_COMPLIANCE_LINK: ToolLink = {
  href: '/tools/pool-compliance',
  label: 'Pool fence compliance checker',
  text: 'Answer for your pool and get a plain language readout against the Texas pool barrier rules: height, openings, gates, and latch placement.',
};

export const STAIN_SCHEDULE_LINK: ToolLink = {
  href: '/tools/stain-schedule',
  label: 'Stain schedule calculator',
  text: 'Your wood, finish, sun exposure, and last stain date go in; your restain window and the reasons behind it come out.',
};

/** Every free tool, for the cross link strip on the tools pages. */
export const TOOL_INDEX: ToolLink[] = [
  PERMIT_CHECKER_LINK,
  REPAIR_REPLACE_LINK,
  POOL_COMPLIANCE_LINK,
  STAIN_SCHEDULE_LINK,
];

/** Guide pages with a directly matching tool (exact slug matches). */
export const GUIDE_TOOL_LINKS: Record<string, ToolLink> = {
  'guides/fence-permits-dfw': PERMIT_CHECKER_LINK,
  'guides/repair-or-replace-fence': REPAIR_REPLACE_LINK,
  'guides/fence-repair-cost': REPAIR_REPLACE_LINK,
  'guides/texas-pool-fence-code': POOL_COMPLIANCE_LINK,
  'guides/how-to-stain-a-fence': STAIN_SCHEDULE_LINK,
  'guides/how-often-stain-cedar-fence-texas': STAIN_SCHEDULE_LINK,
};

/**
 * The tool a SeoPageLayout page should card, or null. City permit pages
 * (slug {city}/fence-permits) and city repair pages ({city}/fence-repair)
 * match by suffix; guides match the exact map above. The hrefs are this
 * inventory's own constants (they mirror routes.mjs), so they are not
 * passed through sanitizeHref, which only validates city and hub shapes.
 */
export function toolLinkForPage(slug: string): ToolLink | null {
  if (GUIDE_TOOL_LINKS[slug]) return GUIDE_TOOL_LINKS[slug];
  if (slug.endsWith('/fence-permits')) return PERMIT_CHECKER_LINK;
  if (slug.endsWith('/fence-repair')) return REPAIR_REPLACE_LINK;
  return null;
}

/**
 * Validate a structural link target (linkGroups entries and links blocks).
 * Returns the href to render, a corrected href where the intent is obvious
 * (/calculator is the fence calculator's old alias), or null when the
 * target provably does not exist and the entry should be dropped.
 *
 * Only the patterns the inventory can prove are checked: city hubs, city
 * service pages, fence repair pages and permit pages. Every other href
 * (guides, hubs, tools, root pages) passes through untouched, as does all
 * body copy, which never goes through this function.
 */
/** Single segment root routes that are not city hubs (from src/AppRoutes.tsx). */
export const ROOT_SLUGS: Set<string> = new Set([
  'residential-fencing', 'commercial-fencing', 'sports-courts',
  'access-control', 'automatic-gates', 'athletic-courts-and-sports-facilities',
  'commercial-security-fencing', 'security-fencing', 'fence-types', 'residential-fence-styles',
  'fence-calculator', 'fence-companies-near-me', 'embed', 'embeds',
  'privacy-policy', 'terms-and-conditions', 'about-us',
]);

export function sanitizeHref(href: string): string | null {
  if (!href.startsWith('/')) return href;
  if (href === '/calculator') return '/fence-calculator';
  const parts = href.split('/').filter(Boolean);
  if (parts.length === 1) {
    // A single segment link is a city hub or a root page. Anything else
    // (Addison, Farmersville, Blue Mound: real DFW towns, but not cities
    // this site serves) is a dead target and gets dropped.
    return citySlugSet.has(parts[0]) || ROOT_SLUGS.has(parts[0]) ? href : null;
  }
  if (parts.length === 2) {
    const [city, second] = parts;
    if (!citySlugSet.has(city)) return null;
    if (second === 'fence-repair') return repairCitySet.has(city) ? href : null;
    if (second === 'fence-staining') return stainingCitySet.has(city) ? href : null;
    if (second === 'fence-permits') return permitCitySet.has(city) ? href : null;
    if (second in HUB_SERVICE_LABELS) return href;
    return null;
  }
  return href;
}

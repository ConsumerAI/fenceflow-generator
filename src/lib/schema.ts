/**
 * Claims-safe structured data generator.
 *
 * Implements ~/workspace/fence-rebuild/seo/schema-spec.md.
 * Governing source: the claims register
 * (~/workspace/fence-rebuild/samples-v5/claims-to-verify.md). If this file
 * and the register disagree, the register wins and this file gets edited.
 *
 * Core rule: schema may only state a fact that (1) is visible in the page
 * copy in substantially the same words, (2) is approved or published in
 * the claims register, and (3) is about this page, this city and this
 * service. Anything else stays out, even if it is probably true.
 *
 * Hard bans enforced here (schema-spec banned list): no price, priceRange
 * or offers (register item 3: pricing lives only in the calculator); no
 * aggregateRating, review or testimonial markup; no fabricated counts
 * (jobs, matches, contractors, cities as a number, years); no superlatives
 * or ranking claims ("#1", "best", "top rated", or invented match branding); no
 * openingHours and no geo unless a real public premises is confirmed in
 * writing; no sameAs that is not a real owned profile; no email or
 * telephone until one is published in visible copy and confirmed as a
 * monitored contact; no "paid by the contractors, not by you" (item 14,
 * activation pending); no plural competing-bid language and no Fences
 * Texas confirmation call (removed claims register, Nov 24, 2026).
 */

export const SITE_URL = 'https://fencestexas.com';
export const BUSINESS_ID = 'https://fencestexas.com/#business';

/**
 * The 100 cities with rebuilt pages live on Nov 30, 2026 (waves 1, 2 and
 * 3). Register item 17 (coverage by ZIP and job type) is still open,
 * so the business areaServed claims only these cities, stated as a list,
 * never as a count. Do not add the other sitemap cities until their pages
 * are rebuilt and live.
 */
export const AREA_SERVED_CITIES = [
  // Wave 1
  'Dallas', 'Sherman', 'Fort Worth', 'Arlington', 'Plano', 'Frisco',
  'McKinney', 'Grapevine', 'Denton', 'Irving', 'Garland', 'Carrollton',
  'Richardson', 'Lewisville', 'Grand Prairie',
  // Wave 2
  'Allen', 'Anna', 'Bedford', 'Burleson', 'Cedar Hill', 'Celina',
  'Cleburne', 'Colleyville', 'Coppell', 'DeSoto', 'Duncanville', 'Euless',
  'Farmers Branch', 'Flower Mound', 'Forney', 'Haltom City', 'Hurst',
  'Keller', 'Lancaster', 'Little Elm', 'Mansfield', 'Mesquite',
  'Midlothian', 'Murphy', 'North Richland Hills', 'Prosper', 'Rockwall',
  'Rowlett', 'Sachse', 'Southlake', 'Terrell', 'The Colony', 'Watauga',
  'Waxahachie', 'Wylie',
  // Wave 3
  'Trophy Club', 'Highland Village', 'Argyle', 'Fairview', 'Melissa',
  'Heath', 'Lucas', 'Corinth', 'Lake Dallas', 'Roanoke', 'Saginaw',
  'Benbrook', 'Aledo', 'Granbury', 'Sunnyvale', 'Richland Hills', 'Fate',
  'Princeton', 'Lavon', 'Royse City', 'Red Oak', 'Glenn Heights', 'Ennis',
  'Kaufman', 'Greenville', 'Denison', 'Gainesville', 'Decatur', 'Azle',
  'Crowley', 'Everman', 'Forest Hill', 'White Settlement', 'Lake Worth',
  'Aubrey', 'Pilot Point', 'Ponder', 'Justin', 'Sanger', 'Bridgeport',
  'Rhome', 'Springtown', 'Alvarado', 'Joshua', 'Keene', 'Kennedale',
  'Hutchins', 'Seagoville', 'Venus', 'River Oaks',
];

/**
 * The Fences Texas Facebook Page, created Nov 30, 2026 and owned by the
 * Consumer AI business portfolio. A real owned profile, so it passes the
 * sameAs gate in the header rules.
 */
export const FACEBOOK_PAGE_URL =
  'https://www.facebook.com/profile.php?id=61597183166646';

/**
 * The public contact email, published in visible copy sitewide (navbar
 * and footer Email Us buttons, live Nov 30, 2026) and a monitored inbox.
 * That is the header rule for putting an email in schema, and it is now
 * met. No telephone is published anywhere, so none is marked up.
 */
export const PUBLIC_EMAIL = 'team@fencestexas.com';

export interface SchemaNode {
  '@type': string;
  [key: string]: unknown;
}

export function cityNode(name: string): SchemaNode {
  return {
    '@type': 'City',
    name,
    address: {
      '@type': 'PostalAddress',
      addressRegion: 'TX',
      addressCountry: 'US',
    },
  };
}

export function areaServedCities(): SchemaNode[] {
  return AREA_SERVED_CITIES.map(cityNode);
}

/**
 * The single business node for every page, referenced by @id.
 * Type: LocalBusiness (schema-spec entity model choice, used site wide).
 * Description must be a plain factual sentence taken from the page copy.
 */
export function businessNode(description: string): SchemaNode {
  return {
    '@type': 'LocalBusiness',
    '@id': BUSINESS_ID,
    name: 'Fences Texas',
    url: `${SITE_URL}/`,
    description,
    email: PUBLIC_EMAIL,
    sameAs: [FACEBOOK_PAGE_URL],
    contactPoint: {
      '@type': 'ContactPoint',
      email: PUBLIC_EMAIL,
      contactType: 'customer service',
      areaServed: 'US-TX',
      availableLanguage: 'English',
    },
    areaServed: areaServedCities(),
  };
}

export function webSiteNode(): SchemaNode {
  return {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: 'Fences Texas',
    publisher: { '@id': BUSINESS_ID },
  };
}

export function webPageNode(url: string, name: string): SchemaNode {
  return {
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name,
    isPartOf: { '@id': BUSINESS_ID },
  };
}

export interface ServiceNodeOptions {
  /** Canonical page URL, used to build the node @id. */
  pageUrl: string;
  /** Service name exactly as it appears on the page or hub. */
  name: string;
  /** One or two sentences copied or closely condensed from visible copy. */
  description: string;
  /** Single city for a city page; omit for the full 50 city list. */
  cityName?: string;
  /** Fragment for the node @id when a page carries more than one Service. */
  idSuffix?: string;
}

export function serviceNode(opts: ServiceNodeOptions): SchemaNode {
  return {
    '@type': 'Service',
    '@id': `${opts.pageUrl}#${opts.idSuffix ?? 'service'}`,
    name: opts.name,
    serviceType: opts.name,
    provider: { '@id': BUSINESS_ID },
    areaServed: opts.cityName ? cityNode(opts.cityName) : areaServedCities(),
    description: opts.description,
  };
}

/**
 * Strip the lightweight markdown emphasis used in the content data files
 * and normalise whitespace, so schema text matches the rendered visible
 * text (schema-spec FAQ mirror rule: verbatim, formatting stripped only).
 */
export function plainText(text: string): string {
  return text
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

export interface FaqItem {
  q: string;
  a: string;
}

/**
 * FAQPage node generated from the same data object that renders the
 * visible FAQ section (mirror rule). Never hand write FAQ schema.
 */
export function faqPageNode(pageUrl: string, faqs: FaqItem[]): SchemaNode {
  return {
    '@type': 'FAQPage',
    '@id': `${pageUrl}#faq`,
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: plainText(faq.q),
      acceptedAnswer: {
        '@type': 'Answer',
        text: plainText(faq.a),
      },
    })),
  };
}

export interface ArticleNodeOptions {
  /** Canonical page URL, used to build the node @id. */
  pageUrl: string;
  /** The article H1, plain text. */
  headline: string;
  /** The page meta description. */
  description: string;
  /**
   * ISO publication date, taken from the batch record in the content
   * file header (the date the page's copy shipped). Never estimated.
   */
  datePublished: string;
  /** ISO date the article copy was last reviewed; equals the publish
   *  date until a recorded review pass changes the copy. */
  dateModified: string;
}

/**
 * Article node for the guide pages. Author is the Fences Texas
 * organization (the guides are unsigned house content; no individual
 * author is claimed), publisher is the business node. Dates come from
 * the content files' batch records, never from the render date.
 */
export function articleNode(opts: ArticleNodeOptions): SchemaNode {
  return {
    '@type': 'Article',
    '@id': `${opts.pageUrl}#article`,
    headline: opts.headline,
    description: opts.description,
    url: opts.pageUrl,
    mainEntityOfPage: { '@id': `${opts.pageUrl}#webpage` },
    author: {
      '@type': 'Organization',
      name: 'Fences Texas',
      url: `${SITE_URL}/`,
    },
    publisher: { '@id': BUSINESS_ID },
    datePublished: opts.datePublished,
    dateModified: opts.dateModified,
  };
}

export function buildGraph(nodes: SchemaNode[]): string {
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': nodes,
  });
}

/**
 * Service descriptions copied verbatim from the visible ServiceCard copy
 * in src/pages/[service].tsx, so schema states only what the page states.
 */
export const SERVICE_DESCRIPTIONS: Record<string, string> = {
  'Residential Fencing':
    'Beautiful, durable fencing solutions for homes across DFW, enhancing privacy, security, and property value.',
  'Commercial Fencing':
    'Secure, professional fencing for businesses, industrial sites, and commercial properties throughout the metroplex.',
  'Athletic Courts and Sports Facilities':
    'Specialized fencing for tennis courts, basketball courts, and other recreational areas with durability in mind.',
  'Access Control':
    'Custom gate solutions for controlled entry points, enhancing security while adding aesthetic appeal.',
  'Automatic Gates':
    'Sophisticated automated gate systems for convenient access control with remote operation and smart features.',
};

/** Canonical hub path for each published service. */
export const SERVICE_HUB_PATHS: Record<string, string> = {
  'Residential Fencing': '/residential-fencing',
  'Commercial Fencing': '/commercial-fencing',
  'Athletic Courts and Sports Facilities': '/sports-courts',
  'Access Control': '/access-control',
  'Automatic Gates': '/automatic-gates',
};

export const BUSINESS_DESCRIPTION_DFW =
  'Fences Texas connects Dallas Fort Worth homeowners with a local fence contractor.';

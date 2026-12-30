import { arabicLocationInventory } from '../src/utils/arabicLocationRoutes';
// File: app/frontend/scripts/generate-nav-data.ts
//
// WHY THIS EXISTS:
// src/data/graph.ts is a single large knowledge graph containing services,
// FAQs, blog/guide entities, locations, and case studies. Header/Footer render
// on every route, so importing the entire graph into the navigation bundle is
// unnecessarily expensive.
//
// This build-time projection keeps graph.ts as the source of truth while
// exporting only the small fields the global navigation actually needs.
import fs from 'fs';
import { REPAIR_EXPANSION } from '../src/data/repairExpansion';
import path from 'path';
import { fileURLToPath } from 'url';
import { KCROC_GRAPH } from '../src/data/graph';
import { BLOG_POSTS } from '../src/constants/blogPosts';
import { getContentRoute } from '../src/constants/routes';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const outPath = path.resolve(__dirname, '../src/data/navGraph.generated.ts');

type NavEntitySource = {
  id: string;
  slug?: string;
  title?: string;
  name?: string;
  description?: string;
  iconKey?: string;
  popular?: boolean;
  warranty?: { noFixNoFee?: boolean };
  coreFeatures?: unknown[];
  pricing?: unknown;
};

type ContentEntry = {
  id: string;
  slug: string;
  title: string;
  description: string;
  iconKey: string;
  date: string;
  primaryKeyword: string;
};

const slimEntity = (e: NavEntitySource) => ({
  id: e.id,
  slug: e.slug ?? '',
  title: e.title ?? e.name ?? 'Unknown',
  description: e.description ?? '',
  iconKey: e.iconKey ?? '',
  popular: !!e.popular,
  noFixNoFee: !!e.warranty?.noFixNoFee,
  hasManyFeatures: (e.coreFeatures?.length ?? 0) > 3,
  hasPricing: !!e.pricing,
});

const slimCaseStudy = (e: NavEntitySource) => ({
  id: e.id,
  slug: e.slug ?? '',
  title: e.title ?? 'Unknown',
  description: e.description ?? '',
});

const slimLocation = (e: NavEntitySource & { navigationPriority?: number }) => ({
  id: e.id,
  slug: e.slug ?? '',
  title: e.title ?? e.name ?? 'Unknown',
  navigationPriority: e.navigationPriority ?? 0,
});

const iconForContent = (slug: string): string => {
  const normalized = slug.toLowerCase();
  if (normalized.includes('gaming') || normalized.includes('gamebar')) return 'gaming';
  if (normalized.includes('overheat') || normalized.includes('thermal') || normalized.includes('temperature')) return 'cpu';
  if (normalized.includes('battery')) return 'battery';
  if (normalized.includes('bios') || normalized.includes('cpu') || normalized.includes('amd') || normalized.includes('intel')) return 'cpu';
  if (normalized.includes('screen') || normalized.includes('display')) return 'monitor';
  if (normalized.includes('windows')) return 'shield';
  if (normalized.includes('ram') || normalized.includes('ssd') || normalized.includes('upgrade')) return 'hard-drive';
  return 'laptop';
};

const normalizePath = (route: string): string => {
  const withLeadingSlash = route.startsWith('/') ? route : `/${route}`;
  if (withLeadingSlash === '/') return withLeadingSlash;
  return withLeadingSlash.replace(/\/+$/, '');
};

const contentEntries = new Map<string, ContentEntry>();

// BLOG_POSTS is the canonical content inventory for posts and guide-style
// posts. Arabic counterparts are first-class menu entries rather than being
// swapped only after a visitor is already on an Arabic URL.
for (const post of BLOG_POSTS.filter((p) => !p.redirectTo)) {
  const route = normalizePath(getContentRoute(post.slug, post.contentType ?? 'blog'));
  const baseEntry: ContentEntry = {
    id: post.id,
    slug: route.slice(1),
    title: post.title,
    description: post.description ?? post.excerpt,
    iconKey: iconForContent(route),
    date: post.date,
    primaryKeyword: post.tags?.[0] ?? post.category,
  };
  contentEntries.set(route, baseEntry);

  if (post.arabicSlug) {
    const arabicRoute = normalizePath(getContentRoute(post.arabicSlug, post.contentType ?? 'blog'));
    const graphPage = (KCROC_GRAPH.pages ?? []).find((page) => normalizePath(page.slug) === arabicRoute);
    contentEntries.set(arabicRoute, graphPage ? {
      id: graphPage.id,
      slug: arabicRoute.slice(1),
      title: graphPage.title,
      description: graphPage.description,
      iconKey: iconForContent(arabicRoute),
      date: graphPage.seo.lastModified ?? post.date,
      primaryKeyword: graphPage.title.toLowerCase(),
    } : {
      ...baseEntry,
      id: `${post.id}-ar`,
      slug: arabicRoute.slice(1),
      title: `${post.title} (العربية)`,
      description: post.excerpt,
      primaryKeyword: `${post.tags?.[0] ?? post.category} ar`,
    });
  }
}

// Any first-class WebPage blog/guide entities not represented in BLOG_POSTS
// are added too. This makes the generated menu robust for custom-rendered
// article pages and prevents content from being silently absent from nav.
for (const page of KCROC_GRAPH.pages ?? []) {
  const pathName = normalizePath(page.slug ?? '');
  if (!pathName.startsWith('/blog/') && !pathName.startsWith('/guides/')) continue;
  if (contentEntries.has(pathName)) continue;

  contentEntries.set(pathName, {
    id: page.id,
    slug: pathName.slice(1),
    title: page.title,
    description: page.description,
    iconKey: iconForContent(pathName),
    date: page.seo.lastModified ?? '',
    primaryKeyword: page.title.toLowerCase(),
  });
}

const blogEntries = [...contentEntries.values()]
  .filter((entry) => entry.slug.startsWith('blog/'))
  .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));

const guideEntries = [...contentEntries.values()]
  .filter((entry) => entry.slug.startsWith('guides/'))
  .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));

const newsEntries = [...contentEntries.values()]
  .filter((entry) => entry.slug.startsWith('news/'))
  .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));

// Include the specialist standard-laptop thermal page in the existing generated
// footer service group, sourced from the central routable graph. No hand-edited
// navGraph.generated.ts, no extra standalone page, no gaming-intent overlap.
const everydayThermalRoute = KCROC_GRAPH.routableEntities.find(
  entity => entity.id === 'srv-laptop-thermal-service' && entity.isActive
);
const existingFooterServices = KCROC_GRAPH.footer?.links.services ?? [];
const footerServices = everydayThermalRoute && !existingFooterServices.some(
  link => link.path === '/' + everydayThermalRoute.slug
) ? [
  ...existingFooterServices.slice(0, 4),
  { label: everydayThermalRoute.title, path: '/' + everydayThermalRoute.slug },
  ...existingFooterServices.slice(4)
] : existingFooterServices;

const navData = {
  // The Business entity itself is small (~600 bytes) — Header/Footer need
  // most of its fields (phone, logo, socials, address, rating, hours), so it
  // is included wholesale rather than field-by-field.
  business: KCROC_GRAPH.business ?? null,
  footer: KCROC_GRAPH.footer?.links ? { ...KCROC_GRAPH.footer.links, services: footerServices } : null,
  trustBadges: (KCROC_GRAPH.trustBadges ?? []).map((b) => ({
    id: b.id,
    title: b.title,
    iconKey: b.iconKey,
  })),
  services: (KCROC_GRAPH.services ?? []).map(slimEntity),
  brands: (KCROC_GRAPH.brands ?? []).map(brand => ({ ...slimEntity(brand), brandName: brand.brandName })),
  repairSlugs: REPAIR_EXPANSION.map(service => service.slug),
  editorialIntents: KCROC_GRAPH.routableEntities.flatMap(entity => {
    const route = entity.seo?.canonicalUrl?.replace(/^https?:\/\/[^/]+/, '').replace(/\/$/, '');
    return route && /^\/(blog|guides)\//.test(route) ? [{ route, title: entity.title }] : [];
  }),
  problems: (KCROC_GRAPH.problems ?? []).map(slimEntity),
  caseStudies: (KCROC_GRAPH.caseStudies ?? []).map(slimCaseStudy),
  // Keep retired location entities out of the header count and dropdown.
  locations: (KCROC_GRAPH.locations ?? []).filter((location) => location.isActive !== false).map(slimLocation),
  blogEntries,
  guideEntries,
  newsEntries,
};

const banner = `// File: app/frontend/src/data/navGraph.generated.ts
// 🚀 AUTO-GENERATED by scripts/generate-nav-data.ts — DO NOT EDIT BY HAND.
// Regenerated automatically on every "dev" and "build" run from graph.ts + blogPosts.ts.
// This is a deliberately slim subset (nav-relevant fields only) so that
// Header/Footer/NavigationCompiler — which render on every route — don't
// pull the full knowledge graph or full rich-content payload into the main entry bundle.
`;

const fileContents = `${banner}
export const NAV_GRAPH = ${JSON.stringify(navData, null, 2)} as const;
`;

fs.writeFileSync(outPath, fileContents, 'utf-8');
console.log(`✅ Generated ${path.relative(process.cwd(), outPath)} (${(fileContents.length / 1024).toFixed(1)} KB)`);

// Index cards need publication metadata, never article bodies or interactive blocks.
const cards = BLOG_POSTS.map(({
  id, slug, title, excerpt, description, image, imageAlt, date, author, category, readTime, isPillar, editorialFormat, clusterParent, redirectTo, contentType,
}) => ({ id, slug, title, excerpt, description, image, imageAlt, date, author, category, readTime, isPillar, editorialFormat, clusterParent, redirectTo, contentType }));
fs.writeFileSync(path.join(__dirname, '../src/data/editorialCards.generated.ts'),
  '// Generated by scripts/generate-nav-data.ts. Do not edit.\n' +
  'import type { BlogPost } from "../constants/blogPosts";\n' +
  'export type EditorialCard = Omit<BlogPost, "content" | "richContent">;\nexport const ALL_CARDS: EditorialCard[] = ' + JSON.stringify(cards, null, 2) +
  ';\nexport const EDITORIAL_CARDS = ALL_CARDS.filter(post => !post.redirectTo);\n');

// Home uses only card fields, selected FAQs and the public workshop details.
// Keep service pages, case histories and unrelated schema out of its JS.
const pages = KCROC_GRAPH.pages
  .filter(page => page.id === 'page-home' || page.id === 'page-ar-home')
  .map(({ id, hero, featuredFAQIds }) => ({ id, hero, featuredFAQIds }));
const faqIds = new Set(pages.flatMap(page => page.featuredFAQIds ?? []));
const home = {
  pages,
  faqs: KCROC_GRAPH.faqs.filter((faq, index) => index < 8 || faqIds.has(faq.id)),
  business: {
    aggregateRating: KCROC_GRAPH.business?.aggregateRating,
  },
  brands: KCROC_GRAPH.brands.map(({ id, slug, title, navigationPriority, brandName }) =>
    ({ id, slug, title, navigationPriority, brandName })),
  services: KCROC_GRAPH.services.map(({ id, isActive, slug, title, description, shortDescription, pricing, contentImages }) =>
    ({ id, isActive, slug, title, description, shortDescription, pricing, contentImages })),
  processes: KCROC_GRAPH.processes,
  trustBadges: KCROC_GRAPH.trustBadges,
  stats: KCROC_GRAPH.stats,
  serviceAreas: KCROC_GRAPH.locations.find(location => location.id === 'loc-hawalli')?.serviceAreas ?? [],
  arabicAreas: arabicLocationInventory(),
};
fs.writeFileSync(path.join(__dirname, '../src/data/home.generated.ts'),
  '// Generated by scripts/generate-nav-data.ts. Do not edit.\n' +
  'export const HOME_GRAPH = ' + JSON.stringify(home, null, 2) + ';\n');

// Reviews also appear on location pages, which should not preload the home grid.
fs.writeFileSync(path.join(__dirname, '../src/data/reviews.generated.ts'),
  '// Generated by scripts/generate-nav-data.ts. Do not edit.\n' +
  'export const REVIEWS = ' + JSON.stringify(KCROC_GRAPH.reviews, null, 2) + ';\n');

// Keep legacy pillar routes working without bundling rich article blocks.
const pillars = BLOG_POSTS.map(({ slug, title, description, excerpt, image, content }) =>
  ({ slug, title, description, excerpt, image, content }));
const directory = {
  pages: KCROC_GRAPH.pages
    .filter(page => /^(?:blog|news|guides)\//.test(page.slug) ||
      page.seo.alternates?.['en-KW']?.match(/\/(blog|guides|news)\//) ||
      ['page-news', 'guide-laptop-buying', 'guide-laptop-buying-ar', 'guide-intel-vs-amd'].includes(page.id))
    .map(({ id, slug, isActive, title, description, relatedServiceIds, seo }) => ({
      id, slug, isActive, title, description, relatedServiceIds,
      seo: { canonicalUrl: seo.canonicalUrl, locale: seo.locale, alternates: seo.alternates },
    })),
  services: KCROC_GRAPH.services.map(({ id, slug, title, shortDescription }) =>
    ({ id, slug, title, shortDescription })),
};

// Match the original link order, including ties. Avoid sorting the entire
// dictionary and constructing every pattern for each paragraph at hydration.
const terms = Object.values(KCROC_GRAPH.entities).flatMap(entity => {
  if (!entity.isActive || !('seo' in entity) || !entity.seo?.canonicalUrl) return [];
  const url = entity.seo.canonicalUrl.replace(/^https?:\/\/[^/]+/, '') || '/';
  const phrases = [
    entity.title,
    'primaryKeyword' in entity && entity.primaryKeyword,
    ...('secondaryKeywords' in entity ? entity.secondaryKeywords ?? [] : []),
    ...('synonyms' in entity ? entity.synonyms ?? [] : []),
    ...('aliases' in entity ? entity.aliases ?? [] : []),
  ];
  return phrases.flatMap(value => {
    const phrase = typeof value === 'string' ? value.trim() : '';
    return phrase.length > 3 && !/^services?$/i.test(phrase)
      ? [{ phrase, id: entity.id, url, title: entity.title }] : [];
  });
}).sort((a, b) => b.phrase.length - a.phrase.length);
for (const [filename, name, data] of [
  ['pillarPosts', 'PILLAR_POSTS', pillars],
  ['editorialDirectory', 'EDITORIAL_DIRECTORY', directory],
  ['linkTerms', 'LINK_TERMS', terms],
] as const) {
  fs.writeFileSync(path.join(__dirname, '../src/data/' + filename + '.generated.ts'),
    '// Generated by scripts/generate-nav-data.ts. Do not edit.\n' +
    'export const ' + name + ' = ' + JSON.stringify(data, null, 2) + ';\n');
}

// Compact references for commercial cross-links. Full service copy, location
// cards, diagnostics and FAQs travel only with the route that renders them.
const commercial = {
  arabicAreas: arabicLocationInventory(),
  services: KCROC_GRAPH.services.map(({ id, slug, isActive, title, iconKey, shortDescription, description, estimatedTurnaround, pricing, contentImages }) =>
    ({ id, slug, isActive, title, iconKey, shortDescription, description, estimatedTurnaround, pricing, contentImages })),
  brands: KCROC_GRAPH.brands.map(({ id, slug, title, brandName, officialWebsite, seo, isActive, shortDescription }) =>
    ({ id, slug, title, brandName, officialWebsite, seo, isActive, shortDescription })),
  problems: KCROC_GRAPH.problems.map(({ id, slug, title, shortDescription, isActive, relatedServiceIds }) =>
    ({ id, slug, title, shortDescription, isActive, relatedServiceIds })),
  locations: KCROC_GRAPH.locations.map(({ id, slug, title, seo, isActive, isPhysicalLocation, landmark, coords, serviceAreas, relatedServiceIds, relatedBrandIds, relatedProblemIds, contentImage }) =>
    ({ id, slug, title, seo: { canonicalUrl: seo.canonicalUrl }, isActive, isPhysicalLocation, landmark, coords, serviceAreas, relatedServiceIds, relatedBrandIds, relatedProblemIds, contentImage })),
  pages: KCROC_GRAPH.pages.filter(page => page.slug.startsWith('ar/') || ['computer-repair-kuwait', 'macbook-battery-replacement-kuwait'].includes(page.slug))
    .map(({ id, slug, isActive, title, description, seo }) => ({ id, slug, isActive, title, description,
      seo: { canonicalUrl: seo.canonicalUrl, locale: seo.locale, alternates: seo.alternates } })),
  routableEntities: KCROC_GRAPH.routableEntities.map(({ id, slug, title, isActive }) => ({ id, slug, title, isActive })),
  processes: KCROC_GRAPH.processes,
  usps: KCROC_GRAPH.usps,
  reviews: KCROC_GRAPH.reviews,
};
fs.writeFileSync(path.join(__dirname, '../src/data/commercial.generated.ts'),
  '// Generated by scripts/generate-nav-data.ts. Do not edit.\n' +
  "import { NAV_GRAPH } from './navGraph.generated';\n" +
  'export const COMMERCIAL = { business: NAV_GRAPH.business, trustBadges: NAV_GRAPH.trustBadges, ...' +
  JSON.stringify(commercial, null, 2) + ' };\n');

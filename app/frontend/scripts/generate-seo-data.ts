import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { KCROC_GRAPH } from '../src/data/graph';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const outPath = path.resolve(__dirname, '../src/data/seoGraph.generated.ts');

const base = (e: any) => ({ id: e.id, entityType: e.entityType, isActive: e.isActive, title: e.title, slug: e.slug, seo: e.seo });
const pickFaq = (f: any) => ({ id: f.id, title: f.title, question: f.question, answer: f.answer });

const routableEntities = (KCROC_GRAPH.routableEntities ?? []).map((e: any) => {
  const b = base(e);
  switch (e.entityType) {
    case 'Business':
      return { ...b, legalName: e.legalName, logoUrl: e.logoUrl, telephone: e.telephone, email: e.email, websiteUrl: e.websiteUrl, priceRange: e.priceRange, addressRegion: e.addressRegion, schemaOpeningHours: e.schemaOpeningHours, socialLinks: e.socialLinks };
    case 'Service':
      return { ...b, description: e.description, pricing: e.pricing, commercialAnswers: e.commercialAnswers, faqs: e.faqs };
    case 'Brand':
      return { ...b, brandName: e.brandName, officialWebsite: e.officialWebsite, pricing: e.pricing, commonIssues: e.commonIssues ?? [], faqs: e.faqs };
    case 'Problem':
      return { ...b, description: e.description, intro: e.intro, quickAnswer: e.quickAnswer ?? null, symptom: e.symptom, causes: e.causes ?? [], diagnosticSteps: e.diagnosticSteps ?? [], decisionTree: e.decisionTree ?? [], technicianMethod: e.technicianMethod ?? [], safetyNotes: e.safetyNotes ?? [], kuwaitContext: e.kuwaitContext ?? [], expertNotes: e.expertNotes ?? [], technicalReferences: e.technicalReferences ?? [], relatedResourcePaths: e.relatedResourcePaths ?? [], relatedServiceIds: e.relatedServiceIds ?? [], relatedBrandIds: e.relatedBrandIds ?? [], relatedGuideSlug: e.relatedGuideSlug, coveredBrands: e.coveredBrands ?? [], faqs: e.faqs ?? [], solution: e.solution, doNotDo: e.doNotDo, urgency: e.urgency, emergencySteps: e.emergencySteps ?? [], emergencyCaution: e.emergencyCaution, liquidRiskMatrix: e.liquidRiskMatrix ?? [], contentImages: e.contentImages ?? [], primaryKeyword: e.primaryKeyword, secondaryKeywords: e.secondaryKeywords ?? [], featuredImage: e.featuredImage };
    case 'FAQ':
      return { ...b, answer: e.answer };
    case 'CaseStudy':
      return { ...b, description: e.description, publishDate: e.publishDate, authorId: e.authorId, brandId: e.brandId, serviceIds: e.serviceIds ?? [], problemIds: e.problemIds ?? [], locationId: e.locationId, deviceModel: e.deviceModel, device: e.device, symptom: e.symptom, diagnosis: e.diagnosis, repair: e.repair, outcome: e.outcome, repairDuration: e.repairDuration, timeToRepair: e.timeToRepair, costVsReplacement: e.costVsReplacement, testingPerformed: e.testingPerformed ?? [], location: e.location, featuredImage: e.featuredImage };
    case 'Location':
      return {
        ...b,
        description: e.description,
        isPhysicalLocation: Boolean(e.isPhysicalLocation),
        landmark: e.landmark,
        coords: e.coords,
        serviceAreas: e.serviceAreas ?? [],
        areaPostalCode: e.areaPostalCode,
        areaPostalRegion: e.areaPostalRegion,
        additionalAreaPostalCodes: e.additionalAreaPostalCodes ?? [],
        serviceTypes: e.serviceTypes ?? []
      };
    case 'WebPage':
      return { ...b, description: e.description, featuredFAQIds: e.featuredFAQIds ?? [], articleSection: e.articleSection, authorUrl: e.authorUrl, reviewerUrl: e.reviewerUrl, proficiencyLevel: e.proficiencyLevel, about: e.about ?? [], keywords: e.keywords ?? [], datePublished: e.datePublished, dateModified: e.dateModified };
    default:
      return b;
  }
});

const faqEntities = (KCROC_GRAPH.faqs ?? []).map((f: any) => ({ id: f.id, title: f.title, answer: f.answer }));
const related = {
  services: (KCROC_GRAPH.services ?? []).map((e: any) => ({ id: e.id, title: e.title, description: e.description })),
  brands: (KCROC_GRAPH.brands ?? []).map((e: any) => ({ id: e.id, slug: e.slug, brandName: e.brandName, title: e.title, officialWebsite: e.officialWebsite, seo: e.seo })),
  problems: (KCROC_GRAPH.problems ?? []).map((e: any) => ({ id: e.id, title: e.title })),
  locations: (KCROC_GRAPH.locations ?? []).map((e: any) => ({ id: e.id, title: e.title, landmark: e.landmark, coords: e.coords, serviceAreas: e.serviceAreas ?? [] }))
};

const business = KCROC_GRAPH.business ? {
  websiteUrl: KCROC_GRAPH.business.websiteUrl,
  logoUrl: KCROC_GRAPH.business.logoUrl,
  legalName: KCROC_GRAPH.business.legalName,
  telephone: KCROC_GRAPH.business.telephone,
  email: KCROC_GRAPH.business.email,
  priceRange: KCROC_GRAPH.business.priceRange,
  streetAddress: KCROC_GRAPH.business.streetAddress,
  addressLocality: KCROC_GRAPH.business.addressLocality,
  addressRegion: KCROC_GRAPH.business.addressRegion,
  addressCountry: KCROC_GRAPH.business.addressCountry,
  schemaOpeningHours: KCROC_GRAPH.business.schemaOpeningHours,
  socialLinks: KCROC_GRAPH.business.socialLinks
} : null;

const banner = `// AUTO-GENERATED by scripts/generate-seo-data.ts — DO NOT EDIT BY HAND.\n// Build-time SEO projection of graph.ts. graph.ts remains the source of truth.\n`;
const output = `${banner}\nimport type { SEOProjectionGraph } from '../types/seoProjection';\nexport const SEO_GRAPH = ${JSON.stringify({ routableEntities, faqs: faqEntities, business, related }, null, 2)} as unknown as SEOProjectionGraph;\n`;
fs.writeFileSync(outPath, output, 'utf8');
console.log(`Generated ${path.relative(process.cwd(), outPath)} (${(output.length / 1024).toFixed(1)} KB)`);

// Keep pages that render without KCROC_GRAPH independent of the full graph.
// They only need their own metadata, referenced FAQs and the workshop identity.
function writePageGroup(filename: string, name: string, pageIds: string[]) {
  const ids = new Set(pageIds);
  const standalonePages = routableEntities.filter(page => ids.has(page.id));
  if (standalonePages.length !== ids.size) {
    throw new Error('Missing standalone SEO page. Check the standalone route IDs.');
  }
  const faqIds = new Set(standalonePages.flatMap(page => page.featuredFAQIds ?? []));
  const standalone = {
    routableEntities: standalonePages,
    business,
    faqs: faqEntities.filter(faq => faqIds.has(faq.id)),
    related: { locations: related.locations.filter(location => location.id === 'loc-hawalli'), services: [], brands: [], problems: [] },
  };
  fs.writeFileSync(path.join(__dirname, '../src/data/' + filename + '.generated.ts'),
    banner + "import type { SEOProjectionGraph } from '../types/seoProjection';\n" +
    "import type { WebPageEntity } from '../types/knowledgeGraph';\n" +
    'type StandaloneGraph = Omit<SEOProjectionGraph, "routableEntities"> & { routableEntities: WebPageEntity[] };\n' +
    'export const ' + name + ' = ' + JSON.stringify(standalone, null, 2) + ' satisfies StandaloneGraph;\n');
}

writePageGroup('standaloneSeo', 'STANDALONE_SEO', [
  'page-404', 'page-ar-about', 'guide-battery', 'guide-bios-uefi', 'guide-valorant', 'guide-valorant-ar',
]);
writePageGroup('indexSeo', 'INDEX_SEO', [
  'page-blog', 'page-guides', 'page-news', 'page-home', 'page-ar-home',
]);

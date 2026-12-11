// File: app/frontend/src/types/knowledgeGraph.ts
import { z } from 'zod';

/* --- ADVANCED ASSET SCHEMAS (Phase 1 Image Pipeline) --- */
export const ImageVariantsSchema = z.object({
  raw: z.string(),       // Original source (e.g., /assets/raw/dell-hero.png)
  webp: z.string(),      // Auto-generated WebP path
  avif: z.string(),      // Auto-generated AVIF path
  width: z.number().optional(),
  height: z.number().optional(),
});

export const ImageAssetSchema = z.object({
  thumbnail: ImageVariantsSchema.optional(),
  hero: ImageVariantsSchema.optional(),
  ogImage: z.string().optional(),   // Explicit 1200x630 fallback format for social sharing
  altText: z.string().optional()
});

/* --- BASE SCHEMAS --- */
export const CoreNodeSchema = z.object({
  id: z.string(),
  isActive: z.boolean(),
  title: z.string(),
});

export const SEOSchema = z.object({
  title: z.string(),
  description: z.string(),
  canonicalUrl: z.string(),
  ogType: z.string().optional(),
  ogImage: z.string().optional(),
  ogImageAlt: z.string().optional(),
  ogImageWidth: z.number().int().positive().optional(),
  ogImageHeight: z.number().int().positive().optional(),
  locale: z.string().optional(),
  twitterCard: z.string().optional(),
  robots: z.string().optional(),
  lastModified: z.string().optional(),
  alternates: z.record(z.string(), z.string()).optional(),
  breadcrumbs: z.array(z.object({ name: z.string(), url: z.string() })).optional(),
  schemaTypes: z.array(z.string()).optional(),
});

export const RoutableEntitySchema = CoreNodeSchema.extend({
  slug: z.string(),
  description: z.string(),
  seo: SEOSchema,
  featuredImage: ImageAssetSchema.optional(), 
  
  navigationPriority: z.number().optional(),
  isFeatured: z.boolean().optional(),
  shortDescription: z.string().optional(),
});

/* --- ENTITY SCHEMAS --- */
export const BusinessSchema = CoreNodeSchema.extend({
  entityType: z.literal('Business'),
  legalName: z.string(),
  alternateName: z.string().optional(),
  telephone: z.string(),
  streetAddress: z.string(),
  addressLocality: z.string(),
  addressRegion: z.string(),
  addressCountry: z.string(),
  coords: z.object({ lat: z.number(), lng: z.number() }),
  websiteUrl: z.string(),
  logoUrl: z.string(),
  email: z.string(),
  priceRange: z.string(),
  openingHours: z.string(),
  schemaOpeningHours: z.object({
    dayOfWeek: z.array(z.string()),
    opens: z.string(),
    closes: z.string()
  }),
  aggregateRating: z.object({
    ratingValue: z.string(),
    reviewCount: z.number(),
    bestRating: z.number().optional()
  }),
  socialLinks: z.record(z.string(), z.string()),
  aiSummary: z.string(),
});

export const USPSchema = CoreNodeSchema.extend({
  entityType: z.literal('USP'),
  iconKey: z.string(),
  description: z.string(),
  differentiator: z.string().optional(),
});

export const TrustBadgeSchema = CoreNodeSchema.extend({
  entityType: z.literal('TrustBadge'),
  iconKey: z.string(),
});

export const ProcessSchema = CoreNodeSchema.extend({
  entityType: z.literal('Process'),
  steps: z.array(z.object({ step: z.number(), title: z.string(), description: z.string() })),
});

export const StatsSchema = CoreNodeSchema.extend({
  entityType: z.literal('Stats'),
  items: z.array(z.object({ label: z.string(), value: z.string(), sub: z.string() }))
});

export const FooterSchema = CoreNodeSchema.extend({
  entityType: z.literal('Footer'),
  links: z.object({
    services: z.array(z.object({ label: z.string(), path: z.string() })),
    company: z.array(z.object({ label: z.string(), path: z.string() })),
    areas: z.array(z.object({ label: z.string(), path: z.string() }))
  })
});

export const ReviewsSchema = CoreNodeSchema.extend({
  entityType: z.literal('Reviews'),
  aggregateRating: z.object({
    ratingValue: z.string(),
    reviewCount: z.number()
  }),
  items: z.array(z.object({ 
    name: z.string(),
    location: z.string(),
    time: z.string(),
    rating: z.number(), 
    device: z.string(),
    text: z.string(),
    arabic: z.object({ device: z.string(), text: z.string() }).optional(),
    sourceUrl: z.string().url().optional(),
    publicationVerified: z.boolean().optional(),
  }))
});

export const ServiceSchema = RoutableEntitySchema.extend({
  entityType: z.literal('Service'),
  primaryKeyword: z.string().optional(),
  secondaryKeywords: z.array(z.string()).optional(),
  iconKey: z.string(),
  repairLevel: z.string(),
  estimatedTurnaround: z.string(),
  pricing: z.object({ startingFrom: z.number(), currency: z.string(), quoteRequired: z.boolean(), displayLabel: z.string() }).optional(),
  pricingGuide: z.object({
    heading: z.string(),
    intro: z.string(),
    note: z.string(),
    rows: z.array(z.object({
      category: z.string(),
      symptoms: z.string(),
      startingPrice: z.string(),
      typicalTurnaround: z.string(),
    })),
  }).optional(),
  coreFeatures: z.array(z.string()).optional(),
  brands: z.array(z.string()).optional(),
  commonIssues: z.array(z.object({
    id: z.string(),
    title: z.string(),
    severity: z.string(),
    description: z.string(),
    problem: z.string().optional(),
    labFix: z.string().optional(),
    service: z.string().optional()
  })).optional(),
  warranty: z.object({ duration: z.string(), coverage: z.string(), noFixNoFee: z.boolean() }).optional(),
  // 🚀 NEW: Rich service-page content — who the service is for, the device
  // types covered, the step-by-step process, and service-specific FAQs
  // (rendered by ServiceTemplate and, for faqs, included in FAQPage schema
  // by SEOEngine when the entity's seo.schemaTypes includes 'FAQPage').
  idealCustomer: z.string().optional(),
  deviceTypes: z.array(z.string()).optional(),
  // Commercial-intent answers surfaced near the top of service pages. These
  // are deliberately short, service-specific answers to repairability, price,
  // turnaround, pickup, technical scope, data safety and coverage questions.
  commercialAnswers: z.array(z.object({
    question: z.string(),
    answer: z.string(),
  })).optional(),
  // Symptom-first navigation for high-intent service pages. These links surface
  // the customer's actual problem before the general service details.
  symptomLinks: z.array(z.object({
    label: z.string(),
    path: z.string(),
    description: z.string(),
  })).optional(),
  process: z.array(z.object({
    step: z.number(),
    title: z.string(),
    description: z.string()
  })).optional(),
  faqs: z.array(z.object({
    id: z.string(),
    title: z.string(),
    answer: z.string()
  })).optional(),
  // 🚀 EXPANDED: High-conversion data fields for elite landing pages
  whyChooseUs: z.array(z.object({
    title: z.string(),
    description: z.string()
  })).optional(),
  performanceOutcomes: z.object({
    disclaimer: z.string(),
    items: z.array(z.object({
      metric: z.string(),
      outcome: z.string()
    }))
  }).optional(),
  repairExamples: z.object({
    disclaimer: z.string(),
    items: z.array(z.object({
      id: z.string(),
      title: z.string(),
      symptoms: z.string(),
      diagnosis: z.string(),
      repair: z.string(),
      outcome: z.string()
    }))
  }).optional(),
  inspectionChecklist: z.array(z.string()).optional(),
  advancedTechnicalSection: z.object({
    heading: z.string(),
    intro: z.string(),
    items: z.array(z.object({ title: z.string(), description: z.string() }))
  }).optional(),
  modelFaultMatrix: z.array(z.object({
    family: z.string(),
    models: z.string(),
    diagnostics: z.string()
  })).optional(),
  keyboardDiagnosticMatrix: z.object({
    heading: z.string(),
    intro: z.string(),
    rows: z.array(z.object({ symptom: z.string(), keyboardCause: z.string(), motherboardCause: z.string(), labAction: z.string() }))
  }).optional(),
  keyboardMountingMatrix: z.object({
    heading: z.string(),
    intro: z.string(),
    rows: z.array(z.object({ architecture: z.string(), families: z.string(), compatibilityChecks: z.string() }))
  }).optional(),
  // 🚀 NEW: Contextual in-page photos (sourced from the /gallery image set)
  // tied to a specific section via `placement`, so they render inline next
  // to the content they illustrate rather than in a generic gallery block.
  contentImages: z.array(z.object({
    src: z.string(),
    alt: z.string(),
    width: z.number().optional(),
    height: z.number().optional(),
    placement: z.enum(['hero', 'commonIssues', 'coreFeatures', 'process']),
    caption: z.string().optional(),
  })).optional(),

  // Explicit service-hub relationships keep commercial pages connected to
  // their closest problem, brand, guide, and complementary-service intents.
  relatedServiceIds: z.array(z.string()).default([]),
  relatedProblemIds: z.array(z.string()).default([]),
  relatedBrandIds: z.array(z.string()).default([]),
  relatedResourcePaths: z.array(z.object({
    label: z.string(),
    path: z.string(),
  })).default([]),
  relatedCaseStudyPath: z.object({
    label: z.string(),
    path: z.string(),
  }).optional(),
  relatedCaseStudyIds: z.array(z.string()).default([]),
  relatedLocationIds: z.array(z.string()).default([]),
  technicalOverview: z.object({
    heading: z.string(),
    paragraphs: z.array(z.string()),
  }).optional(),
  safetyAlert: z.object({
    heading: z.string(),
    body: z.string(),
    stopUseWhen: z.string(),
    action: z.string(),
  }).optional(),
  repairDecision: z.object({
    heading: z.string(),
    items: z.array(z.object({
      condition: z.string(),
      action: z.string(),
    })),
  }).optional(),
});

export const LocationSchema = RoutableEntitySchema.extend({
  entityType: z.literal('Location'),
  landmark: z.string(),
  coords: z.object({ lat: z.number(), lng: z.number() }).optional(),
  serviceRadiusKm: z.number().optional(),
  serviceAreas: z.array(z.string()),
  // 🚀 NEW: Distinguishes physical branch from service-area page.
  // Defaults to false to ensure safety for new locations.
  isPhysicalLocation: z.boolean().optional().default(false),
  // Optional page-specific hero and section labels for priority service areas.
  heroBadge: z.string().optional(),
  heroHeadline: z.string().optional(),
  localValueHeading: z.string().optional(),
  localServicesHeading: z.string().optional(),
  localPickupHeading: z.string().optional(),
  // Postal code describes the primary served area, never a KCROC storefront.
  areaPostalCode: z.string().optional(),
  // Governorate for the served postal area; SEOEngine retains a legacy fallback.
  areaPostalRegion: z.string().optional(),
  // Additional serviced suburbs can declare their own postal Place nodes
  // without creating a second page or duplicating the Service entity.
  additionalAreaPostalCodes: z.array(z.object({
    name: z.string(),
    postalCode: z.string(),
    addressRegion: z.string().optional(),
  })).optional(),
  serviceTypes: z.array(z.string()).optional(),
  localEmergencyProtocol: z.object({
    heading: z.string(),
    intro: z.string(),
    steps: z.array(z.object({
      title: z.string(),
      description: z.string(),
    })).length(3),
  }).optional(),
  localPricingAnchors: z.array(z.object({
    label: z.string(),
    price: z.string(),
    note: z.string(),
  })).optional(),
  localPricingHeading: z.string().optional(),
  localPricingAnchorsPlacement: z.enum(['intro', 'after-services']).optional(),
  reviewAttribution: z.enum(['central-hawalli-lab']).optional(),
  // Full semantic pricing table for high-intent service-area pages. Values are
  // authored in KCROC_GRAPH and use the same published guide rates as Pricing.tsx.
  localPricingTable: z.object({
    heading: z.string(),
    intro: z.string(),
    note: z.string(),
    rows: z.array(z.object({
      service: z.string(),
      startingPrice: z.string(),
      typicalTurnaround: z.string(),
      includes: z.string(),
    })).min(1),
  }).optional(),
  // Symptom-to-diagnostic triage rows stay linked to existing Problem entities.
  localProblemDiagnostics: z.array(z.object({
    problemId: z.string(),
    symptom: z.string(),
    likelyCause: z.string(),
    labCheck: z.string(),
    startingRate: z.string(),
  })).optional(),
  localScopeNotice: z.object({
    heading: z.string(),
    body: z.string(),
  }).optional(),
  localServiceCards: z.array(z.object({
    category: z.enum([
      'Board-Level & Micro-Soldering',
      'MacBook & Gaming Systems',
      'Screens, Batteries & Upgrades',
    ]).optional(),
    title: z.string(),
    summary: z.string().optional(),
    problem: z.string(),
    expertise: z.string(),
    solution: z.string(),
    serviceIds: z.array(z.string()).min(1),
  })).optional(),
  // 🚀 NEW: Hero/context photo for the location page — physical branches
  // use a shop photo, service-area pages use a relevant repair photo.
  contentImage: z.object({
    src: z.string(),
    alt: z.string(),
    width: z.number().optional(),
    height: z.number().optional(),
    caption: z.string().optional(),
  }).optional(),
  // Optional local copy lets priority service-area pages carry a genuinely
  // distinct local angle without creating duplicate free-text in the template.
  localIntro: z.string().optional(),
  localHighlights: z.array(z.object({
    title: z.string(),
    description: z.string(),
  })).default([]),
  // Optional area-specific FAQs, merged after the shared FAQs by LocationDeepTemplate
  // so each service-area page carries questions unique to that area.
  localFaqs: z.array(z.object({
    id: z.string(),
    question: z.string(),
    answer: z.string(),
  })).default([]),
  // Explicit local topical relationships keep location hubs aligned with the
  // service/problem/brand graph used by the UI.
  relatedServiceIds: z.array(z.string()).default([]),
  relatedProblemIds: z.array(z.string()).default([]),
  relatedBrandIds: z.array(z.string()).default([]),
  relatedLocationIds: z.array(z.string()).default([]),
  relatedCaseStudyIds: z.array(z.string()).default([]),
});

export const FAQSchema = RoutableEntitySchema.extend({
  entityType: z.literal('FAQ'),
  answer: z.string(),
});

export const WebPageSchema = RoutableEntitySchema.extend({
  entityType: z.literal('WebPage'),
  hero: z.object({
    headline: z.string(),
    subheadline: z.string(),
    description: z.string(),
    primaryCTA: z.object({ text: z.string(), route: z.string() }),
    secondaryCTA: z.object({ text: z.string(), route: z.string() })
  }).optional(),
  featuredFAQIds: z.array(z.string()).optional(),
  featuredUSPIds: z.array(z.string()).optional(),
  // 🚀 NEW: Explicit Guide → Service relationship (e.g. the BIOS/UEFI guide
  // pointing to the Service entities that actually perform the repair work
  // it describes), so the graph validator's broken-link/orphan checks cover
  // this edge the same way they already do for Problem.relatedServiceIds.
  relatedServiceIds: z.array(z.string()).optional(),
  // Optional article metadata used when schemaTypes includes Article/TechArticle.
  authorName: z.string().optional(),
  authorUrl: z.string().optional(),
  reviewerUrl: z.string().url().optional(),
  proficiencyLevel: z.string().optional(),
  about: z.array(z.string()).optional(),
  keywords: z.array(z.string()).optional(),
  datePublished: z.string().optional(),
  dateModified: z.string().optional(),
  articleSection: z.string().optional(),
});

/* --- NEW ENTITY SCHEMAS FOR SEO EXPANSION --- */

export const BrandSchema = RoutableEntitySchema.extend({
  entityType: z.literal('Brand'),
  brandName: z.string(),
  officialWebsite: z.string(),
  commonModels: z.array(z.string()),
  commonIssues: z.array(z.object({
    id: z.string(),
    title: z.string(),
    severity: z.string(),
    description: z.string()
  })),
  pricing: z.object({
    startingFrom: z.number(),
    currency: z.string(),
    quoteRequired: z.boolean(),
    displayLabel: z.string()
  }).optional(),

  // Rich brand-hub architecture. These IDs create explicit Brand → Service →
  // Problem relationships without creating duplicate brand-specific problem URLs.
  familyGroups: z.array(z.object({
    name: z.string(),
    description: z.string(),
    models: z.array(z.string()),
    repairFocus: z.array(z.string()),
  })).optional(),
  symptomTriage: z.array(z.object({
    id: z.string(),
    title: z.string(),
    description: z.string(),
    message: z.string(),
  })).optional(),
  repairMatrix: z.array(z.object({
    series: z.string(),
    commonFaults: z.string(),
    diagnosticPath: z.string(),
    repairOptions: z.string(),
  })).optional(),
  diagnosticCodeGuide: z.array(z.object({
    code: z.string(),
    possibleMeaning: z.string(),
    diagnosticAction: z.string(),
  })).optional(),
  priceGuide: z.array(z.object({
    service: z.string(),
    price: z.string(),
    note: z.string(),
  })).optional(),
  relatedServiceIds: z.array(z.string()).default([]),
  relatedProblemIds: z.array(z.string()).default([]),
  relatedResourcePaths: z.array(z.object({
    label: z.string(),
    path: z.string(),
  })).default([]),
  relatedCaseStudyIds: z.array(z.string()).default([]),
  relatedLocationIds: z.array(z.string()).default([]),
  faqs: z.array(z.object({
    id: z.string(),
    title: z.string(),
    answer: z.string(),
  })).default([]),
  repairProcess: z.array(z.object({
    step: z.number(),
    title: z.string(),
    description: z.string(),
  })).default([]),
  technicalCapabilities: z.array(z.string()).default([]),
  contentImages: z.array(z.object({
    src: z.string(),
    alt: z.string(),
    width: z.number().optional(),
    height: z.number().optional(),
    caption: z.string().optional(),
  })).default([]),
});

export const ProblemSchema = RoutableEntitySchema.extend({
  entityType: z.literal('Problem'),
  primaryKeyword: z.string().optional(),
  secondaryKeywords: z.array(z.string()).optional(),
  synonyms: z.array(z.string()).optional(),
  symptom: z.string(),
  causes: z.array(z.string()),
  doNotDo: z.string().optional(),
  solution: z.string(),
  urgency: z.string(),
  // Optional liquid-spill emergency guidance. Kept in the source graph so the
  // live page and generated SEO projection share one content source.
  emergencySteps: z.array(z.object({
    title: z.string(),
    description: z.string(),
  })).optional(),
  emergencyCaution: z.string().optional(),
  liquidRiskMatrix: z.array(z.object({
    liquid: z.string(),
    residue: z.string(),
    risk: z.string(),
    action: z.string(),
  })).optional(),
  relatedServiceIds: z.array(z.string()),

  // Premium problem-page content. These fields let high-intent Problem pages
  // carry first-party diagnostic expertise without turning every problem into
  // a generic blog post.
  intro: z.string().optional(),
  quickAnswer: z.object({
    answer: z.string(),
    pricing: z.string(),
    turnaround: z.string(),
    logistics: z.string(),
  }).optional(),
  diagnosticSteps: z.array(z.object({
    step: z.number(),
    title: z.string(),
    description: z.string(),
  })).optional(),
  decisionTree: z.array(z.object({
    symptom: z.string(),
    direction: z.string(),
    href: z.string().optional(),
    linkLabel: z.string().optional(),
  })).optional(),
  triageMatrix: z.array(z.object({
    symptom: z.string(),
    likelyCause: z.string(),
    nextStep: z.string(),
    href: z.string().optional(),
    linkLabel: z.string().optional(),
  })).optional(),
  priceEstimates: z.object({
    heading: z.string(),
    intro: z.string(),
    rows: z.array(z.object({
      service: z.string(),
      price: z.string(),
      details: z.string(),
      turnaround: z.string(),
    })),
    note: z.string(),
  }).optional(),
  technicianMethod: z.array(z.object({
    step: z.number(),
    title: z.string(),
    description: z.string(),
  })).optional(),
  safetyNotes: z.array(z.string()).optional(),
  kuwaitContext: z.array(z.string()).optional(),
  expertNotes: z.array(z.object({
    title: z.string(),
    description: z.string(),
  })).optional(),
  technicalReferences: z.array(z.object({
    label: z.string(),
    url: z.string().url(),
    description: z.string(),
  })).optional(),
  coveredBrands: z.array(z.string()).optional(),
  // Explicit brand/resource relationships let problem pages participate in the
  // same topical graph as service and brand hubs instead of leaving covered
  // brands as plain text only.
  relatedBrandIds: z.array(z.string()).default([]),
  relatedResourcePaths: z.array(z.object({
    label: z.string(),
    path: z.string(),
  })).default([]),
  faqs: z.array(z.object({
    question: z.string(),
    answer: z.string(),
  })).optional(),
  relatedGuideSlug: z.string().optional(),

  // Contextual in-page photo (sourced from the /gallery image set).
  contentImages: z.array(z.object({
    src: z.string(),
    alt: z.string(),
    width: z.number().optional(),
    height: z.number().optional(),
    placement: z.enum(['causes', 'solution']),
    caption: z.string().optional(),
  })).optional(),
});

export const EvidenceAssetSchema = z.object({
  id: z.string(),
  src: z.string(),
  alt: z.string(),
  caption: z.string().optional(),
  type: z.enum([
    'before',
    'symptom',
    'diagnosis',
    'component',
    'repair',
    'after',
    'testing',
    'lab',
  ]),
  caseStudyId: z.string(),
  sortOrder: z.number().int().nonnegative().optional(),
});

export const CaseStudyWarrantySchema = z.object({
  durationDays: z.number().int().positive(),
  coverage: z.string(),
});

export const CaseStudyConsentSchema = z.object({
  granted: z.boolean(),
  scope: z.array(z.enum([
    'device',
    'photos',
    'repair-details',
    'video',
    'testimonial',
  ])).default([]),
});

export const CaseStudySchema = RoutableEntitySchema.extend({
  entityType: z.literal('CaseStudy'),

  // Existing core fields — retained for backward compatibility.
  device: z.string(),
  location: z.string(),
  symptom: z.string(),
  diagnosis: z.string(),
  repair: z.string(),
  outcome: z.string(),
  timeToRepair: z.string(),
  costVsReplacement: z.string(),
  publishDate: z.string(),

  // Case Study 2.0 — validated knowledge-graph relationships.
  brandId: z.string().optional(),
  serviceIds: z.array(z.string()).default([]),
  problemIds: z.array(z.string()).default([]),
  locationId: z.string().optional(),
  authorId: z.string().optional(),

  // Device classification.
  deviceCategory: z.enum([
    'laptop',
    'desktop',
    'macbook',
    'gaming-laptop',
    'gaming-pc',
    'all-in-one',
    'tablet',
    'other',
  ]).optional(),
  deviceModel: z.string().optional(),

  // Technical evidence.
  diagnosticTools: z.array(z.string()).default([]),
  repairCategory: z.string().optional(),
  difficulty: z.enum(['routine', 'intermediate', 'advanced', 'component-level']).optional(),
  repairStatus: z.enum(['success', 'partial', 'referred', 'ongoing']).default('success'),
  partsReplaced: z.array(z.string()).default([]),
  componentsTested: z.array(z.string()).default([]),
  testingPerformed: z.array(z.string()).default([]),

  // Commercial / trust data.
  repairDuration: z.string().optional(),
  warranty: CaseStudyWarrantySchema.optional(),

  // First-party evidence media.
  evidence: z.array(EvidenceAssetSchema).default([]),
  video: z.object({
    url: z.string().url(),
    title: z.string(),
    thumbnailUrl: z.string().optional(),
  }).optional(),
  customerConsent: CaseStudyConsentSchema.optional(),

  // 🚀 Existing rich narrative content.
  narrative: z.object({
    hook: z.string(),
    clientContext: z.string().optional(),
    diagnosisSteps: z.array(z.string()),
    repairSteps: z.array(z.string()),
    closingOutcome: z.string(),
    urgentWarning: z.string().optional(),
  }).optional(),
});

/* --- MASTER SCHEMA (DISCRIMINATED UNION) --- */
export const RawGraphSchema = z.object({
  metadata: z.object({ version: z.string(), lastUpdated: z.string(), environment: z.string() }),
  entities: z.record(z.string(), z.discriminatedUnion('entityType', [
    ServiceSchema, LocationSchema, FAQSchema, BusinessSchema, 
    USPSchema, TrustBadgeSchema, ProcessSchema, WebPageSchema, 
    StatsSchema, FooterSchema, ReviewsSchema,
    BrandSchema, ProblemSchema, CaseStudySchema
  ])),
});

/* --- EXPORTED TYPES --- */
// 🩹 FIX (Knowledge Graph audit): `RoutableEntity` is a hand-maintained type,
// not derived via z.infer from the schemas above — and it was missing
// `entityType`, even though every schema that composes it (Service, Brand,
// Problem, Location, CaseStudy, WebPage) requires `entityType` as its Zod
// discriminant. SEOEngine.tsx — the component that generates every page's
// canonical tag, meta description, and JSON-LD schema graph — switches on
// `entity.entityType` in ~20 places to decide which schema.org type to
// emit. Without this field on the type, none of those checks were actually
// type-checked (TS2339 "Property 'entityType' does not exist"), meaning the
// one file most responsible for the site's structured data had no compiler
// protection against a typo'd or renamed entityType silently breaking SEO
// output. Adding the field here just tells TypeScript what was already true
// at runtime, so the compiler starts catching regressions in that logic.
export type RoutableEntity = {
  id: string;
  entityType: EntityType;
  isActive: boolean;
  title: string;
  slug: string;
  description: string;
  seo: any;
  featuredImage?: any;
  navigationPriority?: number;
  isFeatured?: boolean;
  shortDescription?: string;
};

export type ImageAsset = z.infer<typeof ImageAssetSchema>;
export type EvidenceAsset = z.infer<typeof EvidenceAssetSchema>;
export type ServiceEntity = z.infer<typeof ServiceSchema>;
export type LocationEntity = z.infer<typeof LocationSchema>;
export type FAQEntity = z.infer<typeof FAQSchema>;
export type WebPageEntity = z.infer<typeof WebPageSchema>;
export type BusinessEntity = z.infer<typeof BusinessSchema>;
export type USPEntity = z.infer<typeof USPSchema>;
export type TrustBadgeEntity = z.infer<typeof TrustBadgeSchema>;
export type ProcessEntity = z.infer<typeof ProcessSchema>;
export type StatsEntity = z.infer<typeof StatsSchema>;
export type FooterEntity = z.infer<typeof FooterSchema>;
export type ReviewsEntity = z.infer<typeof ReviewsSchema>;

export type BrandEntity = z.infer<typeof BrandSchema>;
export type ProblemEntity = z.infer<typeof ProblemSchema>;
export type CaseStudyEntity = z.infer<typeof CaseStudySchema>;
export type RawGraphData = z.infer<typeof RawGraphSchema>;

export type EntityType = 
  | 'Service' | 'Location' | 'FAQ' | 'Business' 
  | 'USP' | 'TrustBadge' | 'Process' | 'WebPage' 
  | 'Stats' | 'Footer' | 'Reviews'
  | 'Brand' | 'Problem' | 'CaseStudy';

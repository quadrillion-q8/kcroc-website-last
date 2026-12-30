import type { LoaderFunctionArgs } from 'react-router-dom';
import { useLoaderData } from 'react-router-dom';
import type { BrandEntity, LocationEntity, ProblemEntity, ServiceEntity } from '../types/knowledgeGraph';

// Load once during renderer setup, outside per-route asset collection.
// Importing inside the loader adds a graph modulepreload to every HTML page.
const source = import.meta.env.SSR || import.meta.env.DEV ? import('./graph') : null;

// Static rendering embeds the current record in HTML. vite-react-ssg also
// writes that same data to the build's JSON manifest for client navigation.
export async function loadCommercialRoute({ request }: LoaderFunctionArgs) {
  if (!source) return null;
  const { KCROC_GRAPH } = await source;
  const path = new URL(request.url).pathname.replace(/\/$/, '');
  const entity = KCROC_GRAPH.routableEntities.find(item => new URL(item.seo.canonicalUrl).pathname === path);
  if (!entity) return null; // allow the existing legacy and unknown-slug handlers
  const englishUrl = entity.seo.alternates?.['en-KW'];
  const counterpart = englishUrl && path.startsWith('/ar/')
    ? KCROC_GRAPH.routableEntities.find(item => item.seo.canonicalUrl === englishUrl)
    : undefined;
  // Arabic location, brand and problem templates reuse the underlying record.
  const detail = counterpart && ['Location', 'Brand', 'Problem'].includes(counterpart.entityType)
    ? counterpart : undefined;
  const faqIds = 'featuredFAQIds' in entity && Array.isArray(entity.featuredFAQIds) ? entity.featuredFAQIds : [];
  const faqs = KCROC_GRAPH.faqs.filter(faq => faqIds.includes(faq.id))
    .map(({ id, title, answer }) => ({ id, title, answer }));
  return { entity, detail, faqs };
}

export function useCommercialRoute() {
  return useLoaderData() as Awaited<ReturnType<typeof loadCommercialRoute>>;
}

type Details = { Service: ServiceEntity; Problem: ProblemEntity; Brand: BrandEntity; Location: LocationEntity };
export function useDetail<T extends keyof Details>(type: T): Details[T] | undefined {
  const route = useCommercialRoute();
  const record = route?.detail ?? route?.entity;
  return record?.entityType === type ? record as Details[T] : undefined;
}

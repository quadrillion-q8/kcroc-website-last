import React from 'react';
import { KCROC_GRAPH } from '../../data/graph';
import { SEOHead, type SEOEngineProps } from './SEOHead';

// These routes already render from the knowledge graph. Reuse its collections
// so hydration and client navigation never download a second SEO-only copy.
const graph = {
  routableEntities: KCROC_GRAPH.routableEntities,
  business: KCROC_GRAPH.business,
  faqs: KCROC_GRAPH.faqs,
  related: KCROC_GRAPH,
};

export function SEOEngine(props: SEOEngineProps) {
  return <SEOHead {...props} graph={graph} />;
}

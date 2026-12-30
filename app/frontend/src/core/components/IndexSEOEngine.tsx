import React from 'react';
import { INDEX_SEO } from '../../data/indexSeo.generated';
import { SEOHead, type SEOEngineProps } from './SEOHead';

// Keep home and editorial index metadata out of unrelated standalone pages.
export function SEOEngine(props: SEOEngineProps) {
  return <SEOHead {...props} graph={INDEX_SEO} />;
}

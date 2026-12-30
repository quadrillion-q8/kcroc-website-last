import React from 'react';
import { STANDALONE_SEO } from '../../data/standaloneSeo.generated';
import { SEOHead, type SEOEngineProps } from './SEOHead';

// Standalone routes do not otherwise need the site-wide knowledge graph.
export function SEOEngine(props: SEOEngineProps) {
  return <SEOHead {...props} graph={STANDALONE_SEO} />;
}

import React from 'react';
import { COMMERCIAL } from '../../data/commercial.generated';
import { useCommercialRoute } from '../../data/commercialRoute';
import { SEOHead, type SEOEngineProps } from './SEOHead';

const hours = COMMERCIAL.business.schemaOpeningHours;
const business = {
  ...COMMERCIAL.business,
  schemaOpeningHours: { ...hours, dayOfWeek: [...hours.dayOfWeek] },
};

export function SEOEngine(props: SEOEngineProps) {
  const route = useCommercialRoute();
  const graph = {
    routableEntities: route ? [route.entity] : [],
    business,
    related: COMMERCIAL,
    faqs: route?.faqs ?? [],
  };
  return <SEOHead {...props} graph={graph} />;
}

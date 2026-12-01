import React from 'react';
import { useParams } from 'react-router-dom';
import SeoPageLayout from '../components/SeoPageLayout';
import NotFound from './NotFound';
import { cityPermitPages } from '../data/cityPermitContent';

// New pages Dec 1, 2026 (link building: the permit guide asset at city
// scale). One parameterized route, /:city/fence-permits, serves every
// city page; the static second segment wins over the dynamic
// /:city/:service route. Copy lives in src/data/cityPermitContent.ts,
// one SeoPage per city, drawn only from the permit guide hub sections
// and OFFICIAL dossier entries. Cities without an OFFICIAL permit core
// are absent from the map and 404 here, exactly as they are omitted
// from the hub. scripts/routes.mjs carries each URL so the pages
// prerender and enter the sitemap.
const CityFencePermitsPage = () => {
  const { city } = useParams();
  const page = city ? cityPermitPages[city] : undefined;
  if (!page) return <NotFound />;
  return <SeoPageLayout page={page} />;
};

export default CityFencePermitsPage;

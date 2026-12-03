import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { royseCityRepair } from '../data/seoBatch12Content';

// New page (SEO queue batch 12): fence repair in Royse City at /royse-city/fence-repair. The URL did not exist before (fence-repair is not a hub service slug); the explicit route wins over the dynamic /:city/:service route, and scripts/routes.mjs carries the URL as an extra city-service route so it prerenders and enters the sitemap. Copy in src/data/seoBatch12Content.ts; city facts from the city dossier.
const RoyseCityFenceRepairPage = () => <SeoPageLayout page={royseCityRepair} />;

export default RoyseCityFenceRepairPage;

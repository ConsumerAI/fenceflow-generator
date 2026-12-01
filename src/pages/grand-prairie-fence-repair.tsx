import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { grandPrairieRepair } from '../data/seoBatch8Content';

// New page (SEO queue batch 8): fence repair in Grand Prairie at /grand-prairie/fence-repair. The URL did not exist before (fence-repair is not a hub service slug); the explicit route wins over the dynamic /:city/:service route, and scripts/routes.mjs carries the URL as an extra city-service route so it prerenders and enters the sitemap. Copy in src/data/seoBatch8Content.ts; city facts from the city dossier.
const GrandPrairieFenceRepairPage = () => <SeoPageLayout page={grandPrairieRepair} />;

export default GrandPrairieFenceRepairPage;

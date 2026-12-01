import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { princetonRepair } from '../data/seoBatch6Content';

// New page (SEO queue batch 6): fence repair in Princeton at /princeton/fence-repair. The URL did not exist before (fence-repair is not a hub service slug); the explicit route wins over the dynamic /:city/:service route, and scripts/routes.mjs carries the URL as an extra city-service route so it prerenders and enters the sitemap. Copy in src/data/seoBatch6Content.ts; city facts from the wave 3 dossier.
const PrincetonFenceRepairPage = () => <SeoPageLayout page={princetonRepair} />;

export default PrincetonFenceRepairPage;

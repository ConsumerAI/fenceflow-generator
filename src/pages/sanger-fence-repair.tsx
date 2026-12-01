import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { sangerRepair } from '../data/seoBatch7Content';

// New page (SEO queue batch 7): fence repair in Sanger at /sanger/fence-repair. The URL did not exist before (fence-repair is not a hub service slug); the explicit route wins over the dynamic /:city/:service route, and scripts/routes.mjs carries the URL as an extra city-service route so it prerenders and enters the sitemap. Copy in src/data/seoBatch7Content.ts; city facts from the wave 3 dossier.
const SangerFenceRepairPage = () => <SeoPageLayout page={sangerRepair} />;

export default SangerFenceRepairPage;

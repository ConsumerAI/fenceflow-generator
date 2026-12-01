import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { southlakeRepair } from '../data/seoBatch9Content';

// New page (SEO queue batch 9): fence repair in Southlake at /southlake/fence-repair. The URL did not exist before (fence-repair is not a hub service slug); the explicit route wins over the dynamic /:city/:service route, and scripts/routes.mjs carries the URL as an extra city-service route so it prerenders and enters the sitemap. Copy in src/data/seoBatch9Content.ts; city facts from the city dossier.
const SouthlakeFenceRepairPage = () => <SeoPageLayout page={southlakeRepair} />;

export default SouthlakeFenceRepairPage;

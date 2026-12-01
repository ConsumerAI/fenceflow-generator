import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { whiteSettlementRepair } from '../data/seoBatch8Content';

// New page (SEO queue batch 8): fence repair in White Settlement at /white-settlement/fence-repair. The URL did not exist before (fence-repair is not a hub service slug); the explicit route wins over the dynamic /:city/:service route, and scripts/routes.mjs carries the URL as an extra city-service route so it prerenders and enters the sitemap. Copy in src/data/seoBatch8Content.ts; city facts from the city dossier.
const WhiteSettlementFenceRepairPage = () => <SeoPageLayout page={whiteSettlementRepair} />;

export default WhiteSettlementFenceRepairPage;

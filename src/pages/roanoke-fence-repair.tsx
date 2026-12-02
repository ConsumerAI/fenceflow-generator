import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { roanokeRepair } from '../data/seoBatch11Content';

// New page (SEO queue batch 11): fence repair in Roanoke at /roanoke/fence-repair. The URL did not exist before (fence-repair is not a hub service slug); the explicit route wins over the dynamic /:city/:service route, and scripts/routes.mjs carries the URL as an extra city-service route so it prerenders and enters the sitemap. Copy in src/data/seoBatch11Content.ts; city facts from the city dossier.
const RoanokeFenceRepairPage = () => <SeoPageLayout page={roanokeRepair} />;

export default RoanokeFenceRepairPage;

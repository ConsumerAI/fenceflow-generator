import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { lewisvilleRepair } from '../data/seoBatch3Content';

// New page Dec 1, 2026 (SEO queue batch 3, rank 11): the second repair
// city page, at the URL assigned in seo-article-queue.md. The URL did
// not exist before (fence-repair is not a hub service slug); the
// explicit route wins over the dynamic /:city/:service route, and
// scripts/routes.mjs carries the URL as an extra city-service route so
// it prerenders and enters the sitemap. Copy lives in
// src/data/seoBatch3Content.ts; city facts from the wave 1 dossier.
const LewisvilleFenceRepairPage = () => <SeoPageLayout page={lewisvilleRepair} />;

export default LewisvilleFenceRepairPage;

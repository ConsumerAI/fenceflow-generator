import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { nrhRepair } from '../data/seoBatch2Content';

// New page Dec 1, 2026 (SEO queue batch 2, rank 8): the first repair
// city page, at the URL assigned in seo-article-queue.md. The URL did
// not exist before (fence-repair is not a hub service slug); the
// explicit route wins over the dynamic /:city/:service route, and
// scripts/routes.mjs carries the URL as an extra city-service route so
// it prerenders and enters the sitemap. Copy lives in
// src/data/seoBatch2Content.ts; city facts from the wave 2 dossier.
const NorthRichlandHillsFenceRepairPage = () => <SeoPageLayout page={nrhRepair} />;

export default NorthRichlandHillsFenceRepairPage;

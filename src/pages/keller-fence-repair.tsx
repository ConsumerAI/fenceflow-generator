import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { kellerRepair } from '../data/seoBatch4Content';

// New page Dec 1, 2026 (SEO queue batch 4, rank 14): the third repair
// city page, at the URL assigned in seo-article-queue.md. The URL did
// not exist before (fence-repair is not a hub service slug); the
// explicit route wins over the dynamic /:city/:service route, and
// scripts/routes.mjs carries the URL as an extra city-service route so
// it prerenders and enters the sitemap. Copy lives in
// src/data/seoBatch4Content.ts; city facts from the wave 2 dossier.
const KellerFenceRepairPage = () => <SeoPageLayout page={kellerRepair} />;

export default KellerFenceRepairPage;

import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { repairCostGuide } from '../data/seoBatch1Content';

// New page Nov 30, 2026 (SEO queue batch 1, rank 3): the repair winning
// page for the repair keyword cluster, at the URL assigned in
// seo-article-queue.md. No prices in body copy by claims register item 3;
// cost discussion is qualitative only. Copy lives in
// src/data/seoBatch1Content.ts.
const FenceRepairCostGuidePage = () => <SeoPageLayout page={repairCostGuide} />;

export default FenceRepairCostGuidePage;

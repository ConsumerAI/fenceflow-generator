import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { woodCostGuide } from '../data/seoBatch2Content';

// New page Dec 1, 2026 (SEO queue batch 2, rank 6): the wood winning
// page for the cost-material cluster, at the URL assigned in
// seo-article-queue.md. No prices in body copy by claims register
// item 3; the calculator is the price reveal for cedar and pine.
// Copy lives in src/data/seoBatch2Content.ts.
const WoodFenceCostGuidePage = () => <SeoPageLayout page={woodCostGuide} />;

export default WoodFenceCostGuidePage;

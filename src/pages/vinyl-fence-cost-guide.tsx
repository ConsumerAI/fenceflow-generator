import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { vinylCostGuide } from '../data/seoBatch2Content';

// New page Dec 1, 2026 (SEO queue batch 2, rank 5): the vinyl winning
// page for the cost-material cluster, at the URL assigned in
// seo-article-queue.md. No prices in body copy by claims register
// item 3; vinyl is not a calculator material, and the guide says so.
// Copy lives in src/data/seoBatch2Content.ts.
const VinylFenceCostGuidePage = () => <SeoPageLayout page={vinylCostGuide} />;

export default VinylFenceCostGuidePage;

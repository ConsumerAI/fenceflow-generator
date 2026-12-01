import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { metalCostGuide } from '../data/seoBatch3Content';

// New page Dec 1, 2026 (SEO queue batch 3, rank 13): the metal winning
// page for the cost-material cluster, at the URL assigned in
// seo-article-queue.md. No prices in body copy by claims register
// item 3; iron and pipe ARE calculator materials, and the guide says so.
// Copy lives in src/data/seoBatch3Content.ts.
const MetalFenceCostGuidePage = () => <SeoPageLayout page={metalCostGuide} />;

export default MetalFenceCostGuidePage;

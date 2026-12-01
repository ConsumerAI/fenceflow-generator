import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { ironCostGuide } from '../data/seoBatch4Content';

// New page Dec 1, 2026 (SEO queue batch 4, rank 18): the iron winning
// page for the cost-material cluster, at the URL assigned in
// seo-article-queue.md. No prices in body copy by claims register
// item 3; iron is a calculator material, and the guide says so.
// Copy lives in src/data/seoBatch4Content.ts.
const IronFenceCostGuidePage = () => <SeoPageLayout page={ironCostGuide} />;

export default IronFenceCostGuidePage;

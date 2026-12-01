import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { chainLinkCostGuide } from '../data/seoBatch3Content';

// New page Dec 1, 2026 (SEO queue batch 3, rank 10): the chain link
// winning page for the cost-material cluster, at the URL assigned in
// seo-article-queue.md. No prices in body copy by claims register
// item 3; chain link is not a calculator material, and the guide says so.
// Copy lives in src/data/seoBatch3Content.ts.
const ChainLinkFenceCostGuidePage = () => <SeoPageLayout page={chainLinkCostGuide} />;

export default ChainLinkFenceCostGuidePage;

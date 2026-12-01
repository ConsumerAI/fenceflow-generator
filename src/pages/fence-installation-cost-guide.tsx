import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { masterCostGuide } from '../data/seoBatch4Content';

// New page Dec 1, 2026 (SEO queue batch 4, rank 19): the master cost
// guide, the winning page for the cost-general cluster and the hub
// every material cost guide links up to, at the URL assigned in
// seo-article-queue.md. No prices in body copy by claims register
// item 3; the guide teaches the anatomy of a fence price and routes
// readers to the material guides and the calculator. Copy lives in
// src/data/seoBatch4Content.ts.
const FenceInstallationCostGuidePage = () => <SeoPageLayout page={masterCostGuide} />;

export default FenceInstallationCostGuidePage;

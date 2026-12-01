import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { cedarCostGuide } from '../data/seoBatch4Content';

// New page Dec 1, 2026 (SEO queue batch 4, rank 17): the cedar winning
// page for the cost-material cluster, at the URL assigned in
// seo-article-queue.md. No prices in body copy by claims register
// item 3; cedar is the calculator's default material, and the guide
// targets the material intent, not the Cedar Hill place name in the
// cluster data. Copy lives in src/data/seoBatch4Content.ts.
const CedarFenceCostGuidePage = () => <SeoPageLayout page={cedarCostGuide} />;

export default CedarFenceCostGuidePage;

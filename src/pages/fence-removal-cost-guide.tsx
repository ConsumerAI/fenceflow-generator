import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { removalCostGuide } from '../data/seoBatch5Content';

// New page Dec 1, 2026 (SEO queue batch 5, bench 7): fence removal cost guide at the URL assigned in keyword-map. No prices in body copy. Copy in src/data/seoBatch5Content.ts.
const FenceRemovalCostGuidePage = () => <SeoPageLayout page={removalCostGuide} />;

export default FenceRemovalCostGuidePage;

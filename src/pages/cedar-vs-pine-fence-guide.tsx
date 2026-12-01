import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { cedarVsPineGuide } from '../data/seoBatch5Content';

// New page Dec 1, 2026 (SEO queue batch 5, bench 4): the cedar vs pine comparison at the URL assigned in seo-article-queue.md. Copy in src/data/seoBatch5Content.ts.
const CedarVsPineFenceGuidePage = () => <SeoPageLayout page={cedarVsPineGuide} />;

export default CedarVsPineFenceGuidePage;

import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { nearMeHub } from '../data/seoBatch1Content';

// Rebuilt Nov 30, 2026 (SEO queue batch 1, rank 1): the near-me hub.
// Same URL as the original page, no redirect. Copy lives in
// src/data/seoBatch1Content.ts.
const NearMePage = () => <SeoPageLayout page={nearMeHub} />;

export default NearMePage;

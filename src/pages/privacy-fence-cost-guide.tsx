import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { privacyCostGuide } from '../data/seoBatch4Content';

// New page Dec 1, 2026 (SEO queue batch 4, rank 16): the privacy winning
// page for the cost-material cluster, at the URL assigned in
// seo-article-queue.md. No prices in body copy by claims register
// item 3; privacy is a style built in cedar or pine, both calculator
// materials, and the guide says so. Copy lives in
// src/data/seoBatch4Content.ts.
const PrivacyFenceCostGuidePage = () => <SeoPageLayout page={privacyCostGuide} />;

export default PrivacyFenceCostGuidePage;

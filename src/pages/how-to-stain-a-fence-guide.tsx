import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { stainGuide } from '../data/seoBatch4Content';

// New page Dec 1, 2026 (SEO queue batch 4, rank 20): the how to test
// cluster lead, at the URL assigned in seo-article-queue.md. A genuine
// standalone how to: a reader can do the whole job from this page and
// leave, with the soft service offer at the end, per the content
// strategy for the informational layer. No prices in body copy.
// Copy lives in src/data/seoBatch4Content.ts.
const HowToStainAFenceGuidePage = () => <SeoPageLayout page={stainGuide} />;

export default HowToStainAFenceGuidePage;

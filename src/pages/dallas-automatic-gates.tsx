import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { dallasGates } from '../data/seoBatch5Content';

// Rebuild Dec 1, 2026 (SEO queue batch 5, bench 1): /dallas/automatic-gates, previously the generic interim CityServicePage template. Explicit route wins over the dynamic /:city/:service route. Copy in src/data/seoBatch5Content.ts.
const DallasAutomaticGatesPage = () => <SeoPageLayout page={dallasGates} />;

export default DallasAutomaticGatesPage;

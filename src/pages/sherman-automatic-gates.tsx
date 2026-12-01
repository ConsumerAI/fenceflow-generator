import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { shermanGates } from '../data/seoBatch2Content';

// New explicit route Dec 1, 2026 (SEO queue batch 2, rank 7): rebuild of
// /sherman/automatic-gates, which previously rendered the generic interim
// CityServicePage template. The explicit route wins over the dynamic
// /:city/:service route. Copy lives in src/data/seoBatch2Content.ts,
// drafted to the locked v5 standard with a dedicated uniqueness pass.
const ShermanAutomaticGatesPage = () => <SeoPageLayout page={shermanGates} />;

export default ShermanAutomaticGatesPage;

import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { gatesHub } from '../data/seoBatch2Content';

// Rebuilt Dec 1, 2026 (SEO queue batch 2, rank 4). /automatic-gates
// previously rendered the original generic page; it now renders the
// data-driven gates hub. Copy lives in src/data/seoBatch2Content.ts,
// drafted to the locked v5 standard with a dedicated uniqueness pass.
const AutomaticGatesPage = () => <SeoPageLayout page={gatesHub} />;

export default AutomaticGatesPage;

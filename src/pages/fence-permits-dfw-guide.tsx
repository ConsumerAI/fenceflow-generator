import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { permitGuide } from '../data/permitGuideContent';

// New page Dec 1, 2026 (linkable asset, link building phase 1): the DFW
// fence permit guide hub at /guides/fence-permits-dfw. A city by city
// compilation of fence permit rules drawn from OFFICIAL dossier entries
// only. Copy lives in src/data/permitGuideContent.ts.
const FencePermitsDfwGuidePage = () => <SeoPageLayout page={permitGuide} />;

export default FencePermitsDfwGuidePage;

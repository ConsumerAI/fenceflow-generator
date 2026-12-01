import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { commercialHub } from '../data/seoBatch1Content';

// New hub page component Nov 30, 2026 (SEO queue batch 1, rank 2).
// /commercial-fencing previously rendered the generic ServicePage; the
// route now points here. Copy lives in src/data/seoBatch1Content.ts.
const CommercialHubPage = () => <SeoPageLayout page={commercialHub} />;

export default CommercialHubPage;

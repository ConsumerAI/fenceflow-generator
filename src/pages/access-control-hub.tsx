import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { accessControlHub } from '../data/seoBatch3Content';

// Rebuilt Dec 1, 2026 (SEO queue batch 3, rank 9): the access control
// hub now renders the data driven page through SeoPageLayout, replacing
// the original generic ServicePage. The orphaned src/pages/access-control.tsx
// is left untouched. Copy lives in src/data/seoBatch3Content.ts.
const AccessControlHubPage = () => <SeoPageLayout page={accessControlHub} />;

export default AccessControlHubPage;

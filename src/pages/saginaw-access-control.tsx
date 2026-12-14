import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { saginawAccessControl } from '../data/seoBatch23Content';

// Access control in Saginaw (SEO queue batch 23): dedicated page
// at /saginaw/access-control, replacing the generic interim
// CityServicePage template. Copy in src/data/seoBatch23Content.ts; city
// facts from the batch 23 city dossier. Commercial-intent page
// (security fence company demand): PartnerProof off, as Sherman.
const SaginawAccessControlPage = () => <SeoPageLayout page={saginawAccessControl} />;

export default SaginawAccessControlPage;

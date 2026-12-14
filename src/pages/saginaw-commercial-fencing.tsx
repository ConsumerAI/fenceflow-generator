import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { saginawCommercial } from '../data/seoBatch23Content';

// Commercial fencing in Saginaw (SEO queue batch 23): dedicated page
// at /saginaw/commercial-fencing, replacing the generic interim
// CityServicePage template. Copy in src/data/seoBatch23Content.ts; city
// facts from the batch 23 city dossier. Commercial page: PartnerProof off.
const SaginawCommercialFencingPage = () => <SeoPageLayout page={saginawCommercial} />;

export default SaginawCommercialFencingPage;

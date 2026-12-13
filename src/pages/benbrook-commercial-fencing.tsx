import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { benbrookCommercial } from '../data/seoBatch22Content';

// Commercial fencing in Benbrook (SEO queue batch 22): dedicated page
// at /benbrook/commercial-fencing, replacing the generic interim
// CityServicePage template. Copy in src/data/seoBatch22Content.ts; city
// facts from the batch 22 city dossier. Commercial page: PartnerProof off.
const BenbrookCommercialFencingPage = () => <SeoPageLayout page={benbrookCommercial} />;

export default BenbrookCommercialFencingPage;

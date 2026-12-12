import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { fortWorthCommercial } from '../data/seoBatch21Content';

// Commercial fencing in Fort Worth (SEO queue batch 21): dedicated page
// at /fort-worth/commercial-fencing, replacing the generic interim
// CityServicePage template. Copy in src/data/seoBatch21Content.ts; city
// facts from the batch 21 city dossier. Commercial page: PartnerProof off.
const FortWorthCommercialFencingPage = () => <SeoPageLayout page={fortWorthCommercial} />;

export default FortWorthCommercialFencingPage;

import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { carrolltonCommercial } from '../data/seoBatch23Content';

// Commercial fencing in Carrollton (SEO queue batch 23): dedicated page
// at /carrollton/commercial-fencing, replacing the generic interim
// CityServicePage template. Copy in src/data/seoBatch23Content.ts; city
// facts from the batch 23 city dossier. Commercial page: PartnerProof off.
const CarrolltonCommercialFencingPage = () => <SeoPageLayout page={carrolltonCommercial} />;

export default CarrolltonCommercialFencingPage;

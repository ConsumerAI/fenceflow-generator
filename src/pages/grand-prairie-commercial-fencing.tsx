import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { grandPrairieCommercial } from '../data/seoBatch22Content';

// Commercial fencing in Grand Prairie (SEO queue batch 22): dedicated page
// at /grand-prairie/commercial-fencing, replacing the generic interim
// CityServicePage template. Copy in src/data/seoBatch22Content.ts; city
// facts from the batch 22 city dossier. Commercial page: PartnerProof off.
const GrandPrairieCommercialFencingPage = () => <SeoPageLayout page={grandPrairieCommercial} />;

export default GrandPrairieCommercialFencingPage;

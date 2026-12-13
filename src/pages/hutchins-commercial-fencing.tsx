import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { hutchinsCommercial } from '../data/seoBatch22Content';

// Commercial fencing in Hutchins (SEO queue batch 22): dedicated page
// at /hutchins/commercial-fencing, replacing the generic interim
// CityServicePage template. Copy in src/data/seoBatch22Content.ts; city
// facts from the batch 22 city dossier. Commercial page: PartnerProof off.
const HutchinsCommercialFencingPage = () => <SeoPageLayout page={hutchinsCommercial} />;

export default HutchinsCommercialFencingPage;

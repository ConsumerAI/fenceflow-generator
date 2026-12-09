import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { fairviewCommercial } from '../data/seoBatch18Content';

// Commercial fencing in Fairview (SEO queue batch 18): dedicated page at /fairview/commercial-fencing, replacing the generic interim CityServicePage template. Copy in src/data/seoBatch18Content.ts; city facts from the city dossier.
const FairviewCommercialFencingPage = () => <SeoPageLayout page={fairviewCommercial} />;

export default FairviewCommercialFencingPage;

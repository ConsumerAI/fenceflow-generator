import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { planoGates } from '../data/seoBatch25Content';

// Automatic gates in Plano (SEO queue batch 25): dedicated page
// at /plano/automatic-gates, replacing the generic interim
// CityServicePage template. Copy in src/data/seoBatch25Content.ts; city
// facts from the batch 25 city dossier. Gates page: PartnerProof on.
const PlanoAutomaticGatesPage = () => <SeoPageLayout page={planoGates} />;

export default PlanoAutomaticGatesPage;

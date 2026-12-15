import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { kellerGates } from '../data/seoBatch24Content';

// Automatic gates in Keller (SEO queue batch 24): dedicated page
// at /keller/automatic-gates, replacing the generic interim
// CityServicePage template. Copy in src/data/seoBatch24Content.ts; city
// facts from the batch 24 city dossier. Gates page: PartnerProof on.
const KellerAutomaticGatesPage = () => <SeoPageLayout page={kellerGates} />;

export default KellerAutomaticGatesPage;

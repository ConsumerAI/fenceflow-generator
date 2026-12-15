import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { forestHillGates } from '../data/seoBatch24Content';

// Automatic gates in Forest Hill (SEO queue batch 24): dedicated page
// at /forest-hill/automatic-gates, replacing the generic interim
// CityServicePage template. Copy in src/data/seoBatch24Content.ts; city
// facts from the batch 24 city dossier. Gates page: PartnerProof on.
const ForestHillAutomaticGatesPage = () => <SeoPageLayout page={forestHillGates} />;

export default ForestHillAutomaticGatesPage;

import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { eulessGates } from '../data/seoBatch25Content';

// Automatic gates in Euless (SEO queue batch 25): dedicated page
// at /euless/automatic-gates, replacing the generic interim
// CityServicePage template. Copy in src/data/seoBatch25Content.ts; city
// facts from the batch 25 city dossier. Gates page: PartnerProof on.
const EulessAutomaticGatesPage = () => <SeoPageLayout page={eulessGates} />;

export default EulessAutomaticGatesPage;

import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { arlingtonGates } from '../data/seoBatch26Content';

// Automatic gates in Arlington (SEO queue batch 26): dedicated page
// at /arlington/automatic-gates, replacing the generic interim
// CityServicePage template. Copy in src/data/seoBatch26Content.ts; city
// facts from the batch 26 city dossier. Gates page: PartnerProof on.
const ArlingtonAutomaticGatesPage = () => <SeoPageLayout page={arlingtonGates} />;

export default ArlingtonAutomaticGatesPage;

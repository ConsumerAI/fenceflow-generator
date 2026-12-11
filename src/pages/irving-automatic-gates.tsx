import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { irvingGates } from '../data/seoBatch20Content';

// Automatic gates in Irving (SEO queue batch 20): dedicated page at /irving/automatic-gates, replacing the generic interim CityServicePage template. Copy in src/data/seoBatch20Content.ts; city facts from the city dossier.
const IrvingAutomaticGatesPage = () => <SeoPageLayout page={irvingGates} />;

export default IrvingAutomaticGatesPage;

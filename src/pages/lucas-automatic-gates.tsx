import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { lucasGates } from '../data/seoBatch18Content';

// Automatic gates in Lucas (SEO queue batch 18): dedicated page at /lucas/automatic-gates, replacing the generic interim CityServicePage template. Copy in src/data/seoBatch18Content.ts; city facts from the city dossier.
const LucasAutomaticGatesPage = () => <SeoPageLayout page={lucasGates} />;

export default LucasAutomaticGatesPage;

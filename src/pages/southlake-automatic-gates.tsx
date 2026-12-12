import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { southlakeGates } from '../data/seoBatch21Content';

// Automatic gates in Southlake (SEO queue batch 21): dedicated page at
// /southlake/automatic-gates, replacing the generic interim
// CityServicePage template. Copy in src/data/seoBatch21Content.ts; city
// facts from the batch 21 city dossier.
const SouthlakeAutomaticGatesPage = () => <SeoPageLayout page={southlakeGates} />;

export default SouthlakeAutomaticGatesPage;

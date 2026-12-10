import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { sachseGates } from '../data/seoBatch19Content';

// Automatic gates in Sachse (SEO queue batch 19): dedicated page at /sachse/automatic-gates, replacing the generic interim CityServicePage template. Copy in src/data/seoBatch19Content.ts; city facts from the city dossier.
const SachseAutomaticGatesPage = () => <SeoPageLayout page={sachseGates} />;

export default SachseAutomaticGatesPage;

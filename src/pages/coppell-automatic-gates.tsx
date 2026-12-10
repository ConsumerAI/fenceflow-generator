import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { coppellGates } from '../data/seoBatch19Content';

// Automatic gates in Coppell (SEO queue batch 19): dedicated page at /coppell/automatic-gates, replacing the generic interim CityServicePage template. Copy in src/data/seoBatch19Content.ts; city facts from the city dossier.
const CoppellAutomaticGatesPage = () => <SeoPageLayout page={coppellGates} />;

export default CoppellAutomaticGatesPage;

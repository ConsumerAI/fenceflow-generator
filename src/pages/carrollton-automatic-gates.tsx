import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { carrolltonGates } from '../data/seoBatch20Content';

// Automatic gates in Carrollton (SEO queue batch 20): dedicated page at /carrollton/automatic-gates, replacing the generic interim CityServicePage template. Copy in src/data/seoBatch20Content.ts; city facts from the city dossier.
const CarrolltonAutomaticGatesPage = () => <SeoPageLayout page={carrolltonGates} />;

export default CarrolltonAutomaticGatesPage;

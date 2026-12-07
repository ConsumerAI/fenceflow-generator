import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { garlandGates } from '../data/seoBatch16Content';

// Automatic gates in Garland (SEO queue batch 16): rebuild of interim copy at /garland/automatic-gates. Copy in src/data/seoBatch16Content.ts; city facts from the city dossier.
const GarlandAutomaticGatesPage = () => <SeoPageLayout page={garlandGates} />;

export default GarlandAutomaticGatesPage;

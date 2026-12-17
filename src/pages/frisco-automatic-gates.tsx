import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { friscoAutomaticGates } from '../data/seoBatch60Content';

// Automatic Gates in Frisco (SEO queue batch 60): dedicated page at /frisco/automatic-gates.
// Copy in src/data/seoBatch60Content.ts; city facts from the batch 60
// city dossier.
const FriscoAutomaticGatesPage = () => <SeoPageLayout page={friscoAutomaticGates} />;

export default FriscoAutomaticGatesPage;

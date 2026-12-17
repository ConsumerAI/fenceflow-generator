import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { wylieGates } from '../data/seoBatch54Content';

// Automatic Gates in Wylie (SEO queue batch 54): dedicated page at /wylie/automatic-gates.
// Copy in src/data/seoBatch54Content.ts; city facts from the batch 54
// city dossier.
const WylieAutomaticGatesPage = () => <SeoPageLayout page={wylieGates} />;

export default WylieAutomaticGatesPage;

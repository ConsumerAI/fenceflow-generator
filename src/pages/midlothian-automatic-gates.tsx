import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { midlothianAutomaticGates } from '../data/seoBatch48Content';

// Automatic Gates in Midlothian (SEO queue batch 48): dedicated page at /midlothian/automatic-gates.
// Copy in src/data/seoBatch48Content.ts; city facts from the batch 48
// city dossier.
const MidlothianAutomaticGatesPage = () => <SeoPageLayout page={midlothianAutomaticGates} />;

export default MidlothianAutomaticGatesPage;

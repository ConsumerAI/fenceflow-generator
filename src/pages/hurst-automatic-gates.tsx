import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { hurstGates } from '../data/seoBatch48Content';

// Automatic Gates in Hurst (SEO queue batch 48): dedicated page at /hurst/automatic-gates.
// Copy in src/data/seoBatch48Content.ts; city facts from the batch 48
// city dossier.
const HurstAutomaticGatesPage = () => <SeoPageLayout page={hurstGates} />;

export default HurstAutomaticGatesPage;

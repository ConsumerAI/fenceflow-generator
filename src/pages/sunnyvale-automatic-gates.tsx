import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { sunnyvaleGates } from '../data/seoBatch50Content';

// Automatic Gates in Sunnyvale (SEO queue batch 50): dedicated page at /sunnyvale/automatic-gates.
// Copy in src/data/seoBatch50Content.ts; city facts from the batch 50
// city dossier.
const SunnyvaleAutomaticGatesPage = () => <SeoPageLayout page={sunnyvaleGates} />;

export default SunnyvaleAutomaticGatesPage;

import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { murphyGates } from '../data/seoBatch49Content';

// Automatic Gates in Murphy (SEO queue batch 49): dedicated page at /murphy/automatic-gates.
// Copy in src/data/seoBatch49Content.ts; city facts from the batch 49
// city dossier.
const MurphyAutomaticGatesPage = () => <SeoPageLayout page={murphyGates} />;

export default MurphyAutomaticGatesPage;

import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { cleburneGates } from '../data/seoBatch39Content';

// Automatic Gates in Cleburne (SEO queue batch 39): dedicated page at /cleburne/automatic-gates.
// Copy in src/data/seoBatch39Content.ts; city facts from the batch 39
// city dossier.
const CleburneAutomaticGatesPage = () => <SeoPageLayout page={cleburneGates} />;

export default CleburneAutomaticGatesPage;

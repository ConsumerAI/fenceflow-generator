import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { decaturGates } from '../data/seoBatch30Content';

// Automatic Gates in Decatur (SEO queue batch 30): dedicated page at /decatur/automatic-gates.
// Copy in src/data/seoBatch30Content.ts; city facts from the batch 30
// city dossier.
const DecaturAutomaticGatesPage = () => <SeoPageLayout page={decaturGates} />;

export default DecaturAutomaticGatesPage;

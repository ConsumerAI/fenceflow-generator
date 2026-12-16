import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { prosperGates } from '../data/seoBatch41Content';

// Automatic Gates in Prosper (SEO queue batch 41): dedicated page at /prosper/automatic-gates.
// Copy in src/data/seoBatch41Content.ts; city facts from the batch 41
// city dossier.
const ProsperAutomaticGatesPage = () => <SeoPageLayout page={prosperGates} />;

export default ProsperAutomaticGatesPage;

import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { dentonAutomaticGates } from '../data/seoBatch51Content';

// Automatic Gates in Denton (SEO queue batch 51): dedicated page at /denton/automatic-gates.
// Copy in src/data/seoBatch51Content.ts; city facts from the batch 51
// city dossier.
const DentonAutomaticGatesPage = () => <SeoPageLayout page={dentonAutomaticGates} />;

export default DentonAutomaticGatesPage;

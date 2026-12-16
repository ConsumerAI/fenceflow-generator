import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { kennedaleGates } from '../data/seoBatch29Content';

// Automatic Gates in Kennedale (SEO queue batch 29): dedicated page at /kennedale/automatic-gates.
// Copy in src/data/seoBatch29Content.ts; city facts from the batch 29
// city dossier.
const KennedaleAutomaticGatesPage = () => <SeoPageLayout page={kennedaleGates} />;

export default KennedaleAutomaticGatesPage;

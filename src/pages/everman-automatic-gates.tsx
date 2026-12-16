import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { evermanGates } from '../data/seoBatch36Content';

// Automatic Gates in Everman (SEO queue batch 36): dedicated page at /everman/automatic-gates.
// Copy in src/data/seoBatch36Content.ts; city facts from the batch 36
// city dossier.
const EvermanAutomaticGatesPage = () => <SeoPageLayout page={evermanGates} />;

export default EvermanAutomaticGatesPage;

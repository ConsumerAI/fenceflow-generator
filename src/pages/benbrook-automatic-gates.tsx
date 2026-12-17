import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { benbrookGates } from '../data/seoBatch52Content';

// Automatic Gates in Benbrook (SEO queue batch 52): dedicated page at /benbrook/automatic-gates.
// Copy in src/data/seoBatch52Content.ts; city facts from the batch 52
// city dossier.
const BenbrookAutomaticGatesPage = () => <SeoPageLayout page={benbrookGates} />;

export default BenbrookAutomaticGatesPage;

import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { argyleGates } from '../data/seoBatch15Content';

// Automatic gates in Argyle (SEO queue batch 15): dedicated page at /argyle/automatic-gates, replacing the generic city service copy. Copy in src/data/seoBatch15Content.ts; city facts from the city dossier.
const ArgyleAutomaticGatesPage = () => <SeoPageLayout page={argyleGates} />;

export default ArgyleAutomaticGatesPage;

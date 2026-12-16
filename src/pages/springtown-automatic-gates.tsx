import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { springtownGates } from '../data/seoBatch38Content';

// Automatic Gates in Springtown (SEO queue batch 38): dedicated page at /springtown/automatic-gates.
// Copy in src/data/seoBatch38Content.ts; city facts from the batch 38
// city dossier.
const SpringtownAutomaticGatesPage = () => <SeoPageLayout page={springtownGates} />;

export default SpringtownAutomaticGatesPage;

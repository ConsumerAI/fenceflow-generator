import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { mckinneyGates } from '../data/seoBatch39Content';

// Automatic Gates in McKinney (SEO queue batch 39): dedicated page at /mckinney/automatic-gates.
// Copy in src/data/seoBatch39Content.ts; city facts from the batch 39
// city dossier.
const MckinneyAutomaticGatesPage = () => <SeoPageLayout page={mckinneyGates} />;

export default MckinneyAutomaticGatesPage;

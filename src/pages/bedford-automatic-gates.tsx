import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { bedfordGates } from '../data/seoBatch51Content';

// Automatic Gates in Bedford (SEO queue batch 51): dedicated page at /bedford/automatic-gates.
// Copy in src/data/seoBatch51Content.ts; city facts from the batch 51
// city dossier.
const BedfordAutomaticGatesPage = () => <SeoPageLayout page={bedfordGates} />;

export default BedfordAutomaticGatesPage;

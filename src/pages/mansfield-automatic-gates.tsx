import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { mansfieldGates } from '../data/seoBatch16Content';

// Automatic gates in Mansfield (SEO queue batch 16): rebuild of interim copy at /mansfield/automatic-gates. Copy in src/data/seoBatch16Content.ts; city facts from the city dossier.
const MansfieldAutomaticGatesPage = () => <SeoPageLayout page={mansfieldGates} />;

export default MansfieldAutomaticGatesPage;

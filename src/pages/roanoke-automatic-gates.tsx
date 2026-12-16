import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { roanokeAutomaticGates } from '../data/seoBatch38Content';

// Automatic Gates in Roanoke (SEO queue batch 38): dedicated page at /roanoke/automatic-gates.
// Copy in src/data/seoBatch38Content.ts; city facts from the batch 38
// city dossier.
const RoanokeAutomaticGatesPage = () => <SeoPageLayout page={roanokeAutomaticGates} />;

export default RoanokeAutomaticGatesPage;

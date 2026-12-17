import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { mesquiteAutomaticGates } from '../data/seoBatch50Content';

// Automatic Gates in Mesquite (SEO queue batch 50): dedicated page at /mesquite/automatic-gates.
// Copy in src/data/seoBatch50Content.ts; city facts from the batch 50
// city dossier.
const MesquiteAutomaticGatesPage = () => <SeoPageLayout page={mesquiteAutomaticGates} />;

export default MesquiteAutomaticGatesPage;

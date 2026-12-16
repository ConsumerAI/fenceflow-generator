import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { kennedaleStaining } from '../data/seoBatch42Content';

// Fence Staining in Kennedale (SEO queue batch 42): dedicated page at /kennedale/fence-staining.
// Copy in src/data/seoBatch42Content.ts; city facts from the batch 42
// city dossier.
const KennedaleFenceStainingPage = () => <SeoPageLayout page={kennedaleStaining} />;

export default KennedaleFenceStainingPage;

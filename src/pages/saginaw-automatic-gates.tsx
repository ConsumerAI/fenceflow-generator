import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { saginawGates } from '../data/seoBatch31Content';

// Automatic Gates in Saginaw (SEO queue batch 31): dedicated page at /saginaw/automatic-gates.
// Copy in src/data/seoBatch31Content.ts; city facts from the batch 31
// city dossier.
const SaginawAutomaticGatesPage = () => <SeoPageLayout page={saginawGates} />;

export default SaginawAutomaticGatesPage;

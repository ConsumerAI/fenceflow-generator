import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { cleburneRepair } from '../data/seoBatch17Content';

// Fence repair in Cleburne (SEO queue batch 17): dedicated new page at /cleburne/fence-repair. Copy in src/data/seoBatch17Content.ts; city facts from the city dossier.
const CleburneFenceRepairPage = () => <SeoPageLayout page={cleburneRepair} />;

export default CleburneFenceRepairPage;

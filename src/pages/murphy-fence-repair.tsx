import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { murphyRepair } from '../data/seoBatch57Content';

// Fence Repair in Murphy (SEO queue batch 57): dedicated page at /murphy/fence-repair.
// Copy in src/data/seoBatch57Content.ts; city facts from the batch 57
// city dossier.
const MurphyFenceRepairPage = () => <SeoPageLayout page={murphyRepair} />;

export default MurphyFenceRepairPage;

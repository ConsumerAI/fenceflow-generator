import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { crowleyRepair } from '../data/seoBatch45Content';

// Fence Repair in Crowley (SEO queue batch 45): dedicated page at /crowley/fence-repair.
// Copy in src/data/seoBatch45Content.ts; city facts from the batch 45
// city dossier.
const CrowleyFenceRepairPage = () => <SeoPageLayout page={crowleyRepair} />;

export default CrowleyFenceRepairPage;

import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { eulessRepair } from '../data/seoBatch45Content';

// Fence Repair in Euless (SEO queue batch 45): dedicated page at /euless/fence-repair.
// Copy in src/data/seoBatch45Content.ts; city facts from the batch 45
// city dossier.
const EulessFenceRepairPage = () => <SeoPageLayout page={eulessRepair} />;

export default EulessFenceRepairPage;

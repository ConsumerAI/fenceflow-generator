import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { forneyRepair } from '../data/seoBatch28Content';

// Fence repair in Forney (SEO queue batch 28): dedicated page
// at /forney/fence-repair, a new page for a proven repair target.
// Copy in src/data/seoBatch28Content.ts; city facts from the batch 28
// city dossier. Repair page: PartnerProof on.
const ForneyFenceRepairPage = () => <SeoPageLayout page={forneyRepair} />;

export default ForneyFenceRepairPage;

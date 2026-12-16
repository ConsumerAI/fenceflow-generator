import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { farmersBranchRepair } from '../data/seoBatch28Content';

// Fence repair in Farmers Branch (SEO queue batch 28): dedicated page
// at /farmers-branch/fence-repair, a new page for a proven repair target.
// Copy in src/data/seoBatch28Content.ts; city facts from the batch 28
// city dossier. Repair page: PartnerProof on.
const FarmersBranchFenceRepairPage = () => <SeoPageLayout page={farmersBranchRepair} />;

export default FarmersBranchFenceRepairPage;

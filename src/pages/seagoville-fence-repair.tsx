import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { seagovilleRepair } from '../data/seoBatch24Content';

// Fence repair in Seagoville (SEO queue batch 24): dedicated page
// at /seagoville/fence-repair, a new page for a proven repair target.
// Copy in src/data/seoBatch24Content.ts; city facts from the batch 24
// city dossier. Repair page: PartnerProof on.
const SeagovilleFenceRepairPage = () => <SeoPageLayout page={seagovilleRepair} />;

export default SeagovilleFenceRepairPage;

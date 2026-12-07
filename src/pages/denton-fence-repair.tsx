import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { dentonRepair } from '../data/seoBatch16Content';

// Fence repair in Denton (SEO queue batch 16): dedicated new page at /denton/fence-repair. Copy in src/data/seoBatch16Content.ts; city facts from the city dossier.
const DentonFenceRepairPage = () => <SeoPageLayout page={dentonRepair} />;

export default DentonFenceRepairPage;

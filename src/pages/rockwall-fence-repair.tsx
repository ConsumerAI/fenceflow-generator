import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { rockwallRepair } from '../data/seoBatch15Content';

// Fence repair in Rockwall (SEO queue batch 15): dedicated new page at /rockwall/fence-repair. Copy in src/data/seoBatch15Content.ts; city facts from the city dossier.
const RockwallFenceRepairPage = () => <SeoPageLayout page={rockwallRepair} />;

export default RockwallFenceRepairPage;

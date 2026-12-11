import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { denisonRepair } from '../data/seoBatch20Content';

// Fence repair in Denison (SEO queue batch 20): dedicated page at /denison/fence-repair, replacing the generic interim CityServicePage template. Copy in src/data/seoBatch20Content.ts; city facts from the city dossier.
const DenisonFenceRepairPage = () => <SeoPageLayout page={denisonRepair} />;

export default DenisonFenceRepairPage;

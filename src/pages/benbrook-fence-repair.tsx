import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { benbrookRepair } from '../data/seoBatch19Content';

// Fence repair in Benbrook (SEO queue batch 19): new dedicated page at /benbrook/fence-repair. Copy in src/data/seoBatch19Content.ts; city facts from the city dossier.
const BenbrookFenceRepairPage = () => <SeoPageLayout page={benbrookRepair} />;

export default BenbrookFenceRepairPage;

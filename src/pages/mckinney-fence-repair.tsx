import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { mckinneyRepair } from '../data/seoBatch27Content';

// Fence repair in McKinney (SEO queue batch 27): new dedicated page at /mckinney/fence-repair. Explicit route wins over the dynamic /:city/:service route. Copy in src/data/seoBatch27Content.ts; city facts from the city dossier.
const McKinneyFenceRepairPage = () => <SeoPageLayout page={mckinneyRepair} />;

export default McKinneyFenceRepairPage;

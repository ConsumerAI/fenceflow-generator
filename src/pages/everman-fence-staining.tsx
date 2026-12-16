import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { evermanStaining } from '../data/seoBatch26Content';

// Fence staining in Everman (SEO queue batch 26): dedicated page
// at /everman/fence-staining. Copy in src/data/seoBatch26Content.ts;
// city facts from the batch 26 city dossier. Staining page:
// PartnerProof on.
const EvermanFenceStainingPage = () => <SeoPageLayout page={evermanStaining} />;

export default EvermanFenceStainingPage;

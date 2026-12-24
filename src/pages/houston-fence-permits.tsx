import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { houstonPermits } from '../data/seoBatch61Content';

// Fence permits in Houston (SEO batch 61): dedicated page
// at /houston/fence-permits. Copy in
// src/data/seoBatch61Content.ts; city facts from the batch 61 city
// dossier. Permits page: PartnerProof on.
const HoustonFencePermitsPage = () => <SeoPageLayout page={houstonPermits} />;

export default HoustonFencePermitsPage;

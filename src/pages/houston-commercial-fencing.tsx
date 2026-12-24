import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { houstonCommercial } from '../data/seoBatch62Content';

// Commercial fencing in Houston (SEO batch 62): dedicated page
// at /houston/commercial-fencing. Copy in
// src/data/seoBatch62Content.ts; city facts from the batch 62 city
// dossier. Commercial page: PartnerProof off.
const HoustonCommercialFencingPage = () => <SeoPageLayout page={houstonCommercial} />;

export default HoustonCommercialFencingPage;

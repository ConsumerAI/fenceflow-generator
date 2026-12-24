import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { houstonHub } from '../data/seoBatch61Content';

// Houston city hub (SEO batch 61): dedicated page at /houston, the
// Texas statewide Layer 1 anchor hub. Copy in
// src/data/seoBatch61Content.ts; city facts from the batch 61 city
// dossier. Hub page: PartnerProof on.
const HoustonPage = () => <SeoPageLayout page={houstonHub} />;

export default HoustonPage;

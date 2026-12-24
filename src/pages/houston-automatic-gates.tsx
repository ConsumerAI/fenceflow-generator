import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { houstonGates } from '../data/seoBatch62Content';

// Automatic gates in Houston (SEO batch 62): dedicated page
// at /houston/automatic-gates. Copy in
// src/data/seoBatch62Content.ts; city facts from the batch 62 city
// dossier. Gates page: PartnerProof on.
const HoustonAutomaticGatesPage = () => <SeoPageLayout page={houstonGates} />;

export default HoustonAutomaticGatesPage;

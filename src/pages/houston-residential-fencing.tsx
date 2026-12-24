import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { houstonResidential } from '../data/seoBatch61Content';

// Residential fencing in Houston (SEO batch 61): dedicated page
// at /houston/residential-fencing. Copy in
// src/data/seoBatch61Content.ts; city facts from the batch 61 city
// dossier. Residential page: PartnerProof on.
const HoustonResidentialFencingPage = () => <SeoPageLayout page={houstonResidential} />;

export default HoustonResidentialFencingPage;

import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { houstonAccess } from '../data/seoBatch62Content';

// Access control in Houston (SEO batch 62): dedicated page
// at /houston/access-control. Copy in
// src/data/seoBatch62Content.ts; city facts from the batch 62 city
// dossier. Access control page: PartnerProof off.
const HoustonAccessControlPage = () => <SeoPageLayout page={houstonAccess} />;

export default HoustonAccessControlPage;

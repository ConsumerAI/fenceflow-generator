import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { whiteSettlementGates } from '../data/seoBatch25Content';

// Automatic gates in White Settlement (SEO queue batch 25): dedicated
// page at /white-settlement/automatic-gates, replacing the generic
// interim CityServicePage template. Copy in
// src/data/seoBatch25Content.ts; city facts from the batch 25 city
// dossier. Gates page: PartnerProof on.
const WhiteSettlementAutomaticGatesPage = () => <SeoPageLayout page={whiteSettlementGates} />;

export default WhiteSettlementAutomaticGatesPage;

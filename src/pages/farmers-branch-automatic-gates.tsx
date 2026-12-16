import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { farmersBranchGates } from '../data/seoBatch33Content';

// Automatic Gates in Farmers Branch (SEO queue batch 33): dedicated page at /farmers-branch/automatic-gates.
// Copy in src/data/seoBatch33Content.ts; city facts from the batch 33
// city dossier.
const FarmersBranchAutomaticGatesPage = () => <SeoPageLayout page={farmersBranchGates} />;

export default FarmersBranchAutomaticGatesPage;

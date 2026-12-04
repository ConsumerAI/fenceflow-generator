import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { farmersBranchCommercial } from '../data/seoBatch13Content';

// Commercial fencing in Farmers Branch (SEO queue batch 13): dedicated rebuild replacing the generic interim CityServicePage template at /farmers-branch/commercial-fencing. Explicit route wins over the dynamic /:city/:service route. Copy in src/data/seoBatch13Content.ts; city facts from the city dossier.
const FarmersBranchCommercialFencingPage = () => <SeoPageLayout page={farmersBranchCommercial} />;

export default FarmersBranchCommercialFencingPage;

import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { argyleCommercial } from '../data/seoBatch12Content';

// Commercial fencing in Argyle (SEO queue batch 12): dedicated rebuild replacing the generic interim CityServicePage template at /argyle/commercial-fencing. Explicit route wins over the dynamic /:city/:service route. Copy in src/data/seoBatch12Content.ts; city facts from the city dossier.
const ArgyleCommercialFencingPage = () => <SeoPageLayout page={argyleCommercial} />;

export default ArgyleCommercialFencingPage;

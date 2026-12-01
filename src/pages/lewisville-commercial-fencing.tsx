import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { lewisvilleCommercial } from '../data/seoBatch6Content';

// Commercial fencing in Lewisville (SEO queue batch 6): dedicated rebuild replacing the generic interim CityServicePage template at /lewisville/commercial-fencing. Explicit route wins over the dynamic /:city/:service route. Copy in src/data/seoBatch6Content.ts.
const LewisvilleCommercialFencingPage = () => <SeoPageLayout page={lewisvilleCommercial} />;

export default LewisvilleCommercialFencingPage;

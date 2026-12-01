import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { shermanCommercial } from '../data/seoBatch6Content';

// Commercial fencing in Sherman (SEO queue batch 6): dedicated rebuild replacing the generic interim CityServicePage template at /sherman/commercial-fencing. Explicit route wins over the dynamic /:city/:service route. Copy in src/data/seoBatch6Content.ts.
const ShermanCommercialFencingPage = () => <SeoPageLayout page={shermanCommercial} />;

export default ShermanCommercialFencingPage;

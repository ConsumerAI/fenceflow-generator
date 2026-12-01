import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { nrhCommercial } from '../data/seoBatch7Content';

// Commercial fencing in North Richland Hills (SEO queue batch 7): dedicated rebuild replacing the generic interim CityServicePage template at /north-richland-hills/commercial-fencing. Explicit route wins over the dynamic /:city/:service route. Copy in src/data/seoBatch7Content.ts.
const NorthRichlandHillsCommercialFencingPage = () => <SeoPageLayout page={nrhCommercial} />;

export default NorthRichlandHillsCommercialFencingPage;

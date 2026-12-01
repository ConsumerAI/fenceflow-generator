import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { planoCommercial } from '../data/seoBatch6Content';

// Commercial fencing in Plano (SEO queue batch 6): dedicated rebuild replacing the generic interim CityServicePage template at /plano/commercial-fencing. Explicit route wins over the dynamic /:city/:service route. Copy in src/data/seoBatch6Content.ts.
const PlanoCommercialFencingPage = () => <SeoPageLayout page={planoCommercial} />;

export default PlanoCommercialFencingPage;

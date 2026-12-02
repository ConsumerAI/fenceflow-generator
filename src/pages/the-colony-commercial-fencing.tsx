import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { theColonyCommercial } from '../data/seoBatch10Content';

// Commercial fencing in The Colony (SEO queue batch 10): dedicated rebuild replacing the generic interim CityServicePage template at /the-colony/commercial-fencing. Explicit route wins over the dynamic /:city/:service route. Copy in src/data/seoBatch10Content.ts; city facts from the city dossier.
const TheColonyCommercialFencingPage = () => <SeoPageLayout page={theColonyCommercial} />;

export default TheColonyCommercialFencingPage;

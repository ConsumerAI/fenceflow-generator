import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { friscoCommercial } from '../data/seoBatch9Content';

// Commercial fencing in Frisco (SEO queue batch 9): dedicated rebuild replacing the generic interim CityServicePage template at /frisco/commercial-fencing. Explicit route wins over the dynamic /:city/:service route. Copy in src/data/seoBatch9Content.ts; city facts from the city dossier.
const FriscoCommercialFencingPage = () => <SeoPageLayout page={friscoCommercial} />;

export default FriscoCommercialFencingPage;

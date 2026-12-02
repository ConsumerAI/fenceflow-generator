import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { southlakeCommercial } from '../data/seoBatch11Content';

// Commercial fencing in Southlake (SEO queue batch 11): dedicated rebuild replacing the generic interim CityServicePage template at /southlake/commercial-fencing. Explicit route wins over the dynamic /:city/:service route. Copy in src/data/seoBatch11Content.ts; city facts from the city dossier.
const SouthlakeCommercialFencingPage = () => <SeoPageLayout page={southlakeCommercial} />;

export default SouthlakeCommercialFencingPage;

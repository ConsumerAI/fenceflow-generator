import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { gainesvilleCommercial } from '../data/seoBatch14Content';

// Commercial fencing in Gainesville (SEO queue batch 14): dedicated rebuild replacing the generic interim CityServicePage template at /gainesville/commercial-fencing. Explicit route wins over the dynamic /:city/:service route. Copy in src/data/seoBatch14Content.ts; city facts from the city dossier.
const GainesvilleCommercialFencingPage = () => <SeoPageLayout page={gainesvilleCommercial} />;

export default GainesvilleCommercialFencingPage;

import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { aledoGates } from '../data/seoBatch10Content';

// Automatic gates in Aledo (SEO queue batch 10): dedicated rebuild replacing the generic interim CityServicePage template at /aledo/automatic-gates. Explicit route wins over the dynamic /:city/:service route. Copy in src/data/seoBatch10Content.ts; city facts from the city dossier.
const AledoAutomaticGatesPage = () => <SeoPageLayout page={aledoGates} />;

export default AledoAutomaticGatesPage;

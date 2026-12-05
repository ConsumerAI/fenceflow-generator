import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { grandPrairieGates } from '../data/seoBatch14Content';

// Automatic gates in Grand Prairie (SEO queue batch 14): dedicated rebuild replacing the generic interim CityServicePage template at /grand-prairie/automatic-gates. Explicit route wins over the dynamic /:city/:service route. Copy in src/data/seoBatch14Content.ts; city facts from the city dossier.
const GrandPrairieAutomaticGatesPage = () => <SeoPageLayout page={grandPrairieGates} />;

export default GrandPrairieAutomaticGatesPage;

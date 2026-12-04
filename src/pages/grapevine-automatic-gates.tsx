import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { grapevineGates } from '../data/seoBatch13Content';

// Automatic gates in Grapevine (SEO queue batch 13): dedicated rebuild replacing the generic interim CityServicePage template at /grapevine/automatic-gates. Explicit route wins over the dynamic /:city/:service route. Copy in src/data/seoBatch13Content.ts; city facts from the city dossier.
const GrapevineAutomaticGatesPage = () => <SeoPageLayout page={grapevineGates} />;

export default GrapevineAutomaticGatesPage;

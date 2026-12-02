import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { northRichlandHillsGates } from '../data/seoBatch10Content';

// Automatic gates in North Richland Hills (SEO queue batch 10): dedicated rebuild replacing the generic interim CityServicePage template at /north-richland-hills/automatic-gates. Explicit route wins over the dynamic /:city/:service route. Copy in src/data/seoBatch10Content.ts; city facts from the city dossier.
const NorthRichlandHillsAutomaticGatesPage = () => <SeoPageLayout page={northRichlandHillsGates} />;

export default NorthRichlandHillsAutomaticGatesPage;

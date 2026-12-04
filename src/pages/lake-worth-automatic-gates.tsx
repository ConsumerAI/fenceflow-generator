import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { lakeWorthGates } from '../data/seoBatch13Content';

// Automatic gates in Lake Worth (SEO queue batch 13): dedicated rebuild replacing the generic interim CityServicePage template at /lake-worth/automatic-gates. Explicit route wins over the dynamic /:city/:service route. Copy in src/data/seoBatch13Content.ts; city facts from the city dossier.
const LakeWorthAutomaticGatesPage = () => <SeoPageLayout page={lakeWorthGates} />;

export default LakeWorthAutomaticGatesPage;

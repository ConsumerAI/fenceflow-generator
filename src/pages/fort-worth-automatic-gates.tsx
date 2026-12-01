import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { fortWorthGates } from '../data/seoBatch6Content';

// Automatic gates in Fort Worth (SEO queue batch 6): rebuild of the interim CityServicePage copy at /fort-worth/automatic-gates. Explicit route wins over the dynamic /:city/:service route. Copy in src/data/seoBatch6Content.ts.
const FortWorthAutomaticGatesPage = () => <SeoPageLayout page={fortWorthGates} />;

export default FortWorthAutomaticGatesPage;

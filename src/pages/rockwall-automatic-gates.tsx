import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { rockwallGates } from '../data/seoBatch27Content';

// Automatic gates in Rockwall (SEO queue batch 27): dedicated rebuild replacing the generic interim CityServicePage template at /rockwall/automatic-gates. Explicit route wins over the dynamic /:city/:service route. Copy in src/data/seoBatch27Content.ts; city facts from the city dossier.
const RockwallAutomaticGatesPage = () => <SeoPageLayout page={rockwallGates} />;

export default RockwallAutomaticGatesPage;

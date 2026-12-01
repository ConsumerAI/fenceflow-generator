import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { flowerMoundGates } from '../data/seoBatch9Content';

// Automatic gates in Flower Mound (SEO queue batch 9): dedicated rebuild replacing the generic interim CityServicePage template at /flower-mound/automatic-gates. Explicit route wins over the dynamic /:city/:service route. Copy in src/data/seoBatch9Content.ts; town facts from the town dossier.
const FlowerMoundAutomaticGatesPage = () => <SeoPageLayout page={flowerMoundGates} />;

export default FlowerMoundAutomaticGatesPage;

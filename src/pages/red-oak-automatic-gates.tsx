import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { redOakGates } from '../data/seoBatch8Content';

// Rebuild (SEO queue batch 8): automatic gates in Red Oak at /red-oak/automatic-gates, replacing the generic interim city by service copy. The explicit route wins over the dynamic /:city/:service route. Copy in src/data/seoBatch8Content.ts; city facts from the city dossier.
const RedOakAutomaticGatesPage = () => <SeoPageLayout page={redOakGates} />;

export default RedOakAutomaticGatesPage;

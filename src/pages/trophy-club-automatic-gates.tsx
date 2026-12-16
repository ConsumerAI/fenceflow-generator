import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { trophyClubGates } from '../data/seoBatch27Content';

// Automatic gates in Trophy Club (SEO queue batch 27): dedicated rebuild replacing the generic interim CityServicePage template at /trophy-club/automatic-gates. Explicit route wins over the dynamic /:city/:service route. Copy in src/data/seoBatch27Content.ts; city facts from the city dossier.
const TrophyClubAutomaticGatesPage = () => <SeoPageLayout page={trophyClubGates} />;

export default TrophyClubAutomaticGatesPage;

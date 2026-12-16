import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { granburyGates } from '../data/seoBatch32Content';

// Automatic Gates in Granbury (SEO queue batch 32): dedicated page at /granbury/automatic-gates.
// Copy in src/data/seoBatch32Content.ts; city facts from the batch 32
// city dossier.
const GranburyAutomaticGatesPage = () => <SeoPageLayout page={granburyGates} />;

export default GranburyAutomaticGatesPage;

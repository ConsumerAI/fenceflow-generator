import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { friscoAccessControl } from '../data/seoBatch33Content';

// Access Control in Frisco (SEO queue batch 33): dedicated page at /frisco/access-control.
// Copy in src/data/seoBatch33Content.ts; city facts from the batch 33
// city dossier.
const FriscoAccessControlPage = () => <SeoPageLayout page={friscoAccessControl} />;

export default FriscoAccessControlPage;

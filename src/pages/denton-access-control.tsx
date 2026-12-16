import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { dentonAccessControl } from '../data/seoBatch33Content';

// Access Control in Denton (SEO queue batch 33): dedicated page at /denton/access-control.
// Copy in src/data/seoBatch33Content.ts; city facts from the batch 33
// city dossier.
const DentonAccessControlPage = () => <SeoPageLayout page={dentonAccessControl} />;

export default DentonAccessControlPage;

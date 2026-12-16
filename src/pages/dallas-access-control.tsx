import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { dallasAccessControl } from '../data/seoBatch34Content';

// Access Control in Dallas (SEO queue batch 34): dedicated page at /dallas/access-control.
// Copy in src/data/seoBatch34Content.ts; city facts from the batch 34
// city dossier.
const DallasAccessControlPage = () => <SeoPageLayout page={dallasAccessControl} />;

export default DallasAccessControlPage;

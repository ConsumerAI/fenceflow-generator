import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { fortWorthAccessControl } from '../data/seoBatch32Content';

// Access Control in Fort Worth (SEO queue batch 32): dedicated page at /fort-worth/access-control.
// Copy in src/data/seoBatch32Content.ts; city facts from the batch 32
// city dossier.
const FortWorthAccessControlPage = () => <SeoPageLayout page={fortWorthAccessControl} />;

export default FortWorthAccessControlPage;

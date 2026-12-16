import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { roanokeAccessControl } from '../data/seoBatch31Content';

// Access Control in Roanoke (SEO queue batch 31): dedicated page at /roanoke/access-control.
// Copy in src/data/seoBatch31Content.ts; city facts from the batch 31
// city dossier.
const RoanokeAccessControlPage = () => <SeoPageLayout page={roanokeAccessControl} />;

export default RoanokeAccessControlPage;

import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { shermanAccessControl } from '../data/seoBatch6Content';

// Access control in Sherman (SEO queue batch 6): rebuild of the interim CityServicePage copy at /sherman/access-control. Explicit route wins over the dynamic /:city/:service route. Copy in src/data/seoBatch6Content.ts.
const ShermanAccessControlPage = () => <SeoPageLayout page={shermanAccessControl} />;

export default ShermanAccessControlPage;

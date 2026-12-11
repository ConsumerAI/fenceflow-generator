import React from 'react';
import SeoPageLayout from '../components/SeoPageLayout';
import { securityFencing } from '../data/seoEliteE1Content';

// New service page Dec 11, 2026 (SEO elite pass E1): /security-fencing
// owns the security fencing intent family that previously split between
// the Arlington and Mansfield city hubs. Copy lives in
// src/data/seoEliteE1Content.ts.
const SecurityFencingPage = () => <SeoPageLayout page={securityFencing} />;

export default SecurityFencingPage;

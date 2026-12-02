import React from 'react';
import { Helmet } from 'react-helmet-async';
import PoolComplianceChecker from '../components/PoolComplianceChecker';

// Chromeless embed endpoint (embed wave 2, Dec 1, 2026). Third party
// sites iframe this page, so it renders the tool alone: no Navbar, no
// Footer, just the pool compliance checker on a neutral backdrop.
// Framing is explicitly allowed for this path only in vercel.json
// (frame-ancestors *). noindex: this is a tool endpoint for
// embedding, not a search landing page. The landing page at
// /tools/pool-compliance is the public, indexable page.
const EmbedPoolCompliancePage = () => {
  return (
    <>
      <Helmet>
        <title>Texas Pool Fence Compliance Checker | Fences Texas</title>
        <meta
          name="description"
          content="Free Texas pool fence compliance checker from Fences Texas. Answer for your pool and get a plain language readout against Texas Health and Safety Code Chapter 757."
        />
        <meta name="robots" content="noindex" />
      </Helmet>
      <main className="min-h-screen bg-[#f6f2ec] px-3 py-4">
        <PoolComplianceChecker embed />
      </main>
    </>
  );
};

export default EmbedPoolCompliancePage;

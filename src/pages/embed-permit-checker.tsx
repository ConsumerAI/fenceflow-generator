import React from 'react';
import { Helmet } from 'react-helmet-async';
import PermitChecker from '../components/PermitChecker';

// Chromeless embed endpoint (Dec 1, 2026). Third party sites iframe this
// page, so it renders the tool alone: no Navbar, no Footer, just the
// permit checker on a neutral backdrop. Framing is explicitly allowed
// for this path only in vercel.json (frame-ancestors *). noindex: this
// is a tool endpoint for embedding, not a search landing page. The
// landing page at /tools/permit-checker is the public, indexable page.
const EmbedPermitCheckerPage = () => {
  return (
    <>
      <Helmet>
        <title>DFW Fence Permit Checker | Fences Texas</title>
        <meta
          name="description"
          content="Free DFW fence permit checker from Fences Texas. Pick your city, the work, and the height, and get the permit answer from the city's own published rules."
        />
        <meta name="robots" content="noindex" />
      </Helmet>
      <main className="min-h-screen bg-[#f6f2ec] px-3 py-4">
        <PermitChecker embed />
      </main>
    </>
  );
};

export default EmbedPermitCheckerPage;

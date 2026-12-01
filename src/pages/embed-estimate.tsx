import React from 'react';
import { Helmet } from 'react-helmet-async';
import EmbedEstimate from '../components/EmbedEstimate';

// Chromeless embed endpoint (Nov 30, 2026). Third party sites iframe this
// page, so it renders the widget alone: no Navbar, no Footer, no link
// farm, just the tool on a neutral backdrop. Framing is explicitly
// allowed for this path only in vercel.json (frame-ancestors *).
// noindex: this is a tool endpoint for embedding, not a search landing
// page. The webmaster page at /embed is the public, indexable page.
const EmbedEstimatePage = () => {
  return (
    <>
      <Helmet>
        <title>Fence Cost Estimate Calculator | Fences Texas</title>
        <meta
          name="description"
          content="Free fence cost estimate calculator from Fences Texas. Enter footage, material, and gates for a ballpark range for a Dallas Fort Worth fence."
        />
        <meta name="robots" content="noindex" />
      </Helmet>
      <main className="min-h-screen bg-[#f6f2ec] px-3 py-4">
        <EmbedEstimate />
      </main>
    </>
  );
};

export default EmbedEstimatePage;

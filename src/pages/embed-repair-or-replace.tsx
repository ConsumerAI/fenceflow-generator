import React from 'react';
import { Helmet } from 'react-helmet-async';
import RepairReplaceChecker from '../components/RepairReplaceChecker';

// Chromeless embed endpoint (Dec 1, 2026). Third party sites iframe this
// page, so it renders the tool alone: no Navbar, no Footer, just the
// repair or replace checker on a neutral backdrop. Framing is explicitly
// allowed for this path only in vercel.json (frame-ancestors *).
// noindex: this is a tool endpoint for embedding, not a search landing
// page. The landing page at /tools/repair-or-replace is the public,
// indexable page.
const EmbedRepairReplacePage = () => {
  return (
    <>
      <Helmet>
        <title>Fence Repair or Replace Checker | Fences Texas</title>
        <meta
          name="description"
          content="Free fence repair or replace checker from Fences Texas. Six questions built on the posts, the damage pattern, and the fence's age, with the reasoning shown."
        />
        <meta name="robots" content="noindex" />
      </Helmet>
      <main className="min-h-screen bg-[#f6f2ec] px-3 py-4">
        <RepairReplaceChecker embed />
      </main>
    </>
  );
};

export default EmbedRepairReplacePage;

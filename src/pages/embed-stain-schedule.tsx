import React from 'react';
import { Helmet } from 'react-helmet-async';
import StainScheduleCalculator from '../components/StainScheduleCalculator';

// Chromeless embed endpoint (embed wave 2, Dec 1, 2026). Third party
// sites iframe this page, so it renders the tool alone: no Navbar, no
// Footer, just the stain schedule calculator on a neutral backdrop.
// Framing is explicitly allowed for this path only in vercel.json
// (frame-ancestors *). noindex: this is a tool endpoint for
// embedding, not a search landing page. The landing page at
// /tools/stain-schedule is the public, indexable page.
const EmbedStainSchedulePage = () => {
  return (
    <>
      <Helmet>
        <title>Fence Stain Schedule Calculator | Fences Texas</title>
        <meta
          name="description"
          content="Free fence stain schedule calculator from Fences Texas. Wood, finish, sun, and the last stain date in; a restain window and the reasons behind it out."
        />
        <meta name="robots" content="noindex" />
      </Helmet>
      <main className="min-h-screen bg-[#f6f2ec] px-3 py-4">
        <StainScheduleCalculator embed />
      </main>
    </>
  );
};

export default EmbedStainSchedulePage;

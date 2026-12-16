import React, { useEffect, useRef, useState } from 'react';

// Shared host for the fence calculator tool (Dec 16, 2026): the
// homepage's hero instance of the tool. The tool itself ships as a
// self-contained static file (public/fence-calculator-tool.html) and
// runs in the iframe below.
//
// This component is a straight port of the iframe host block on
// src/pages/fence-calculator.tsx (the Gate 1 landing page): same
// TOOL_SRC, same query string pass-through, same fb-focus-mode
// handler with the visualViewport fit, same sizing. The calculator
// page deliberately keeps its own inline copy of this block and is
// not refactored to consume this component: that page is the paid
// test's landing surface and stays byte-identical. The duplication
// is intentional.
//
// The page query string (UTMs from ads or shares) is passed through
// to the tool frame, and the tool records it on the lead row, so
// calculator leads carry the same attribution as form leads.

const TOOL_SRC = '/fence-calculator-tool.html';

const CalculatorTool = () => {
  const [toolSrc, setToolSrc] = useState(TOOL_SRC);
  const toolFrameRef = useRef<HTMLIFrameElement | null>(null);

  useEffect(() => {
    // Carry this page's query string (UTMs, campaign tags) into the
    // tool so a lead from the calculator is attributed exactly like a
    // lead from any other page on the site.
    if (window.location.search) {
      setToolSrc(TOOL_SRC + window.location.search);
    }
  }, []);

  // Full-viewport focus mode (Dec 11, 2026): on a phone, once the yard
  // loads, the tool asks for the whole viewport so drawing feels like
  // an app instead of a window inside a page. The tool posts
  // {type: 'fb-focus-mode', on} and this host stretches its frame:
  // fixed, inset 0, 100dvw by 100dvh, page scroll locked behind it.
  // The tool's X posts on: false; the frame returns to its place in
  // the page and the scroll position the visitor left is restored.
  // The fixed overlay is the baseline on every phone browser (iPhone
  // Safari has no element fullscreen); nothing here depends on the
  // Fullscreen API. Desktop never sends the message, and the width
  // check below is a second guard.
  useEffect(() => {
    const frame = toolFrameRef.current;
    if (!frame) return;
    let active = false;
    let savedScrollY = 0;
    let prevFrameCss = '';
    let prevHtmlOverflow = '';
    let prevBodyOverflow = '';
    // iPhone Safari's bottom toolbar can overlap a 100dvh frame: dvh is
    // the layout height, and the toolbar covers part of it while it is
    // shown. While focus is on, pin the frame to the visual viewport
    // (the part of the screen the visitor actually sees) and refit on
    // every visual viewport change, so the tool's bottom bar never sits
    // under the browser chrome. Falls back to the 100dvh sizing when
    // visualViewport is unavailable.
    const vv = window.visualViewport;
    const fitFrame = () => {
      if (!active || !vv) return;
      frame.style.width = vv.width + 'px';
      frame.style.height = vv.height + 'px';
      frame.style.left = vv.offsetLeft + 'px';
      frame.style.top = vv.offsetTop + 'px';
    };
    const restore = () => {
      if (!active) return;
      active = false;
      if (vv) {
        vv.removeEventListener('resize', fitFrame);
        vv.removeEventListener('scroll', fitFrame);
      }
      frame.style.cssText = prevFrameCss;
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      window.scrollTo(0, savedScrollY);
    };
    const onMessage = (ev: MessageEvent) => {
      if (ev.source !== frame.contentWindow) return;
      const data = ev.data as { type?: string; on?: boolean } | null;
      if (!data || data.type !== 'fb-focus-mode') return;
      if (data.on) {
        if (active || window.innerWidth > 700) return;
        active = true;
        savedScrollY = window.scrollY;
        prevFrameCss = frame.style.cssText;
        prevHtmlOverflow = document.documentElement.style.overflow;
        prevBodyOverflow = document.body.style.overflow;
        frame.style.position = 'fixed';
        frame.style.top = '0';
        frame.style.left = '0';
        frame.style.width = '100dvw';
        frame.style.height = '100dvh';
        frame.style.minHeight = '0';
        frame.style.zIndex = '9999';
        frame.style.borderRadius = '0';
        document.documentElement.style.overflow = 'hidden';
        document.body.style.overflow = 'hidden';
        fitFrame();
        if (vv) {
          vv.addEventListener('resize', fitFrame);
          vv.addEventListener('scroll', fitFrame);
        }
      } else {
        restore();
      }
    };
    window.addEventListener('message', onMessage);
    return () => {
      window.removeEventListener('message', onMessage);
      restore();
    };
  }, []);

  return (
    <iframe
      ref={toolFrameRef}
      data-fc-tool="true"
      src={toolSrc}
      title="Fence calculator: draw your fence line on your yard and see your estimate"
      className="w-full block bg-[#0b1c2c] sm:rounded-xl shadow-md"
      style={{ height: 'min(880px, calc(100vh - 110px))', minHeight: '560px', border: 0 }}
      loading="eager"
    />
  );
};

export default CalculatorTool;

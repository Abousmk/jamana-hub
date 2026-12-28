"use client";

import { useCallback, useEffect, useRef } from "react";
import Script from "next/script";
import { useLang } from "@/lib/i18n";
import { getTallyEmbedSrc, getTallyFormUrl } from "@/lib/tally";

const WIDGET_SRC = "https://tally.so/widgets/embed.js";
const WIDGET_TIMEOUT_MS = 6000;

export default function TallyEmbed({ title, fallbackLabel, heading }) {
  const { lang } = useLang();
  const frameRef = useRef(null);

  // Tally's widget only auto-sizes frames that have no `src` yet, so the
  // widget must be the one to set it. Setting it here leaves the frame at a
  // fixed height with an inner scrollbar.
  const loadWithWidget = useCallback(() => {
    window.Tally?.loadEmbeds();
  }, []);

  const loadWithoutWidget = useCallback(() => {
    const frame = frameRef.current;
    if (!frame || frame.src || window.Tally) return;
    frame.src = frame.dataset.tallySrc;
  }, []);

  useEffect(() => {
    loadWithWidget();
    const timer = window.setTimeout(loadWithoutWidget, WIDGET_TIMEOUT_MS);
    return () => window.clearTimeout(timer);
  }, [lang, loadWithWidget, loadWithoutWidget]);

  return (
    <div className="min-w-0">
      <div className="border border-gold/40 bg-green-deep px-3 py-6 sm:px-10 sm:py-10">
        {heading ? (
          <>
            <h2 className="title-m px-2 sm:px-0">{heading}</h2>
            <div className="join-dots" aria-hidden="true" />
          </>
        ) : null}
        <iframe
          key={lang}
          ref={frameRef}
          data-tally-src={getTallyEmbedSrc(lang)}
          title={title}
          className="tally-frame"
        />
      </div>
      <p className="mt-6">
        <a
          href={getTallyFormUrl(lang)}
          target="_blank"
          rel="noopener noreferrer"
          className="text-link"
        >
          {fallbackLabel}
        </a>
      </p>
      <Script
        src={WIDGET_SRC}
        strategy="afterInteractive"
        onReady={loadWithWidget}
        onError={loadWithoutWidget}
      />
    </div>
  );
}

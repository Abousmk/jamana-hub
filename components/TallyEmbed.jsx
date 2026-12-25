"use client";

import { useEffect, useSyncExternalStore } from "react";
import Script from "next/script";
import { useLang } from "@/lib/i18n";
import { getTallyEmbedSrc } from "@/lib/tally";

function loadTallyEmbeds() {
  if (typeof window === "undefined") return;
  if (window.Tally?.loadEmbeds) {
    window.Tally.loadEmbeds();
    return;
  }
  document.querySelectorAll("iframe[data-tally-src]:not([src])").forEach((iframe) => {
    iframe.src = iframe.dataset.tallySrc;
  });
}

function subscribeMounted(onStoreChange) {
  queueMicrotask(onStoreChange);
  return () => {};
}

export default function TallyEmbed({ title }) {
  const { lang } = useLang();
  const mounted = useSyncExternalStore(subscribeMounted, () => true, () => false);

  useEffect(() => {
    if (!mounted) return;
    loadTallyEmbeds();
  }, [mounted, lang]);

  const embedSrc = getTallyEmbedSrc(lang);

  return (
    <>
      <div className="w-full min-h-[320px] min-w-0 max-w-full overflow-x-auto">
        {mounted ? (
          <iframe
            key={lang}
            data-tally-src={embedSrc}
            loading="lazy"
            width="100%"
            height="200"
            frameBorder="0"
            marginHeight={0}
            marginWidth={0}
            title={title}
            className="w-full max-w-full border-0"
            style={{ touchAction: "pan-y" }}
          />
        ) : (
          <div className="min-h-[320px] w-full" aria-hidden="true" />
        )}
      </div>
      <Script
        src="https://tally.so/widgets/embed.js"
        strategy="afterInteractive"
        onLoad={loadTallyEmbeds}
      />
    </>
  );
}

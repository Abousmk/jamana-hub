"use client";

import { GUIDE_PDF_URL } from "@/lib/guide";
import { useLang } from "@/lib/i18n";
import { SOCIAL } from "@/lib/social";
import SectionEyebrow from "@/components/ui/SectionEyebrow";

const outlineLinkClass =
  "inline-flex min-h-11 items-center justify-center rounded-full border border-gold/40 bg-transparent px-5 py-3 text-center font-util text-[0.75rem] uppercase tracking-[0.14em] text-cream/90 transition-[background-color,color,border-color,transform] duration-300 hover:border-gold hover:bg-gold hover:text-green-abyss focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-green-abyss active:scale-[0.98] sm:px-7 sm:tracking-[0.25em] sm:text-[0.8125rem]";

export default function GuideBlock({ level = 2 }) {
  const { t } = useLang();
  const g = t.guide;
  const Title = level === 1 ? "h1" : "h2";
  const titleClass =
    level === 1
      ? "type-h2 type-stack-title title-display text-balance"
      : "font-display text-[clamp(1.6rem,3vw,2.2rem)] leading-tight text-cream text-balance mt-4";

  return (
    <div id="guide">
      <SectionEyebrow>{g.eyebrow}</SectionEyebrow>
      <Title className={titleClass}>{g.title}</Title>
      <p className="type-lede type-measure type-stack-copy text-pretty">{g.lede}</p>
      <p className="type-body type-measure type-stack-copy text-pretty">{g.body}</p>
      {GUIDE_PDF_URL ? (
        <p className="mt-6">
          <a
            href={GUIDE_PDF_URL}
            className={outlineLinkClass}
            {...(GUIDE_PDF_URL.startsWith("/")
              ? { download: "33-noms.pdf" }
              : { target: "_blank", rel: "noopener noreferrer" })}
          >
            {g.download}
          </a>
        </p>
      ) : (
        <p className="type-small type-measure type-stack-copy">{g.pdfPending}</p>
      )}
      <div className="mt-6">
        <a
          href={SOCIAL.instagram.href}
          target="_blank"
          rel="noopener noreferrer"
          className={outlineLinkClass}
        >
          {g.cta}
          <span aria-hidden="true" className="ml-2">
            ↗
          </span>
        </a>
      </div>
    </div>
  );
}

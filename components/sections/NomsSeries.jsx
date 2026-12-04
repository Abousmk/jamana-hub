"use client";

import { useLang } from "@/lib/i18n";
import { SOCIAL } from "@/lib/social";
import SectionEyebrow from "@/components/ui/SectionEyebrow";
import TextVeil from "@/components/ui/TextVeil";
import Reveal from "@/components/ui/Reveal";
import GoldButton from "@/components/ui/GoldButton";
import GuideBlock from "@/components/sections/GuideBlock";

const outlineLinkClass =
  "inline-flex min-h-11 items-center justify-center rounded-full border border-gold/40 bg-transparent px-5 py-3 text-center font-util text-[0.75rem] uppercase tracking-[0.14em] text-cream/90 transition-[background-color,color,border-color,transform] duration-300 hover:border-gold hover:bg-gold hover:text-green-abyss focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-green-abyss active:scale-[0.98] sm:px-7 sm:tracking-[0.25em] sm:text-[0.8125rem]";

export default function NomsSeries({ variant = "home" }) {
  const { t } = useLang();
  const n = t.noms;
  const g = t.guide;
  const page = variant === "page";

  const body = (
    <>
      <Reveal>
        <TextVeil tone={page ? "deep" : "abyss"} size="title">
          <SectionEyebrow>{n.eyebrow}</SectionEyebrow>
          {page ? (
            <h1 className="type-h2 type-stack-title title-display text-balance">{n.title}</h1>
          ) : (
            <h2 className="type-h2 type-stack-title title-display text-balance">{n.title}</h2>
          )}
          <p className="type-lede type-measure type-stack-copy text-pretty">{n.lede}</p>
          {page ? <p className="type-body type-measure type-stack-copy text-pretty">{n.more}</p> : null}
        </TextVeil>
      </Reveal>

      <ol className="mt-12 grid list-none gap-8 p-0 md:mt-16 md:grid-cols-3 md:gap-10">
        {n.points.map((point) => (
          <li key={point.k} className="border-t border-gold/[0.12] pt-6">
            <Reveal>
              <TextVeil tone={page ? "deep" : "abyss"} size="card">
                <span className="font-display text-[1.75rem] leading-none text-gold/40" aria-hidden="true">
                  {point.k}
                </span>
                <h3 className="mt-3 font-display text-[clamp(1.25rem,2vw,1.5rem)] leading-snug text-cream">
                  <span className="sr-only">{point.k} — </span>
                  {point.t}
                </h3>
                <p className="type-body mt-3">{point.d}</p>
              </TextVeil>
            </Reveal>
          </li>
        ))}
      </ol>

      <Reveal className="mt-10">
        <a
          href={SOCIAL.instagram.href}
          target="_blank"
          rel="noopener noreferrer"
          className={outlineLinkClass}
        >
          {n.cta}
          <span aria-hidden="true" className="ml-2">
            ↗
          </span>
        </a>
      </Reveal>

      {page ? (
        <div className="mt-16 border-t border-gold/[0.12] pt-12 md:mt-20 md:pt-16">
          <GuideBlock />
        </div>
      ) : (
        <div className="mt-16 border-t border-gold/[0.12] pt-12 md:mt-20">
          <Reveal>
            <TextVeil tone="abyss" size="title">
              <SectionEyebrow>{g.eyebrow}</SectionEyebrow>
              <h3 className="title-display mt-4 text-balance font-display text-[clamp(1.8rem,4vw,2.6rem)] font-normal leading-[1.1] text-cream">
                {g.title}
              </h3>
              <p className="type-body type-measure type-stack-copy text-pretty">{g.homeBody}</p>
            </TextVeil>
          </Reveal>
          <div className="mt-6 flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <GoldButton href="/guide" className="!px-6 !py-3">
              {g.homeLink}
            </GoldButton>
          </div>
        </div>
      )}
    </>
  );

  if (page) return body;

  return (
    <section id="noms" className="section-breath-alt section-rule">
      <div className="section-breath-content py-28 md:py-36">{body}</div>
    </section>
  );
}

"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useLang } from "@/lib/i18n";
import { withLocale } from "@/lib/locale";
import Parallax from "@/components/ui/Parallax";

function LegalSection({ section }) {
  return (
    <section className="mt-10 first:mt-0">
      <h2 className="font-display text-[clamp(1.35rem,2.5vw,1.75rem)] leading-tight text-cream">
        {section.title}
      </h2>
      {section.paragraphs?.map((p) => (
        <p
          key={p}
          className="type-body type-measure type-justify type-stack-copy break-words"
        >
          {p}
        </p>
      ))}
      {section.items?.length ? (
        <ul className="type-body mt-4 list-disc space-y-2 pl-5 [overflow-wrap:anywhere]">
          {section.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      ) : null}
      {section.closing?.map((p) => (
        <p
          key={p}
          className="type-body type-measure type-justify type-stack-copy break-words"
        >
          {p}
        </p>
      ))}
    </section>
  );
}

export default function LegalDocument({ doc }) {
  const { lang } = useLang();

  return (
    <>
      <Navbar />
      <main className="section-solid relative min-h-screen max-w-full overflow-x-clip">
        <article className="section-breath-content pt-24 pb-16 md:pt-28 md:pb-20">
          <Parallax distance={10}>
            <h1 className="type-h2 title-display">
              {doc.title}
            </h1>
          </Parallax>
          <p className="type-small type-stack-copy uppercase tracking-[0.25em]">
            {doc.lastUpdated}
          </p>
          {doc.disclaimer ? (
            <p className="type-body type-measure type-stack-copy mt-4 text-cream/70">
              {doc.disclaimer}
            </p>
          ) : null}

          <div className="mt-10 border-t border-gold/[0.12] pt-10">
            {doc.sections.map((section) => (
              <LegalSection key={section.title} section={section} />
            ))}
          </div>

          <Link
            href={withLocale("/", lang)}
            className="mt-12 inline-block font-util text-[0.9375rem] uppercase tracking-[0.14em] text-gold transition-opacity duration-300 hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-green-abyss"
          >
            ← {doc.back}
          </Link>
        </article>
      </main>
      <Footer />
    </>
  );
}

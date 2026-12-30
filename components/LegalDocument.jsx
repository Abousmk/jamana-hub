"use client";

import Link from "next/link";
import { useLang } from "@/lib/i18n";
import { CONTACT_EMAIL } from "@/lib/legal";
import { withLocale } from "@/lib/locale";

function WithEmailLink({ text }) {
  const [before, after] = text.split(CONTACT_EMAIL);
  if (after === undefined) return text;
  return (
    <>
      {before}
      <a href={`mailto:${CONTACT_EMAIL}`} className="text-link">
        {CONTACT_EMAIL}
      </a>
      {after}
    </>
  );
}

function LegalSection({ section }) {
  return (
    <section className="border-t border-gold/45 py-10 first:border-t-0 first:pt-0">
      <h2 className="title-s">{section.title}</h2>
      {section.paragraphs?.map((p) => (
        <p key={p} className="copy mt-4 break-words">
          <WithEmailLink text={p} />
        </p>
      ))}
      {section.items?.length ? (
        <ul className="copy mt-4 list-disc space-y-2 pl-5 text-pretty [overflow-wrap:anywhere]">
          {section.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      ) : null}
      {section.closing?.map((p) => (
        <p key={p} className="copy mt-4 break-words">
          <WithEmailLink text={p} />
        </p>
      ))}
    </section>
  );
}

export default function LegalDocument({ doc }) {
  const { lang } = useLang();

  return (
    <article className="shell page page-split">
      <div className="page-split-title">
        <h1 className="title-l">{doc.title}</h1>
        <p className="note mt-5">{doc.lastUpdated}</p>
        <p className="mt-6">
          <Link href={withLocale("/", lang)} className="text-link">
            {doc.back}
          </Link>
        </p>
      </div>
      <div>
        {doc.sections.map((section) => (
          <LegalSection key={section.title} section={section} />
        ))}
      </div>
    </article>
  );
}

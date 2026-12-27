"use client";

import Link from "next/link";
import TallyEmbed from "@/components/TallyEmbed";
import { useLang } from "@/lib/i18n";
import { withLocale } from "@/lib/locale";

export default function PostulerView() {
  const { t, lang } = useLang();
  const p = t.postuler;

  return (
    <div className="shell page page-split">
      <div className="page-split-title">
        <h1 className="title-l">{p.title}</h1>
        <p className="lede mt-5 text-gold-light">{t.footer.tagline}</p>
        <p className="mt-6">
          <Link href={withLocale("/", lang)} className="text-link">
            {p.back}
          </Link>
        </p>
      </div>
      <div className="join-form" data-lenis-prevent>
        <TallyEmbed title={p.title} fallbackLabel={p.fallback} />
      </div>
    </div>
  );
}

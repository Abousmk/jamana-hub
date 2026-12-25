"use client";

import Link from "next/link";
import NameOfDay from "@/components/sections/NameOfDay";
import Reveal from "@/components/ui/Reveal";
import { useLang } from "@/lib/i18n";
import { withLocale } from "@/lib/locale";

export default function NamesTeaser() {
  const { t, lang } = useLang();
  const n = t.noms99;

  return (
    <section className="section">
      <div className="shell grid gap-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,6fr)] lg:items-end lg:gap-20">
        <Reveal>
          <h2 className="title-l">{n.title}</h2>
          <p className="copy mt-6">{n.body}</p>
          <p className="mt-6">
            <Link
              href={withLocale("/media", lang)}
              className="text-link inline-flex min-h-11 items-center"
            >
              {n.ctaMedia}
            </Link>
          </p>
        </Reveal>
        <div className="lg:text-right [&_[dir=rtl]]:text-left lg:[&_[dir=rtl]]:text-right">
          <NameOfDay />
        </div>
      </div>
    </section>
  );
}

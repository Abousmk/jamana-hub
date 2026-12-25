"use client";

import Link from "next/link";
import Star from "@/components/ui/Star";
import { useLang } from "@/lib/i18n";
import { withLocale } from "@/lib/locale";

export default function NotFoundView() {
  const { t, lang } = useLang();
  const n = t.notFound;

  return (
    <section className="hero">
      <div className="hero-sky" aria-hidden="true">
        <div className="hero-star opacity-60">
          <div className="turn-slow h-full">
            <Star rings={4} draw />
          </div>
        </div>
      </div>
      <div className="shell relative">
        <h1 className="title-l max-w-[14ch]">{n.title}</h1>
        <p className="lede mt-6 max-w-[36ch]">{n.body}</p>
        <div className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-5">
          <Link href={withLocale("/", lang)} className="btn">
            {n.home}
          </Link>
          <Link href={withLocale("/postuler", lang)} className="text-link">
            {t.hero.cta}
          </Link>
        </div>
      </div>
    </section>
  );
}

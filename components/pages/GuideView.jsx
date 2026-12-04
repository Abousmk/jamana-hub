"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GuideBlock from "@/components/sections/GuideBlock";
import { useLang } from "@/lib/i18n";
import { withLocale } from "@/lib/locale";

export default function GuideView() {
  const { t, lang } = useLang();

  return (
    <>
      <Navbar />
      <main className="section-solid relative min-h-screen max-w-full overflow-x-clip">
        <article className="section-breath-content pt-24 pb-16 md:pt-28 md:pb-20">
          <GuideBlock level={1} />
          <Link
            href={withLocale("/", lang)}
            className="mt-12 inline-block font-util text-[0.9375rem] uppercase tracking-[0.14em] text-gold transition-opacity duration-300 hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-green-abyss"
          >
            ← {t.guide.back}
          </Link>
        </article>
      </main>
      <Footer />
    </>
  );
}

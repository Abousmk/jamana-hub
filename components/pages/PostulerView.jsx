"use client";

import Link from "next/link";
import { useLang } from "@/lib/i18n";
import { withLocale } from "@/lib/locale";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TallyEmbed from "@/components/TallyEmbed";
import Parallax from "@/components/ui/Parallax";

export default function PostulerView() {
  const { t, lang } = useLang();

  return (
    <>
      <Navbar />
      <main className="section-solid relative flex min-h-screen max-w-full flex-col overflow-x-clip pt-16 md:pt-[4.5rem]">
        <div className="section-breath-content flex flex-1 flex-col items-center py-8">
          <Parallax distance={10} className="w-full">
            <h1 className="type-h2 title-display max-w-full text-center">
              {t.postuler.title}
            </h1>
          </Parallax>
          <div className="mt-8 w-full min-w-0 max-w-2xl overflow-x-clip rounded-2xl border border-green-line bg-green-deep px-3 py-4 sm:px-5 sm:py-6">
            <TallyEmbed title={t.postuler.title} />
          </div>
          <Link
            href={withLocale("/", lang)}
            className="mt-6 font-util text-xs uppercase tracking-[0.14em] text-gold transition-opacity duration-300 hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-green-abyss"
          >
            ← {t.postuler.back}
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}

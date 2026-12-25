"use client";

import Footer from "@/components/Footer";
import LangSuggestBanner from "@/components/LangSuggestBanner";
import Navbar from "@/components/Navbar";
import { LangProvider, useLang } from "@/lib/i18n";

function SkipLink() {
  const { t } = useLang();
  return (
    <a href="#contenu" className="skip-link">
      {t.nav.skip}
    </a>
  );
}

export default function Providers({ children }) {
  return (
    <LangProvider>
      <SkipLink />
      <LangSuggestBanner />
      <Navbar />
      <main id="contenu" tabIndex={-1}>
        {children}
      </main>
      <Footer />
    </LangProvider>
  );
}

"use client";

import Footer from "@/components/Footer";
import LangSuggestBanner from "@/components/LangSuggestBanner";
import Loader from "@/components/Loader";
import Navbar from "@/components/Navbar";
import SmoothScroll from "@/components/SmoothScroll";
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
      <SmoothScroll>
        <Loader />
        <SkipLink />
        <LangSuggestBanner />
        <Navbar />
        <main id="contenu" tabIndex={-1}>
          {children}
        </main>
        <Footer />
      </SmoothScroll>
    </LangProvider>
  );
}

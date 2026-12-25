"use client";

import { LangProvider } from "@/lib/i18n";
import LangSuggestBanner from "@/components/LangSuggestBanner";

export default function Providers({ children }) {
  return (
    <LangProvider>
      <LangSuggestBanner />
      {children}
    </LangProvider>
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LANG_STORAGE_KEY, useLang } from "@/lib/i18n";
import { stripLocalePrefix, withLocale } from "@/lib/locale";

const OTHER = {
  fr: { lang: "en", short: "EN", name: "English" },
  en: { lang: "fr", short: "FR", name: "Français" },
};

/** Link to the current page in the other language. */
export default function LanguageLink({ short = false, className = "quiet-link" }) {
  const { lang } = useLang();
  const pathname = usePathname() || "/";
  const other = OTHER[lang];

  return (
    <Link
      href={withLocale(stripLocalePrefix(pathname), other.lang)}
      hrefLang={other.lang}
      lang={other.lang}
      onClick={() => {
        try {
          window.localStorage.setItem(LANG_STORAGE_KEY, other.lang);
        } catch {
          /* storage can be blocked; the link still works */
        }
      }}
      className={className}
    >
      {short ? (
        <>
          {other.short}
          <span className="sr-only"> ({other.name})</span>
        </>
      ) : (
        other.name
      )}
    </Link>
  );
}

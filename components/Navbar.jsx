"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import LanguageLink from "@/components/LanguageLink";
import Logo from "@/components/ui/Logo";
import { useLang } from "@/lib/i18n";
import { stripLocalePrefix, withLocale } from "@/lib/locale";
import { NAV_LINKS } from "@/lib/navLinks";

export default function Navbar() {
  const { t, lang } = useLang();
  const current = stripLocalePrefix(usePathname() || "/");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="site-header" data-scrolled={scrolled}>
      <div className="shell flex items-center justify-between gap-2">
        <Link href={withLocale("/", lang)} className="shrink-0">
          <Logo priority className="arrive" />
        </Link>
        <nav aria-label={t.nav.label}>
          <ul className="flex items-center gap-x-[clamp(0.5rem,3.6vw-0.2rem,1.25rem)] text-[clamp(1rem,4.6vw,1.125rem)] md:gap-10">
            {NAV_LINKS.filter(({ href }) => href !== "/").map(({ key, href }) => (
              <li key={key}>
                <Link
                  href={withLocale(href, lang)}
                  aria-current={current === href ? "page" : undefined}
                  className="quiet-link"
                >
                  {t.nav[key]}
                </Link>
              </li>
            ))}
            <li>
              <LanguageLink short />
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

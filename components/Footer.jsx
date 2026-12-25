"use client";

import Link from "next/link";
import LanguageLink from "@/components/LanguageLink";
import Logo from "@/components/ui/Logo";
import { useLang } from "@/lib/i18n";
import { CONTACT_EMAIL } from "@/lib/legal";
import { withLocale } from "@/lib/locale";
import { NAV_LINKS } from "@/lib/navLinks";
import { SOCIAL_LINKS } from "@/lib/social";

export default function Footer() {
  const { t, lang } = useLang();
  const f = t.footer;

  return (
    <footer className="border-t border-gold/45 bg-green-abyss">
      <div className="shell py-14 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,6fr)_minmax(0,7fr)] lg:gap-20">
          <div>
            <Link href={withLocale("/", lang)} className="inline-block">
              <Logo />
            </Link>
            <p className="lede mt-6">{f.tagline}</p>
            <p className="note mt-2">{f.location}</p>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-[auto_auto_1fr] sm:gap-x-14">
            <nav aria-label={f.nav}>
              <ul>
                {NAV_LINKS.map(({ key, href }) => (
                  <li key={key}>
                    <Link href={withLocale(href, lang)} className="quiet-link">
                      {t.nav[key]}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <nav aria-label={f.follow}>
              <ul>
                {SOCIAL_LINKS.map(({ label, href }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="quiet-link"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="col-span-2 sm:col-span-1 lg:justify-self-end">
              <a href={`mailto:${CONTACT_EMAIL}`} className="quiet-link">
                {CONTACT_EMAIL}
              </a>
            </div>
          </div>
        </div>

        <div className="note mt-14 flex flex-col gap-x-8 gap-y-1 border-t border-gold/45 pt-6 md:flex-row md:items-center">
          <Link href={withLocale("/mentions-legales", lang)} className="quiet-link">
            {f.legal.notice}
          </Link>
          <Link href={withLocale("/confidentialite", lang)} className="quiet-link">
            {f.legal.privacy}
          </Link>
          <LanguageLink />
          <p className="mt-4 md:mt-0 md:ml-auto">{f.copyright}</p>
        </div>
      </div>
    </footer>
  );
}

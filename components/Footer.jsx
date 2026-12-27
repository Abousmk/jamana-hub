"use client";

import Link from "next/link";
import LanguageLink from "@/components/LanguageLink";
import HoverWordmark from "@/components/ui/HoverWordmark";
import Logo from "@/components/ui/Logo";
import SocialIcon from "@/components/ui/SocialIcons";
import { useLang } from "@/lib/i18n";
import { CONTACT_EMAIL } from "@/lib/legal";
import { withLocale } from "@/lib/locale";
import { NAV_LINKS } from "@/lib/navLinks";
import { SOCIAL_LINKS } from "@/lib/social";

/** Its own framed block, so the page visibly ends before it starts. */
export default function Footer() {
  const { t, lang } = useLang();
  const f = t.footer;

  return (
    <footer className="site-footer screen">
      <div className="footer-panel screen-reveal">
        <div className="footer-top">
          <div>
            <Link href={withLocale("/", lang)} className="inline-block">
              <Logo />
            </Link>
            <p className="title-m mt-7 max-w-[20ch] text-balance">{f.tagline}</p>
          </div>

          <nav aria-label={f.nav}>
            <ul className="footer-links">
              {NAV_LINKS.map(({ key, href }) => (
                <li key={key}>
                  <Link href={withLocale(href, lang)} className="quiet-link">
                    {t.nav[key]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer-links">
            <a href={`mailto:${CONTACT_EMAIL}`} className="quiet-link">
              {CONTACT_EMAIL}
            </a>
            <p>{f.location}</p>
          </div>
        </div>

        <div className="footer-meta">
          <ul className="footer-social" aria-label={f.follow}>
            {SOCIAL_LINKS.map(({ label, href }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social-link"
                >
                  <SocialIcon name={label} />
                  <span className="sr-only">{label}</span>
                </a>
              </li>
            ))}
          </ul>
          <div className="footer-legal">
            <Link href={withLocale("/mentions-legales", lang)} className="quiet-link">
              {f.legal.notice}
            </Link>
            <Link href={withLocale("/confidentialite", lang)} className="quiet-link">
              {f.legal.privacy}
            </Link>
            <LanguageLink />
            <p className="note">{f.copyright}</p>
          </div>
        </div>

        <div className="footer-rule" aria-hidden="true" />
        <HoverWordmark />
      </div>
    </footer>
  );
}

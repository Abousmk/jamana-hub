"use client";

import Image from "next/image";
import Link from "next/link";
import { useLang } from "@/lib/i18n";
import { NAV_LINKS } from "@/lib/navLinks";
import { withLocale } from "@/lib/locale";
import { ACTIVE_SOCIAL_LINKS } from "@/lib/social";
import { EMBLEM_SRC, IMAGE_QUALITY } from "@/lib/imageConfig";
import LanguageToggle from "@/components/LanguageToggle";
import SectionEyebrow from "@/components/ui/SectionEyebrow";
import { useMotionActive } from "@/lib/useMotionActive";
import { cn } from "@/lib/utils";

const FOOTER_NAV = [
  ...NAV_LINKS,
  { key: "guide", href: "/guide" },
  { key: "postuler", href: "/postuler" },
];

function footerLinkClass(motionActive) {
  return cn(
    "type-body",
    "transition-[transform,color] duration-300",
    "hover:text-gold",
    motionActive && "hover:translate-x-[3px]",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-green-abyss",
  );
}

function legalLinkClass() {
  return cn(
    "type-small",
    "transition-colors duration-300 hover:text-gold",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-green-abyss",
  );
}

function CoordLine({ label, value, align = "start" }) {
  return (
    <p
      className={cn(
        "type-small min-w-0 max-w-full break-words text-center uppercase tracking-[0.25em]",
        align === "start" && "sm:text-left",
        align === "end" && "sm:text-right",
      )}
    >
      <span className="text-gold/70">{label}</span>
      <span aria-hidden="true"> — </span>
      <span>{value}</span>
    </p>
  );
}

export default function Footer() {
  const { t, lang } = useLang();
  const { motionActive } = useMotionActive();
  const links = t.footer.links;
  const linkClass = footerLinkClass(motionActive);

  return (
    <footer className="relative isolate w-full max-w-full overflow-x-clip border-t border-gold/[0.12] bg-green-abyss">
      <div className="relative z-10 mx-auto w-full min-w-0 max-w-[1400px] px-page pt-12 pb-6 md:pt-16 md:pb-8">
        <div className="grid w-full min-w-0 grid-cols-1 gap-10 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] md:gap-10 lg:gap-16">
          <div className="min-w-0 max-w-full">
            <Link
              href={withLocale("/", lang)}
              className="inline-flex max-w-full min-w-0 items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-green-abyss"
            >
              <Image
                src={EMBLEM_SRC}
                alt=""
                width={42}
                height={42}
                quality={IMAGE_QUALITY.emblem}
                sizes="42px"
                className="h-9 w-9 shrink-0 object-contain sm:h-[42px] sm:w-[42px]"
              />
              <span className="min-w-0 font-display text-[1.75rem] leading-none sm:text-[2rem]">
                <span className="italic text-cream">Jamana</span>{" "}
                <span className="text-gold">Hub</span>
              </span>
            </Link>

            <p className="mt-4 font-display text-[1.1rem] italic leading-snug text-gold-light">
              {t.footer.tagline}
            </p>
            <p className="type-body mt-4 max-w-[45ch]">
              {t.footer.blurb}
            </p>
          </div>

          <div className="min-w-0 max-w-full">
            <div className="grid w-full min-w-0 grid-cols-2 gap-6 sm:gap-8">
              <div className="min-w-0 max-w-full">
                <SectionEyebrow>{t.footer.nav}</SectionEyebrow>
                <nav
                  className="mt-4 flex flex-col items-start gap-3.5"
                  aria-label={t.footer.nav}
                >
                  {FOOTER_NAV.map(({ key, href }) => (
                    <Link
                      key={key}
                      href={withLocale(href, lang)}
                      className={linkClass}
                    >
                      {links[key]}
                    </Link>
                  ))}
                </nav>
              </div>

              <div className="min-w-0 max-w-full">
                <SectionEyebrow>{t.footer.follow}</SectionEyebrow>
                <nav
                  className="mt-4 flex flex-col items-start gap-3.5"
                  aria-label={t.footer.follow}
                >
                  {ACTIVE_SOCIAL_LINKS.map(({ label, href }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={linkClass}
                    >
                      {label}
                    </a>
                  ))}
                </nav>
                <p className="type-small mt-3.5 leading-snug">
                  {t.footer.comingSoon}
                </p>
              </div>
            </div>

            <div className="mt-10 flex flex-col items-center md:mt-12">
              <SectionEyebrow>{t.footer.location}</SectionEyebrow>
              <p className="type-body mt-4 max-w-[45ch] text-center">
                {t.footer.privateNote}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex min-w-0 max-w-full flex-col items-center gap-3 sm:mt-14 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
          <CoordLine
            label={t.footer.coordMontrealLabel}
            value={t.footer.coordMontreal}
            align="start"
          />
          <CoordLine
            label={t.footer.coordMeccaLabel}
            value={t.footer.coordMecca}
            align="end"
          />
        </div>
      </div>

      <div className="relative z-10 border-t border-gold/[0.12]">
        <div className="mx-auto grid w-full min-w-0 max-w-[1400px] grid-cols-1 items-center gap-4 px-page py-6 text-center md:grid-cols-3 md:gap-6 md:py-7">
          <nav
            className="flex min-w-0 flex-wrap items-center justify-center gap-x-3 gap-y-1 md:justify-start"
            aria-label={t.footer.legal.navLabel}
          >
            <Link
              href={withLocale("/mentions-legales", lang)}
              className={legalLinkClass()}
            >
              {t.footer.legal.notice}
            </Link>
            <span className="text-cream/25" aria-hidden="true">
              ·
            </span>
            <Link
              href={withLocale("/confidentialite", lang)}
              className={legalLinkClass()}
            >
              {t.footer.legal.privacy}
            </Link>
          </nav>

          <p className="type-small min-w-0 md:text-center">
            {t.footer.copyright}
          </p>

          <div className="flex justify-center md:justify-end">
            <LanguageToggle />
          </div>
        </div>
      </div>
    </footer>
  );
}

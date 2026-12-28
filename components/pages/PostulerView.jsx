"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { MotionConfig, motion } from "framer-motion";
import TallyEmbed from "@/components/TallyEmbed";
import SocialIcon from "@/components/ui/SocialIcons";
import { useLang } from "@/lib/i18n";
import { CONTACT_EMAIL } from "@/lib/legal";
import { withLocale } from "@/lib/locale";
import { SOCIAL_LINKS } from "@/lib/social";

const Globe = dynamic(() => import("@/components/ui/Globe"), { ssr: false });

const HANDLES = {
  Instagram: "@jamanahub",
  Threads: "@jamanahub",
  TikTok: "@jamana.hub",
  YouTube: "@Jamanahub",
};

const fadeUp = (i = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.8, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] },
});

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true">
      <rect x="3.5" y="5.5" width="17" height="13" rx="1" />
      <path d="m4 6.5 8 6.5 8-6.5" />
    </svg>
  );
}

function ContactLink({ href, icon, name, value, external }) {
  const target = external ? { target: "_blank", rel: "noopener noreferrer" } : {};
  return (
    <li>
      <a href={href} {...target} className="join-contact">
        <span className="join-icon">{icon}</span>
        <span className="min-w-0">
          <span className="join-contact-name">{name}</span>
          <span className="join-contact-value">{value}</span>
        </span>
      </a>
    </li>
  );
}

/** Loads the globe only once its place on the page is near the screen. */
function LazyGlobe({ label, city }) {
  const ref = useRef(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setNear(true);
        observer.disconnect();
      },
      { rootMargin: "300px" },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="join-globe">
      {near ? <Globe label={label} city={city} /> : null}
    </div>
  );
}

export default function PostulerView() {
  const { t, lang } = useLang();
  const p = t.postuler;

  return (
    <MotionConfig reducedMotion="user">
      <div className="shell page join">
        <header className="join-head">
          <motion.p className="join-pill" {...fadeUp(0)}>
            {p.pill}
          </motion.p>
          <motion.h1 className="title-l join-title" {...fadeUp(1)}>
            {p.title}
          </motion.h1>
          <motion.p className="lede join-lead" {...fadeUp(2)}>
            {p.description}
          </motion.p>
        </header>

        <div className="join-grid">
          <motion.aside className="join-side" {...fadeUp(1)} viewport={{ once: true, amount: "some" }}>
            <h2 className="title-m">{p.contactTitle}</h2>
            <p className="copy mt-3">{p.contactLead}</p>
            <ul className="join-contacts">
              <ContactLink
                href={`mailto:${CONTACT_EMAIL}`}
                icon={<MailIcon />}
                name={p.emailLabel}
                value={CONTACT_EMAIL}
              />
              {SOCIAL_LINKS.map(({ label, href }) => (
                <ContactLink
                  key={label}
                  href={href}
                  icon={<SocialIcon name={label} />}
                  name={label}
                  value={HANDLES[label] || label}
                  external
                />
              ))}
            </ul>
            <LazyGlobe label={p.globeLabel} city={p.globeCity} />
          </motion.aside>

          <motion.div
            className="join-form"
            data-lenis-prevent
            {...fadeUp(2)}
            viewport={{ once: true, amount: "some" }}
          >
            <TallyEmbed title={p.title} heading={p.formTitle} fallbackLabel={p.fallback} />
            <p className="mt-4">
              <Link href={withLocale("/", lang)} className="text-link">
                {p.back}
              </Link>
            </p>
          </motion.div>
        </div>
      </div>
    </MotionConfig>
  );
}

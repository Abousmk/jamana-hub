"use client";

import Link from "next/link";
import Film from "@/components/ui/Film";
import { useLang } from "@/lib/i18n";
import { withLocale } from "@/lib/locale";

export default function Hero() {
  const { t, lang } = useLang();

  return (
    <section className="scene scene-first">
      <Film />
      <div className="shell scene-split">
        <div>
          <h1 className="title-hero">
            {t.hero.titleLines.map((line, i) => (
              <span key={line} className="rise-line block" style={{ "--i": i }}>
                {line}{" "}
              </span>
            ))}
          </h1>
          <p className="lede rise-line mt-5 md:mt-7" style={{ "--i": 4 }}>
            {t.hero.subtitle}
          </p>
        </div>
        <div className="rise-line shrink-0" style={{ "--i": 5 }}>
          <Link href={withLocale("/postuler", lang)} className="btn">
            {t.hero.cta}
          </Link>
        </div>
      </div>
    </section>
  );
}

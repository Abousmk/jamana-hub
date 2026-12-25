"use client";

import Link from "next/link";
import TallyEmbed from "@/components/TallyEmbed";
import Photo from "@/components/ui/Photo";
import { useLang } from "@/lib/i18n";
import { withLocale } from "@/lib/locale";
import { PHOTOS } from "@/lib/media";

export default function PostulerView() {
  const { t, lang } = useLang();
  const p = t.postuler;

  return (
    <div className="join">
      <div className="scene scene-first join-door">
        <Photo
          src={PHOTOS.facade}
          position="55% 82%"
          sizes="(min-width: 1024px) 40vw, 100vw"
          eager
        />
        <div className="shell relative">
          <h1 className="title-l">{p.title}</h1>
          <p className="lede mt-5 text-gold-light">{t.footer.tagline}</p>
          <p className="mt-6 max-lg:hidden">
            <Link href={withLocale("/", lang)} className="text-link">
              {p.back}
            </Link>
          </p>
        </div>
      </div>
      <div className="join-form">
        <TallyEmbed title={p.title} fallbackLabel={p.fallback} />
      </div>
    </div>
  );
}

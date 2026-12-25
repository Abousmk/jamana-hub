"use client";

import Link from "next/link";
import NameOfDay from "@/components/sections/NameOfDay";
import Photo from "@/components/ui/Photo";
import Reveal from "@/components/ui/Reveal";
import { useLang } from "@/lib/i18n";
import { withLocale } from "@/lib/locale";
import { PHOTOS } from "@/lib/media";

/** Set in the night sky above the city, which closes the section. */
export default function NamesTeaser() {
  const { t, lang } = useLang();
  const n = t.noms99;

  return (
    <section className="night">
      <Photo src={PHOTOS.night} position="50% 60%" className="night-photo" />
      <div className="shell names-split relative">
        <Reveal>
          <h2 className="title-l">{n.title}</h2>
          <p className="copy mt-6">{n.body}</p>
          <p className="mt-6">
            <Link
              href={withLocale("/media", lang)}
              className="text-link inline-flex min-h-11 items-center"
            >
              {n.ctaMedia}
            </Link>
          </p>
        </Reveal>
        <NameOfDay />
      </div>
    </section>
  );
}

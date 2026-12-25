"use client";

import Link from "next/link";
import Photo from "@/components/ui/Photo";
import Reveal from "@/components/ui/Reveal";
import { useLang } from "@/lib/i18n";
import { withLocale } from "@/lib/locale";
import { PHOTOS } from "@/lib/media";

export default function Invitation() {
  const { t, lang } = useLang();
  const s = t.selection;

  return (
    <section className="scene threshold">
      <Photo src={PHOTOS.door} position="66% 50%" />
      <div className="shell relative">
        <Reveal className="scene-text">
          <h2 className="title-l">{s.title}</h2>
          <p className="lede mt-6">{s.lead}</p>
          <ul className="copy mt-6 list-none space-y-2">
            {s.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          <Link href={withLocale("/postuler", lang)} className="btn mt-10">
            {s.cta}
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

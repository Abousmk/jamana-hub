"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import Star from "@/components/ui/Star";
import { EMBLEM_QUALITY, EMBLEM_SRC } from "@/lib/imageConfig";
import { useLang } from "@/lib/i18n";
import { withLocale } from "@/lib/locale";
import { useSlowScroll } from "@/lib/useSlowScroll";

export default function Invitation() {
  const { t, lang } = useLang();
  const s = t.selection;
  const ref = useRef(null);
  const progress = useSlowScroll(ref, ["start end", "end start"]);

  return (
    <section ref={ref} className="section overflow-clip border-t border-gold/45 bg-green-deep">
      <div className="shell grid gap-16 lg:grid-cols-[minmax(0,7fr)_minmax(0,6fr)] lg:items-center lg:gap-20">
        <Reveal>
          <h2 className="title-l">{s.title}</h2>
          <p className="lede mt-6 max-w-[40ch]">{s.lead}</p>
          <ul className="copy mt-8 list-none space-y-2">
            {s.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          <Link href={withLocale("/postuler", lang)} className="btn mt-10">
            {s.cta}
          </Link>
        </Reveal>

        {/* The emblem arrives once and stays upright. Only the star turns. */}
        <div className="seal">
          <div className="seal-star turn-slow" aria-hidden="true">
            <Star rings={2} progress={progress} shear={45} />
          </div>
          <Reveal className="seal-emblem w-[38%]">
            <Image
              src={EMBLEM_SRC}
              alt=""
              width={427}
              height={423}
              quality={EMBLEM_QUALITY}
              sizes="(max-width: 640px) 38vw, 220px"
              className="h-auto w-full"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

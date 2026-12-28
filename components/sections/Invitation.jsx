"use client";

import { Fragment } from "react";
import Link from "next/link";
import LivingBackground from "@/components/ui/LivingBackground";
import Reveal from "@/components/ui/Reveal";
import { useLang } from "@/lib/i18n";
import { withLocale } from "@/lib/locale";
import { INVITE_SCENES } from "@/lib/media";

/** Slides over the pinned section before it, so it must stay opaque and tall. */
export default function Invitation() {
  const { t, lang } = useLang();
  const s = t.selection;

  return (
    <section className="invitation screen">
      <LivingBackground scenes={INVITE_SCENES} />
      <div className="shell relative screen-reveal">
        <Reveal>
          <h2 className="title-l invitation-title">
            {s.title.split(/(?<=\.)\s+/).map((line) => (
              <span key={line} className="block">
                {/* A long sentence breaks after its comma. */}
                {line.split(/(?<=,)\s+/).map((clause, i) => (
                  <Fragment key={clause}>
                    {i > 0 ? " " : null}
                    <span className="inline-block">{clause}</span>
                  </Fragment>
                ))}
              </span>
            ))}
          </h2>
        </Reveal>
        <div className="invitation-body">
          <Reveal index={1}>
            <p className="lede invitation-lead">{s.lead}</p>
            <Link href={withLocale("/postuler", lang)} className="btn mt-9">
              {s.cta}
            </Link>
          </Reveal>
          <Reveal as="ul" index={2} className="invitation-points">
            {s.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

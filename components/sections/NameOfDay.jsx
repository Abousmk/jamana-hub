"use client";

import { useState } from "react";
import Reveal from "@/components/ui/Reveal";
import { useLang } from "@/lib/i18n";
import { getLiveNameState } from "@/lib/namesCalendar";
import { INSTAGRAM_URL } from "@/lib/social";

/** The Name published last, or a closing line once the series is over. */
export default function NameOfDay() {
  const { t, lang } = useLang();
  const c = t.namesCatalog;
  const [{ status, name }] = useState(() => getLiveNameState(new Date()));

  if (status === "completed") return <p className="copy">{c.completed}</p>;
  if (!name) return null;

  return (
    <Reveal>
      <p className="note">
        {c.liveEyebrow}, {c.jPrefix}
        {name.j}
      </p>
      <p className="arabic name-arabic text-gold-light" dir="rtl" lang="ar">
        <bdi>{name.arabic}</bdi>
      </p>
      <p className="title-m">{name.transliteration}</p>
      <p className="lede mt-1">{lang === "en" ? name.meaningEn : name.meaningFr}</p>
      <p className="mt-4">
        <a
          href={name.instagramUrl || INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="text-link inline-flex min-h-11 items-center"
        >
          {c.seeEpisode}
        </a>
      </p>
    </Reveal>
  );
}

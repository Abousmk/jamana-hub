"use client";

import { useState } from "react";
import Reveal from "@/components/ui/Reveal";
import { useLang } from "@/lib/i18n";
import { getLiveNameState } from "@/lib/namesCalendar";
import { INSTAGRAM_URL } from "@/lib/social";

/**
 * The Name published last, or a closing line once the series is over.
 * Pass `name` when the parent already follows the calendar.
 */
export default function NameOfDay({ name: given }) {
  const { t, lang } = useLang();
  const c = t.namesCatalog;
  const [today] = useState(() => getLiveNameState(new Date()));
  const name = given ?? today.name;

  if (!given && today.status === "completed") return <p className="copy">{c.completed}</p>;
  if (!name) return null;

  return (
    <Reveal className="name-day">
      <p className="note name-label">
        {c.liveEyebrow}, {c.jPrefix}
        {name.j}
      </p>
      <p className="arabic name-arabic text-gold-light" dir="rtl" lang="ar">
        <bdi>{name.arabic}</bdi>
      </p>
      <div className="name-text">
        <p className="title-m">{name.transliteration}</p>
        <p className="lede mt-1">{lang === "en" ? name.meaningEn : name.meaningFr}</p>
        <p className="mt-3">
          <a
            href={name.instagramUrl || INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link inline-flex min-h-11 items-center"
          >
            {c.seeEpisode}
          </a>
        </p>
      </div>
    </Reveal>
  );
}

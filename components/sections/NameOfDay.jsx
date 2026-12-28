"use client";

import Reveal from "@/components/ui/Reveal";
import { useLang } from "@/lib/i18n";
import { INSTAGRAM_URL } from "@/lib/social";
import { useLiveNameState } from "@/lib/useLiveNameState";

/**
 * The Name published last, or a closing line once the series is over.
 * Pass `name` when the parent already follows the calendar, or `initial`
 * with the state the server rendered.
 */
export default function NameOfDay({ name: given, initial }) {
  const { t, lang } = useLang();
  const c = t.namesCatalog;
  const today = useLiveNameState(initial ?? given?.j);
  const name = given ?? today.name;

  if (!given && today.status === "completed") return <p className="copy">{c.completed}</p>;
  if (!name) return null;

  return (
    <Reveal className={name.pair ? "name-day name-day-pair" : "name-day"}>
      <p className="note name-label">
        {c.liveEyebrow}, {c.jPrefix}
        {name.j}
      </p>
      <p className="arabic name-arabic text-gold-light" dir="rtl" lang="ar">
        {name.pair ? (
          <bdi className="block text-[0.55em] leading-[1.5] lg:-mt-[0.8em]">
            <span className="block whitespace-nowrap">{name.pair[0].arabic}</span>
            <span className="block whitespace-nowrap">وَ{name.pair[1].arabic}</span>
          </bdi>
        ) : (
          <bdi>{name.arabic}</bdi>
        )}
      </p>
      <div className="name-text">
        <p className="title-m">
          {name.pair ? (
            <>
              <span className="inline-block">{name.pair[0].transliteration} wa</span>{" "}
              <span className="inline-block">{name.pair[1].transliteration}</span>
            </>
          ) : (
            name.transliteration
          )}
        </p>
        <p className="lede mt-1">
          {name.pair
            ? name.pair.map((member, i) => (
                <span key={member.slug} className="name-meaning">
                  {i > 0 ? <span className="name-sep"> · </span> : null}
                  {lang === "en" ? member.meaningEn : member.meaningFr}
                </span>
              ))
            : lang === "en"
              ? name.meaningEn
              : name.meaningFr}
        </p>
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

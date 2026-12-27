"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import NameOfDay from "@/components/sections/NameOfDay";
import LivingBackground from "@/components/ui/LivingBackground";
import Reveal from "@/components/ui/Reveal";
import { useLang } from "@/lib/i18n";
import { getLatestWork } from "@/lib/latestWork";
import { withLocale } from "@/lib/locale";
import { NIGHT_SCENES } from "@/lib/media";
import { getLiveNameJ, getLiveNameState, getNameByJ } from "@/lib/namesCalendar";

/** Checked every minute, so a page left open moves on at 19:00 by itself. */
function subscribe(onChange) {
  const timer = window.setInterval(onChange, 60_000);
  document.addEventListener("visibilitychange", onChange);
  return () => {
    window.clearInterval(timer);
    document.removeEventListener("visibilitychange", onChange);
  };
}

const readCalendar = () =>
  getLiveNameState(new Date()).status === "completed" ? "completed" : getLiveNameJ(new Date());

function LatestWork() {
  const { t, lang } = useLang();
  const w = t.latestWork;
  const work = getLatestWork(lang);

  if (!work) {
    return (
      <Reveal className="max-w-[44rem]">
        <h2 className="title-l">{w.fallbackTitle}</h2>
        <p className="lede mt-6">{w.fallbackBody}</p>
        <Link href={withLocale("/media", lang)} className="btn mt-9">
          {w.fallbackCta}
        </Link>
      </Reveal>
    );
  }

  const href = work.external ? work.url : withLocale(work.url, lang);
  const target = work.external ? { target: "_blank", rel: "noopener noreferrer" } : {};

  return (
    <div className="names-split">
      <Reveal>
        <p className="note">{w.eyebrow}</p>
        <h2 className="title-l mt-3">{work.title}</h2>
        <a href={href} {...target} className="btn mt-9">
          {w.cta}
        </a>
      </Reveal>
      {work.poster ? (
        <Reveal index={1}>
          <a href={href} {...target} className="work-poster" aria-label={work.title}>
            <Image src={work.poster} alt="" fill sizes="(max-width: 1023px) 90vw, 44vw" quality={90} className="object-cover" />
          </a>
        </Reveal>
      ) : null}
    </div>
  );
}

/**
 * Set in the night sky above the city. Shows the Name of the day while the
 * series runs, then the latest work. It stays pinned while the next section
 * slides over it: when it is taller than the screen, it pins on its last screen.
 */
export default function NamesTeaser({ initial }) {
  const { t, lang } = useLang();
  const n = t.noms99;
  const ref = useRef(null);
  const live = useSyncExternalStore(subscribe, readCalendar, () => initial);
  const name = typeof live === "number" ? getNameByJ(live) : null;

  useEffect(() => {
    const el = ref.current;
    const resize = new ResizeObserver(() => {
      el.style.setProperty("--h", `${el.offsetHeight}px`);
    });
    resize.observe(el);
    return () => resize.disconnect();
  }, []);

  return (
    <section ref={ref} className="night screen">
      <LivingBackground scenes={NIGHT_SCENES} className="night-photo" triggerRef={ref} />
      <div className="shell relative screen-reveal">
        {live === "completed" ? (
          <LatestWork />
        ) : (
          <div className="names-split">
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
            {name ? <NameOfDay name={name} /> : null}
          </div>
        )}
      </div>
    </section>
  );
}

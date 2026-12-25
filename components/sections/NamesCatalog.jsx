"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useLang } from "@/lib/i18n";
import { withLocale } from "@/lib/locale";
import {
  NAME_CATEGORIES,
  NAME_TIERS,
  filterNamesByCategory,
  getNameByJ,
  getNamesInTier,
  getPublishedNames,
  searchNames,
} from "@/lib/names";
import { getLiveNameState } from "@/lib/namesCalendar";
import { INSTAGRAM_URL } from "@/lib/social";
import { editorialFadeUp, editorialViewport, staticFade } from "@/lib/motion";
import { useMotionActive } from "@/lib/useMotionActive";
import NamesChromaGrid from "@/components/ui/names-chroma/NamesChromaGrid";
import Parallax from "@/components/ui/Parallax";

const PAGE_SIZE_FULL = 12;
const HOME_TEASER_COUNT = 3;
const HOME_ROTATE_MS = 8000;

function meaningFor(name, lang) {
  return lang === "en" ? name.meaningEn : name.meaningFr;
}

function toGridItems(names, lang, labels) {
  return names.map((n) => ({
    j: n.j,
    title: n.transliteration,
    arabic: n.arabic || "",
    meaning: meaningFor(n, lang),
    subtitle: `${labels.jLabel}${n.j}`,
    href: n.instagramUrl || INSTAGRAM_URL,
  }));
}

function defaultTierId(liveJ) {
  if (liveJ == null) return "first33";
  const tier = NAME_TIERS.find((t) => liveJ >= t.jMin && liveJ <= t.jMax);
  return tier?.id ?? "first33";
}

function pickRotatingThree(published, seed) {
  if (!published.length) return [];
  if (published.length <= HOME_TEASER_COUNT) return published;
  const start = seed % published.length;
  const out = [];
  for (let i = 0; i < HOME_TEASER_COUNT; i += 1) {
    out.push(published[(start + i) % published.length]);
  }
  return out;
}

/**
 * Interactive 99 Names catalog — tiers, search, category filter, pagination.
 * Home variant: Nom du jour banner + 3 rotating name cards (media teaser).
 * @param {{ variant?: 'home' | 'media' }} props
 */
export default function NamesCatalog({ variant = "home" }) {
  const { t, lang } = useLang();
  const { disableMotion, motionKey } = useMotionActive();
  const fade = disableMotion ? staticFade : editorialFadeUp;
  const c = t.namesCatalog;

  const liveState = useMemo(() => getLiveNameState(new Date()), []);
  const liveJ = liveState.j;
  const liveName = liveState.name;

  const [tierId, setTierId] = useState(() => defaultTierId(liveJ));
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [page, setPage] = useState(1);
  const [rotateSeed, setRotateSeed] = useState(0);

  const isCompleted = liveState.status === "completed";
  const searching = Boolean(query.trim()) || category !== "all";

  const published = useMemo(
    () => (isCompleted ? getPublishedNames(null) : getPublishedNames(liveJ ?? 99)),
    [liveJ, isCompleted],
  );

  useEffect(() => {
    if (variant !== "home" || published.length <= HOME_TEASER_COUNT) return undefined;
    const id = window.setInterval(() => {
      setRotateSeed((s) => s + HOME_TEASER_COUNT);
    }, HOME_ROTATE_MS);
    return () => window.clearInterval(id);
  }, [variant, published.length]);

  const tierBase = useMemo(() => {
    if (variant === "home") return [];
    if (searching) {
      let list = published;
      list = filterNamesByCategory(category, list);
      list = searchNames(query, list);
      return list;
    }
    return getNamesInTier(tierId, {
      publishedOnly: !isCompleted,
      liveJ: liveJ ?? 99,
    });
  }, [
    tierId,
    query,
    category,
    published,
    liveJ,
    isCompleted,
    searching,
    variant,
  ]);

  const totalPages = Math.max(1, Math.ceil(tierBase.length / PAGE_SIZE_FULL));
  const safePage = Math.min(page, totalPages);
  const mediaVisible = tierBase.slice(0, safePage * PAGE_SIZE_FULL);

  const homeTeaser = useMemo(
    () => pickRotatingThree(published, rotateSeed),
    [published, rotateSeed],
  );

  const gridSource = variant === "home" ? homeTeaser : mediaVisible;
  const gridItems = toGridItems(gridSource, lang, { jLabel: c.jPrefix });
  const featured = liveName ?? (isCompleted ? getNameByJ(1) : null);

  const onTier = (id) => {
    setTierId(id);
    setPage(1);
    setQuery("");
    setCategory("all");
  };

  return (
    <div className="names-catalog w-full max-w-full">
      {isCompleted ? (
        <p className="type-body type-measure mb-8 text-cream/75">{c.completed}</p>
      ) : null}

      {featured && liveState.status === "live" ? (
        <motion.div
          key={`featured-${motionKey}-${featured.j}`}
          variants={fade}
          initial="hidden"
          whileInView="show"
          viewport={editorialViewport}
          className="mb-10 flex flex-col gap-4 rounded-sm border border-gold/25 bg-green-deep/60 p-5 md:mb-12 md:flex-row md:items-center md:justify-between md:p-6"
        >
          <div className="min-w-0">
            <p className="font-util text-[0.7rem] uppercase tracking-[0.22em] text-gold">
              {c.liveEyebrow}
            </p>
            <p className="mt-2 font-display text-2xl text-cream md:text-3xl">
              {featured.transliteration}
            </p>
            {featured.arabic ? (
              <p
                className="mt-1 font-display text-lg text-gold/80"
                dir="rtl"
                lang="ar"
              >
                {featured.arabic}
              </p>
            ) : null}
            <p className="type-small mt-1 text-cream/60">
              {c.jPrefix}
              {featured.j} · {meaningFor(featured, lang)}
            </p>
          </div>
          <a
            href={featured.instagramUrl || INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-full border border-gold/40 px-5 py-2.5 font-util text-[0.75rem] uppercase tracking-[0.14em] text-cream/90 transition-[background-color,color,border-color] duration-300 hover:border-gold hover:bg-gold hover:text-green-abyss focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-green-abyss"
          >
            {c.seeEpisode}
          </a>
        </motion.div>
      ) : null}

      {variant === "home" ? (
        <>
          <div className="mt-2 md:mt-4">
            {gridItems.length ? (
              <Parallax distance={10}>
                <NamesChromaGrid
                  key={`home-teaser-${rotateSeed}`}
                  items={gridItems}
                  columns={3}
                  minCardWidth={150}
                  grayscale={0.35}
                  glow={0.65}
                  living
                />
              </Parallax>
            ) : (
              <p className="type-body text-cream/60">{c.empty}</p>
            )}
          </div>
          <div className="mt-8 flex justify-center md:mt-10">
            <Link
              href={withLocale("/media", lang)}
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-gold/40 px-6 py-3 font-util text-[0.75rem] uppercase tracking-[0.14em] text-cream/90 transition-[background-color,color,border-color] duration-300 hover:border-gold hover:bg-gold hover:text-green-abyss focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-green-abyss"
            >
              {t.noms99.ctaLearnMore}
            </Link>
          </div>
        </>
      ) : (
        <>
          <div className="flex flex-col gap-4 md:flex-row md:flex-wrap md:items-end md:justify-between">
            <div
              role="tablist"
              aria-label={c.tiersLabel}
              className="flex flex-wrap gap-2"
            >
              {NAME_TIERS.map((tier) => {
                const label = c.tiers[tier.id];
                const active = tierId === tier.id && !searching;
                return (
                  <button
                    key={tier.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => onTier(tier.id)}
                    className={`min-h-10 rounded-full border px-4 py-2 font-util text-[0.7rem] uppercase tracking-[0.14em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-green-abyss ${
                      active
                        ? "border-gold bg-gold/15 text-gold"
                        : "border-green-line text-cream/70 hover:border-gold/50 hover:text-cream"
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            <div className="flex w-full flex-col gap-3 sm:flex-row sm:items-center md:w-auto md:max-w-xl">
              <label className="sr-only" htmlFor={`names-search-${variant}`}>
                {c.searchPlaceholder}
              </label>
              <input
                id={`names-search-${variant}`}
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setPage(1);
                }}
                placeholder={c.searchPlaceholder}
                className="min-h-11 w-full rounded-sm border border-green-line bg-green-abyss/50 px-3 py-2 font-body text-sm text-cream placeholder:text-cream/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              />
              <label className="sr-only" htmlFor={`names-cat-${variant}`}>
                {c.categoryLabel}
              </label>
              <select
                id={`names-cat-${variant}`}
                value={category}
                onChange={(e) => {
                  setCategory(e.target.value);
                  setPage(1);
                }}
                className="min-h-11 rounded-sm border border-green-line bg-green-abyss/50 px-3 py-2 font-util text-[0.7rem] uppercase tracking-[0.12em] text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <option value="all">{c.categoryAll}</option>
                {NAME_CATEGORIES.map((key) => (
                  <option key={key} value={key}>
                    {c.categories[key]}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <p className="type-small mt-4 text-cream/50">
            {c.resultCount.replace("{count}", String(tierBase.length))}
          </p>

          <div className="mt-6 md:mt-8">
            {gridItems.length ? (
              <Parallax distance={10}>
                <NamesChromaGrid items={gridItems} columns={4} minCardWidth={140} />
              </Parallax>
            ) : (
              <p className="type-body text-cream/60">{c.empty}</p>
            )}
          </div>

          {safePage < totalPages ? (
            <div className="mt-8 flex justify-center">
              <button
                type="button"
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="inline-flex min-h-11 items-center justify-center rounded-full border border-gold/40 px-6 py-3 font-util text-[0.75rem] uppercase tracking-[0.14em] text-cream/90 transition-[background-color,color,border-color] duration-300 hover:border-gold hover:bg-gold hover:text-green-abyss focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-green-abyss"
              >
                {c.seeMore}
              </button>
            </div>
          ) : null}
        </>
      )}
    </div>
  );
}

"use client";

import { useMemo, useState } from "react";
import { useLang } from "@/lib/i18n";
import {
  NAME_CATEGORIES,
  NAME_TIERS,
  filterNamesByCategory,
  getNamesInTier,
  getPublishedNames,
  searchNames,
} from "@/lib/names";
import { useLiveNameState } from "@/lib/useLiveNameState";

// Even, so the two-column index always ends on a full row.
const PAGE_SIZE = 8;

function defaultTierId(liveJ) {
  if (liveJ == null) return "first33";
  return NAME_TIERS.find((t) => liveJ >= t.jMin && liveJ <= t.jMax)?.id ?? "first33";
}

/** Index of the published Names: thirds of the series, search and category. */
export default function NamesCatalog({ initial }) {
  const { t, lang } = useLang();
  const c = t.namesCatalog;

  const live = useLiveNameState(initial);
  const isCompleted = live.status === "completed";

  // Follows the live tier until the visitor picks one.
  const [picked, setTierId] = useState(null);
  const tierId = picked ?? defaultTierId(live.j);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [page, setPage] = useState(1);
  const searching = Boolean(query.trim()) || category !== "all";

  const names = useMemo(() => {
    if (searching) {
      const published = getPublishedNames(isCompleted ? null : (live.j ?? 99));
      return searchNames(query, filterNamesByCategory(category, published));
    }
    return getNamesInTier(tierId, {
      publishedOnly: !isCompleted,
      liveJ: live.j ?? 99,
    });
  }, [searching, query, category, tierId, isCompleted, live.j]);

  // A search or a category shows every match at once.
  const visible = searching ? names : names.slice(0, page * PAGE_SIZE);

  const onTier = (id) => {
    setTierId(id);
    setPage(1);
    setQuery("");
    setCategory("all");
  };

  return (
    <section aria-labelledby="names-title">
      <h3 id="names-title" className="title-m">
        {c.title}
      </h3>

      <div className="mt-6 flex flex-col gap-6 xl:flex-row xl:items-center xl:justify-between">
        <div role="group" aria-label={c.tiersLabel} className="flex flex-wrap gap-x-8">
          {NAME_TIERS.map((tier) => (
            <button
              key={tier.id}
              type="button"
              aria-pressed={tierId === tier.id && !searching}
              onClick={() => onTier(tier.id)}
              className="quiet-link cursor-pointer text-left"
            >
              {c.tiers[tier.id]}
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            type="search"
            aria-label={c.searchPlaceholder}
            placeholder={c.searchPlaceholder}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            className="field w-full sm:w-72"
          />
          <select
            aria-label={c.categoryLabel}
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              setPage(1);
            }}
            className="field"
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

      <p className="note mt-6" role="status">
        {names.length === 0
          ? c.empty
          : names.length === 1
            ? c.resultOne
            : visible.length < names.length
              ? c.shown.replace("{shown}", String(visible.length)).replace("{count}", String(names.length))
              : c.resultMany.replace("{count}", String(names.length))}
      </p>

      <ul className="names-index mt-4">
        {visible.map((name) => (
          <li key={name.slug} className="names-row">
            <span className="note">
              {c.jPrefix}
              {name.j}
            </span>
            <span className="min-w-0">
              <span className="title-s block">{name.transliteration}</span>
              <span className="copy block">
                {lang === "en" ? name.meaningEn : name.meaningFr}
              </span>
            </span>
            {name.pair ? (
              <span className="arabic text-right text-[1.5rem] leading-[1.5] text-gold-light sm:text-[1.75rem]" dir="rtl" lang="ar">
                <span className="block whitespace-nowrap">{name.pair[0].arabic}</span>
                <span className="block whitespace-nowrap">وَ{name.pair[1].arabic}</span>
              </span>
            ) : (
              <span className="arabic text-[2rem] text-gold-light" dir="rtl" lang="ar">
                {name.arabic}
              </span>
            )}
          </li>
        ))}
      </ul>

      {visible.length < names.length ? (
        <div className="names-more">
          <button
            type="button"
            onClick={() => {
              setTierId(tierId);
              setPage((p) => p + 1);
            }}
            className="btn"
          >
            {c.seeMore}
          </button>
        </div>
      ) : null}
    </section>
  );
}

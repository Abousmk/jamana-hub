/**
 * Media page series slots. Only "99-noms" is live today;
 * extra entries can be added later without restructuring MediaView.
 */

import { NAMES, getPublishedNames } from "@/lib/names";
import { getLiveNameState } from "@/lib/namesCalendar";

/** @typedef {'live' | 'upcoming'} SeriesStatus */

/**
 * @typedef {Object} MediaSeries
 * @property {string} id
 * @property {SeriesStatus} status
 * @property {string} i18nKey - key under t.mediaPage.series[i18nKey]
 */

/** @type {MediaSeries[]} */
export const MEDIA_SERIES = [
  {
    id: "99-noms",
    status: "live",
    i18nKey: "noms99",
  },
];

export function getLiveSeries() {
  return MEDIA_SERIES.filter((s) => s.status === "live");
}

export function getNamesSeriesStats(now = new Date()) {
  const live = getLiveNameState(now);
  const published = getPublishedNames(live.status === "completed" ? null : live.j ?? 99);
  return {
    live,
    publishedCount: published.length,
    total: NAMES.length,
    showBrowseFilters: published.length >= 1,
  };
}

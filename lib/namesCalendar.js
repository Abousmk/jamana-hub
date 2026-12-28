/**
 * Live "Nom du jour" calendar — America/Toronto, no daily deploys.
 *
 * Anchor: 2026-12-04 at 19:00 America/Toronto → live j becomes 68.
 * Before that instant on Dec 4 → j is still 69 (Al-Azim).
 * Each subsequent day at 19:00 Montréal → j decreases by 1.
 *
 * Formula:
 *   effectiveDay = Toronto calendar day of the latest 19:00 slot that has started
 *   j = 68 - daysBetween(effectiveDay, 2026-12-04)
 *   j < LAST_J → series completed (null)
 */

import { getNameByJ, LAST_J } from "./names.js";

export const NAMES_TZ = "America/Toronto";
/** When this local publish slot opens, live j becomes 68. */
export const ANCHOR_J = 68;
export const ANCHOR_YMD = { year: 2026, month: 12, day: 4 };
/** Local hour (0–23) when a new Name goes live each day. */
export const PUBLISH_HOUR = 19;

const torontoPartsFormatter = new Intl.DateTimeFormat("en-CA", {
  timeZone: NAMES_TZ,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hourCycle: "h23",
});

function getTorontoParts(date) {
  const parts = {};
  for (const p of torontoPartsFormatter.formatToParts(date)) {
    if (p.type !== "literal") parts[p.type] = p.value;
  }
  return {
    year: Number(parts.year),
    month: Number(parts.month),
    day: Number(parts.day),
    hour: Number(parts.hour),
    minute: Number(parts.minute),
    second: Number(parts.second),
  };
}

function ymdToUtcDay(ymd) {
  return Date.UTC(ymd.year, ymd.month - 1, ymd.day);
}

function addCalendarDays(ymd, delta) {
  const d = new Date(Date.UTC(ymd.year, ymd.month - 1, ymd.day));
  d.setUTCDate(d.getUTCDate() + delta);
  return {
    year: d.getUTCFullYear(),
    month: d.getUTCMonth() + 1,
    day: d.getUTCDate(),
  };
}

function daysBetweenYmd(a, b) {
  return Math.round((ymdToUtcDay(a) - ymdToUtcDay(b)) / 86_400_000);
}

/**
 * Latest publish "calendar day" in Toronto that has already opened
 * (today if local time >= 19:00, otherwise yesterday).
 */
export function getEffectivePublishDay(now = new Date()) {
  const p = getTorontoParts(now);
  const seconds =
    p.hour * 3600 + p.minute * 60 + p.second;
  const pastOrAtPublish = seconds >= PUBLISH_HOUR * 3600;
  const today = { year: p.year, month: p.month, day: p.day };
  return pastOrAtPublish ? today : addCalendarDays(today, -1);
}

/**
 * Current live countdown j, or null if series finished / not yet meaningful.
 * @param {Date} [now]
 * @returns {number | null}
 */
export function getLiveNameJ(now = new Date()) {
  const day = getEffectivePublishDay(now);
  const delta = daysBetweenYmd(day, ANCHOR_YMD);
  const j = ANCHOR_J - delta;
  if (j < LAST_J || j > 99) return null;
  return j;
}

/**
 * @param {Date} [now]
 * @returns {{ status: 'live' | 'completed' | 'upcoming', j: number | null, name: import('./names').DivineName | null }}
 */
export function getLiveNameState(now = new Date()) {
  const day = getEffectivePublishDay(now);
  const delta = daysBetweenYmd(day, ANCHOR_YMD);
  const rawJ = ANCHOR_J - delta;

  if (rawJ > 99) {
    return { status: "upcoming", j: null, name: null };
  }
  if (rawJ < LAST_J) {
    return { status: "completed", j: null, name: null };
  }
  const name = getNameByJ(rawJ);
  return { status: "live", j: rawJ, name };
}

/** The live j, or the status when there is none. A primitive for client props. */
export function getLiveNameKey(now = new Date()) {
  const { status, j } = getLiveNameState(now);
  return j ?? status;
}

export function getLiveName(now = new Date()) {
  return getLiveNameState(now).name;
}

export { getNameByJ };

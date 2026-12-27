/**
 * What the home page shows once the 99 Names series is over.
 *
 * The switch is automatic: it follows the calendar in lib/namesCalendar.js.
 * To feature a video or a project, fill in the fields below. While `url` or a
 * title is empty, the section shows a plain invitation to /media instead.
 *
 *   title   shown as is, one per language
 *   url     full link (https://...) or a page of the site (/media)
 *   poster  image in /public, for example "/images/my-video.webp" (16:9), or ""
 */
export const LATEST_WORK = {
  title: { fr: "", en: "" },
  url: "",
  poster: "",
};

/** The work to show in this language, or null when nothing is filled in. */
export function getLatestWork(lang, work = LATEST_WORK) {
  const title = work.title?.[lang] || work.title?.fr || "";
  if (!title || !work.url) return null;
  return { title, url: work.url, poster: work.poster || null, external: /^https?:/.test(work.url) };
}

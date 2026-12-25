/**
 * Checks Instagram anchors in lib/names.js + Dec 4 19h calendar boundary.
 * Run: node scripts/verify-names-calendar.mjs
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const namesSrc = fs.readFileSync(
  path.join(__dirname, "..", "lib", "names.js"),
  "utf8",
);

let failed = 0;
const ok = (cond, label) => {
  console.log(cond ? "OK" : "FAIL", label);
  if (!cond) failed += 1;
};

// Count SERIES_ORDER entries via slug lines inside the array
const slugCount = (namesSrc.match(/^\s*\{\s*slug:/gm) || []).length;
ok(slugCount === 99, `99 names in SERIES_ORDER (got ${slugCount})`);

// First entry should be Ar-Rahman
ok(
  /SERIES_ORDER = \[[\s\S]*?slug:\s*"ar-rahman"[\s\S]*?transliteration:\s*"Ar-Rahman"/.test(
    namesSrc,
  ),
  "first series entry Ar-Rahman",
);

// Al-Azim block marked as position 31 / j 69
ok(
  /Position 31 \/ j 69[\s\S]*?slug:\s*"al-azim"[\s\S]*?transliteration:\s*"Al-Azim"/.test(
    namesSrc,
  ),
  "Al-Azim at series position 31 (j 69)",
);

ok(
  /slug:\s*"al-ghafur"[\s\S]*?transliteration:\s*"Al-Ghafur"/.test(namesSrc),
  "Al-Ghafur present in series",
);
ok(
  /slug:\s*"al-aliyy"[\s\S]*?transliteration:\s*"Al-Aliyy"/.test(namesSrc),
  "Al-Aliyy present in series",
);

// j = 100 - episode → Rahman episode 1 → j 99; Azim episode 31 → j 69
ok(100 - 1 === 99, "formula: Ar-Rahman episode 1 → j 99");
ok(100 - 31 === 69, "formula: Al-Azim episode 31 → j 69");
ok(100 - 32 === 68, "formula: Al-Ghafur episode 32 → j 68");
ok(100 - 34 === 66, "formula: Al-Aliyy episode 34 → j 66");

// --- Calendar (mirrors lib/namesCalendar.js) ---
const NAMES_TZ = "America/Toronto";
const ANCHOR_J = 68;
const ANCHOR_YMD = { year: 2026, month: 12, day: 4 };
const PUBLISH_HOUR = 19;

const fmt = new Intl.DateTimeFormat("en-CA", {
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
  for (const p of fmt.formatToParts(date)) {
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
  const ua = Date.UTC(a.year, a.month - 1, a.day);
  const ub = Date.UTC(b.year, b.month - 1, b.day);
  return Math.round((ua - ub) / 86_400_000);
}

function getEffectivePublishDay(now) {
  const p = getTorontoParts(now);
  const seconds = p.hour * 3600 + p.minute * 60 + p.second;
  const pastOrAtPublish = seconds >= PUBLISH_HOUR * 3600;
  const today = { year: p.year, month: p.month, day: p.day };
  return pastOrAtPublish ? today : addCalendarDays(today, -1);
}

function getLiveNameJ(now) {
  const day = getEffectivePublishDay(now);
  const delta = daysBetweenYmd(day, ANCHOR_YMD);
  const j = ANCHOR_J - delta;
  if (j < 1 || j > 99) return null;
  return j;
}

function episodeOfSlug(slug) {
  const re = new RegExp(`slug:\\s*"${slug}"`);
  const idx = namesSrc.search(re);
  if (idx < 0) return null;
  const before = namesSrc.slice(0, idx);
  // Entries before this slug + 1 = 1-based episode / series position
  return (before.match(/^\s*\{\s*slug:/gm) || []).length + 1;
}

const ghafurEp = episodeOfSlug("al-ghafur");
const aliyyEp = episodeOfSlug("al-aliyy");
ok(ghafurEp === 32, `Al-Ghafur episode ${ghafurEp} (expected 32 → j 68)`);
ok(aliyyEp === 34, `Al-Aliyy episode ${aliyyEp} (expected 34 → j 66)`);

const cases = [
  ["before Dec4 19h", new Date("2026-12-04T18:59:00-05:00"), 69],
  ["at Dec4 19h", new Date("2026-12-04T19:00:00-05:00"), 68],
  ["Dec4 19:30", new Date("2026-12-04T19:30:00-05:00"), 68],
  ["Dec5 19h", new Date("2026-12-05T19:00:00-05:00"), 67],
  ["Dec6 after 19h", new Date("2026-12-06T19:00:00-05:00"), 66],
];

for (const [label, date, expected] of cases) {
  const got = getLiveNameJ(date);
  ok(got === expected, `${label} → j ${got} (expected ${expected})`);
}

ok(
  getLiveNameJ(new Date("2026-12-04T19:00:00-05:00")) === 68 &&
    100 - ghafurEp === 68,
  "Dec4 after 19h → j68 Al-Ghafur",
);
ok(
  getLiveNameJ(new Date("2026-12-06T19:00:00-05:00")) === 66 &&
    100 - aliyyEp === 66,
  "Dec6 after 19h → j66 Al-Aliyy",
);

ok(
  getLiveNameJ(new Date("2027-03-15T19:00:00-04:00")) === null,
  "far future → null (completed)",
);

process.exit(failed ? 1 : 0);

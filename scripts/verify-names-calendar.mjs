/**
 * Checks Instagram anchors + America/Toronto live calendar.
 * Run: node scripts/verify-names-calendar.mjs
 */

import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

if (!process.env.JAMANA_VERIFY_ESM) {
  const result = spawnSync(
    process.execPath,
    ["--experimental-default-type=module", fileURLToPath(import.meta.url)],
    {
      stdio: "inherit",
      env: { ...process.env, JAMANA_VERIFY_ESM: "1" },
    },
  );
  process.exit(result.status ?? 1);
}

const {
  filterNamesByCategory,
  getNameByJ,
  getNameBySlug,
  getNamesInTier,
  getTierForJ,
  LAST_J,
  NAME_ANCHORS,
  NAME_TIERS,
  NAMES,
  searchNames,
} = await import("../lib/names.js");
const { getLiveName, getLiveNameJ, getLiveNameState } = await import(
  "../lib/namesCalendar.js"
);

let failed = 0;
const ok = (cond, label) => {
  console.log(cond ? "OK" : "FAIL", label);
  if (!cond) failed += 1;
};

ok(NAMES.length === 96, `96 episodes (got ${NAMES.length})`);
ok(LAST_J === 4, `last episode j${LAST_J}`);

const numbers = NAMES.flatMap((n) => n.numbers);
ok(
  numbers.length === 99 && numbers.every((n, i) => n === i + 1),
  `99 names in standard order (got ${numbers.length})`,
);

const slugs = new Set(NAMES.map((n) => n.slug));
ok(slugs.size === NAMES.length, `unique slugs (got ${slugs.size})`);

for (const [j, slug] of Object.entries(NAME_ANCHORS)) {
  ok(getNameByJ(j)?.slug === slug, `anchor j${j}=${getNameByJ(j)?.slug}`);
}

ok(getNameByJ(11)?.slug === "ad-darr-wa-an-nafi", "j11 Ad-Darr wa An-Nafi'");
ok(getNameByJ(10)?.slug === "an-nur", "j10 An-Nur");
ok(getNameByJ(LAST_J)?.slug === "as-sabur", "last episode As-Sabur");
ok(getNameBySlug("ar-rafi")?.j === 78, "member slug finds its pair");
ok(searchNames("Mudhill")[0]?.j === 77, "search finds a paired name");
ok(
  filterNamesByCategory("provision").some((n) => n.j === 11),
  "category filter finds both members of a pair",
);

const tierRanges = NAME_TIERS.map((t) => `${t.jMax}-${t.jMin}`).join(" ");
ok(tierRanges === "99-69 68-36 35-4", `tier ranges ${tierRanges}`);
for (const tier of NAME_TIERS) {
  const list = getNamesInTier(tier.id);
  ok(list.flatMap((n) => n.numbers).length === 33, `${tier.id} holds 33 names`);
  ok(
    list[0]?.episode === tier.episodeMin && list.at(-1)?.episode === tier.episodeMax,
    `${tier.id} episodes ${tier.episodeMin}-${tier.episodeMax}`,
  );
}
ok(NAMES.every((n) => getTierForJ(n.j)), "every episode has a tier");
ok(getNamesInTier("mid33", { publishedOnly: true, liveJ: 45 }).length === 24, "published count in a tier");

const expectName = (j, pattern, label) => {
  const name = getNameByJ(j);
  ok(
    Boolean(name) && pattern.test(name.transliteration),
    `${label}: j${j}=${name?.transliteration ?? "null"}`,
  );
};

expectName(99, /rahman/i, "series start");
expectName(69, /azim/i, "Al-Azim");
expectName(68, /ghafur/i, "Al-Ghafur");
expectName(67, /shakur/i, "Ash-Shakur");
expectName(66, /aliyy/i, "Al-Aliyy");
expectName(48, /matin/i, "Al-Matin");
expectName(45, /muhsi/i, "Al-Muhsi");
expectName(44, /mubdi/i, "Al-Mubdi'");

const cases = [
  ["before Dec4 19h", new Date("2026-12-04T18:59:00-05:00"), 69],
  ["at Dec4 19h", new Date("2026-12-04T19:00:00-05:00"), 68],
  ["Dec4 19:30", new Date("2026-12-04T19:30:00-05:00"), 68],
  ["Dec5 19h", new Date("2026-12-05T19:00:00-05:00"), 67],
  ["Dec6 after 19h", new Date("2026-12-06T19:00:00-05:00"), 66],
  ["Dec25 before 19h", new Date("2026-12-25T14:36:00-05:00"), 48],
  ["Dec25 at 19h", new Date("2026-12-25T19:00:00-05:00"), 47],
  ["Dec27 at 19h", new Date("2026-12-27T19:00:00-05:00"), 45],
  ["Dec28 at 19h", new Date("2026-12-28T19:00:00-05:00"), 44],
  ["Feb6 last episode", new Date("2027-02-06T19:00:00-05:00"), 4],
  ["Feb7 after last episode", new Date("2027-02-07T19:00:00-05:00"), null],
];

for (const [label, date, expected] of cases) {
  const got = getLiveNameJ(date);
  ok(got === expected, `${label} → j ${got} (expected ${expected})`);
}

const liveToday = getLiveNameState(new Date("2026-12-25T14:36:00-05:00"));
ok(
  liveToday.j === 48 && /matin/i.test(liveToday.name?.transliteration ?? ""),
  `Dec25 before 19h live name ${liveToday.name?.transliteration} j${liveToday.j}`,
);

ok(
  /ghafur/i.test(
    getLiveName(new Date("2026-12-04T19:00:00-05:00"))?.transliteration ?? "",
  ),
  "Dec4 after 19h → Al-Ghafur",
);
ok(
  /aliyy/i.test(
    getLiveName(new Date("2026-12-06T19:00:00-05:00"))?.transliteration ?? "",
  ),
  "Dec6 after 19h → Al-Aliyy",
);
const dec27 = getLiveNameState(new Date("2026-12-27T19:00:00-05:00"));
ok(
  dec27.j === 45 && dec27.name?.slug === "al-muhsi",
  `Dec27 at 19h live name ${dec27.name?.transliteration} j${dec27.j}`,
);
ok(
  getLiveNameState(new Date("2027-02-07T19:00:00-05:00")).status === "completed",
  "Feb7 at 19h → completed",
);

ok(
  getLiveNameJ(new Date("2027-03-15T19:00:00-04:00")) === null,
  "far future → null (completed)",
);

process.exit(failed ? 1 : 0);

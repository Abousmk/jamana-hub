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

const { getNameByJ, NAMES } = await import("../lib/names.js");
const { getLiveName, getLiveNameJ, getLiveNameState } = await import(
  "../lib/namesCalendar.js"
);

let failed = 0;
const ok = (cond, label) => {
  console.log(cond ? "OK" : "FAIL", label);
  if (!cond) failed += 1;
};

ok(NAMES.length === 99, `99 names (got ${NAMES.length})`);

const slugs = new Set(NAMES.map((n) => n.slug));
ok(slugs.size === 99, `99 unique slugs (got ${slugs.size})`);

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

const cases = [
  ["before Dec4 19h", new Date("2026-12-04T18:59:00-05:00"), 69],
  ["at Dec4 19h", new Date("2026-12-04T19:00:00-05:00"), 68],
  ["Dec4 19:30", new Date("2026-12-04T19:30:00-05:00"), 68],
  ["Dec5 19h", new Date("2026-12-05T19:00:00-05:00"), 67],
  ["Dec6 after 19h", new Date("2026-12-06T19:00:00-05:00"), 66],
  ["Dec25 before 19h", new Date("2026-12-25T14:36:00-05:00"), 48],
  ["Dec25 at 19h", new Date("2026-12-25T19:00:00-05:00"), 47],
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
ok(
  getLiveNameJ(new Date("2027-03-15T19:00:00-04:00")) === null,
  "far future → null (completed)",
);

process.exit(failed ? 1 : 0);

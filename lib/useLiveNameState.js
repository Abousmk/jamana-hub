"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import { getLiveNameKey, getNameByJ } from "@/lib/namesCalendar";

/** Checked every minute, so a page left open moves on at 19:00 by itself. */
function subscribe(onChange) {
  const timer = window.setInterval(onChange, 60_000);
  document.addEventListener("visibilitychange", onChange);
  return () => {
    window.clearInterval(timer);
    document.removeEventListener("visibilitychange", onChange);
  };
}

/** A primitive, so the snapshot stays stable between renders. */
const readCalendar = () => getLiveNameKey(new Date());

/**
 * The live calendar state, kept current while the page stays open.
 * Pass `server`, the getLiveNameKey() the server rendered, so hydration
 * matches even when the visitor's clock is on another episode.
 */
export function useLiveNameState(server) {
  const [initial] = useState(() => server ?? readCalendar());
  const live = useSyncExternalStore(subscribe, readCalendar, () => initial);

  return useMemo(
    () =>
      typeof live === "number"
        ? { status: "live", j: live, name: getNameByJ(live) }
        : { status: live, j: null, name: null },
    [live],
  );
}

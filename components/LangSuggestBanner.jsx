"use client";

import { useCallback, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  getLocaleFromPathname,
  stripLocalePrefix,
  withLocale,
} from "@/lib/locale";

const STORAGE_KEY = "jamana-lang";
const DISMISS_KEY = "jamana-lang-suggest-dismissed";
const DISMISS_EVENT = "jamana-lang-suggest-dismiss";

function subscribe(onStoreChange) {
  window.addEventListener(DISMISS_EVENT, onStoreChange);
  window.addEventListener("storage", onStoreChange);
  return () => {
    window.removeEventListener(DISMISS_EVENT, onStoreChange);
    window.removeEventListener("storage", onStoreChange);
  };
}

function getSuggestSnapshot(pathname) {
  try {
    const locale = getLocaleFromPathname(pathname || "/");
    if (locale === "en") return false;
    if (window.localStorage.getItem(STORAGE_KEY)) return false;
    if (window.sessionStorage.getItem(DISMISS_KEY) === "1") return false;
    return String(navigator.language || "")
      .toLowerCase()
      .startsWith("en");
  } catch {
    return false;
  }
}

/**
 * Optional one-line English hint on FR routes when no language is saved
 * and the browser prefers English. Never redirects automatically.
 */
export default function LangSuggestBanner() {
  const pathname = usePathname() || "/";
  const getSnapshot = useCallback(
    () => getSuggestSnapshot(pathname),
    [pathname],
  );
  const visible = useSyncExternalStore(subscribe, getSnapshot, () => false);

  if (!visible) return null;

  const enHref = withLocale(stripLocalePrefix(pathname), "en");

  return (
    <div className="relative z-[60] border-b border-gold/20 bg-green-deep/95 text-cream">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-3 px-page py-2">
        <p className="font-util text-[0.7rem] uppercase tracking-[0.14em] text-cream/80">
          Read this in English
        </p>
        <div className="flex items-center gap-3">
          <Link
            href={enHref}
            className="font-util text-[0.7rem] uppercase tracking-[0.14em] text-gold transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            English
          </Link>
          <button
            type="button"
            aria-label="Dismiss"
            onClick={() => {
              try {
                window.sessionStorage.setItem(DISMISS_KEY, "1");
              } catch {
                /* ignore */
              }
              window.dispatchEvent(new Event(DISMISS_EVENT));
            }}
            className="font-util text-[0.7rem] uppercase tracking-[0.14em] text-cream/50 transition-colors hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

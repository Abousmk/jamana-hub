"use client";

import { useCallback, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LANG_STORAGE_KEY } from "@/lib/i18n";
import {
  getLocaleFromPathname,
  stripLocalePrefix,
  withLocale,
} from "@/lib/locale";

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
    if (window.localStorage.getItem(LANG_STORAGE_KEY)) return false;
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
    <div lang="en" className="relative z-[60] border-b border-gold/45 bg-green-deep">
      <div className="shell flex items-center justify-between gap-4 py-1">
        <Link href={enHref} hrefLang="en" className="text-link inline-flex min-h-11 items-center">
          Read this page in English
        </Link>
        <button
          type="button"
          onClick={() => {
            try {
              window.sessionStorage.setItem(DISMISS_KEY, "1");
            } catch {
              /* ignore */
            }
            window.dispatchEvent(new Event(DISMISS_EVENT));
          }}
          className="quiet-link cursor-pointer"
        >
          Close
        </button>
      </div>
    </div>
  );
}

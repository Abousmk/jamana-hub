export const SCROLL_LOCK_EVENT = "jamana:scroll-lock";
export const SCROLL_UNLOCK_EVENT = "jamana:scroll-unlock";

export function lockPageScroll() {
  document.body.style.overflow = "hidden";
  window.dispatchEvent(new Event(SCROLL_LOCK_EVENT));
}

export function unlockPageScroll() {
  document.body.style.overflow = "";
  window.dispatchEvent(new Event(SCROLL_UNLOCK_EVENT));
}

export const EASE = [0.22, 1, 0.36, 1];
export const EDITORIAL_EASE = [0.16, 1, 0.3, 1];
export const EDITORIAL_DURATION = 0.5;
export const EDITORIAL_Y = 16;

const editorialTransition = {
  duration: EDITORIAL_DURATION,
  ease: EDITORIAL_EASE,
};

export const fadeUp = {
  hidden: { opacity: 0, y: EDITORIAL_Y },
  show: {
    opacity: 1,
    y: 0,
    transition: editorialTransition,
  },
};

export const editorialFadeUp = {
  hidden: { opacity: 0, y: EDITORIAL_Y },
  show: {
    opacity: 1,
    y: 0,
    transition: editorialTransition,
  },
};

export function editorialFadeAt(delay = 0) {
  return {
    hidden: { opacity: 0, y: EDITORIAL_Y },
    show: {
      opacity: 1,
      y: 0,
      transition: { ...editorialTransition, delay },
    },
  };
}

export const editorialViewport = {
  once: true,
  margin: "-5% 0px",
};

export function makeEditorialStagger(staggerChildren, delayChildren = 0) {
  return {
    hidden: {},
    show: { transition: { staggerChildren, delayChildren } },
  };
}

/** Default cascade: 0 / 0.06 / 0.12 / 0.18 */
export const editorialStagger = makeEditorialStagger(0.06);

/** Manifesto 01/02/03 → 0, 0.06, 0.12 */
export const manifestoStagger = makeEditorialStagger(0.06);

/** 6 stats → 0, 0.05, 0.10, 0.15, 0.20, 0.25 */
export const statsStagger = makeEditorialStagger(0.05);

/** Ecosystem 4 cards → 0, 0.06, 0.12, 0.18 */
export const cardsStagger = makeEditorialStagger(0.06);

export const sectionFadeUp = {
  hidden: { opacity: 0, y: EDITORIAL_Y },
  show: {
    opacity: 1,
    y: 0,
    transition: editorialTransition,
  },
};

export const staticFade = {
  hidden: { opacity: 1, y: 0, scale: 1 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0, delay: 0 },
  },
};

export const stagger = makeEditorialStagger(0.05);

export const softFadeUp = {
  hidden: { opacity: 0, y: EDITORIAL_Y },
  show: {
    opacity: 1,
    y: 0,
    transition: editorialTransition,
  },
};

export const softStagger = makeEditorialStagger(0.05);

export const replayViewport = {
  once: false,
  margin: "-5% 0px",
  amount: 0.25,
};

export const emblemReveal = {
  hidden: { opacity: 0, scale: 0.82 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { duration: 1.6, ease: EASE },
  },
};

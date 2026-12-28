/**
 * Shared Lenis instance, set by SmoothScroll while smooth motion is on.
 * `travelling` is true during a long programmatic scroll, such as back to top.
 */
export const lenisRef = { current: null, travelling: false };

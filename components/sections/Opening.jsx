"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Hero from "@/components/sections/Hero";
import CircularText from "@/components/ui/CircularText";
import Emblem from "@/components/ui/Emblem";
import Film from "@/components/ui/Film";
import { useLang } from "@/lib/i18n";
import { lenisRef } from "@/lib/lenisRef";
import { INTRO_FILM } from "@/lib/media";

gsap.registerPlugin(ScrollTrigger);

const LIVE = "(prefers-reduced-motion: no-preference) and (scripting: enabled)";

/** Timeline units, one screen of scroll each. The CSS height matches SPAN. */
const SPAN = 3.1;
const ZOOM = 1.35;
const STOPS = [1.72, 2.88];

/** Size of the second film when it first shows, as a share of the screen. */
const FAR = 0.24;

/** The hero lies farther away, so it grows less and its picture stays sharp. */
const DEPTH = 0.75;

const clamp = (v) => Math.min(1, Math.max(0, v));

/**
 * The hero and what follows share one pinned screen. Scrolling moves the camera
 * forward: the hero film grows and slides past while a second film, nearer and
 * at its centre, grows faster until it fills the screen. The words then settle
 * inside that film, in two beats.
 *
 * Reduced motion and no JavaScript get the same content in normal flow.
 */
export default function Opening() {
  const { t } = useLang();
  const intro = t.intro;
  const rootRef = useRef(null);
  // 0: hero at rest. 1: zooming, both films play. 2: inside the second film.
  const [phase, setPhase] = useState(0);
  const [live, setLive] = useState(true);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const html = document.documentElement;
    const mm = gsap.matchMedia(root);

    mm.add({ live: LIVE, all: "all" }, (context) => {
      setLive(context.conditions.live);
      if (!context.conditions.live) return undefined;

      const heroFilm = root.querySelector(".scene-first .film");
      const heroCopy = root.querySelector(".scene-first .scene-split");
      const hero = root.querySelector(".dive-hero");
      const view = root.querySelector(".dive-window");
      const picture = view.querySelector(".film");
      const frame = root.querySelector(".dive-frame");
      const ring = root.querySelector(".dive-ring");
      const purpose = root.querySelectorAll(".dive-purpose .dive-item");
      const about = root.querySelectorAll(".dive-about .dive-item");
      const state = { z: 0 };

      const paint = () => {
        const { z } = state;
        const near = FAR ** (-z * DEPTH);
        const size = FAR ** (1 - z);
        const inside = z >= 0.999;
        const still = z <= 0.001;

        // The hero words belong to the same space, so they grow past the edges too.
        hero.style.opacity = inside ? "0" : "";
        heroFilm.style.transform = still ? "" : `scale(${near.toFixed(4)})`;
        heroFilm.style.opacity = still ? "" : (1 - 0.45 * clamp((z - 0.35) / 0.5)).toFixed(3);
        heroCopy.style.transform = still ? "" : `scale(${near.toFixed(4)})`;
        heroCopy.style.opacity = still ? "" : clamp(1 - z / 0.34).toFixed(3);

        view.style.transform = inside ? "none" : `scale(${size.toFixed(4)})`;
        view.style.opacity = clamp(z / 0.14).toFixed(3);
        // The film stays bright on the way in, and darkens as the words arrive.
        view.style.setProperty("--shade", (0.2 + 0.8 * clamp((z - 0.6) / 0.4)).toFixed(3));
        frame.style.width = `${(size * 100).toFixed(3)}%`;
        frame.style.height = `${(size * 100).toFixed(3)}%`;
        frame.style.opacity = (clamp(z / 0.14) * clamp((1 - z) / 0.12)).toFixed(3);

        setPhase(still ? 0 : inside ? 2 : 1);
      };

      const measure = () => {
        // Same vanishing point for the words as for the film: the screen's centre.
        const scene = heroCopy.parentElement;
        heroCopy.style.transformOrigin = `50% ${scene.offsetHeight / 2 - heroCopy.offsetTop}px`;
      };

      gsap.set([...purpose, ...about], { opacity: 0 });
      gsap.set(ring, { autoAlpha: 0 });
      measure();
      paint();

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.5,
          onRefresh: measure,
          onToggle: ({ isActive }) => {
            if (isActive) html.dataset.dive = "1";
            else delete html.dataset.dive;
          },
        },
      });

      tl.to(state, { z: 1, duration: ZOOM, ease: "sine.inOut", onUpdate: paint }, 0)
        .fromTo(picture, { scale: 1 }, { scale: 1.06, duration: SPAN }, 0)
        .fromTo(ring, { autoAlpha: 0, scale: 0.72 }, { autoAlpha: 1, scale: 1, duration: 0.5, ease: "power2.out" }, 1.08)
        .fromTo(
          purpose,
          { opacity: 0, y: 48 },
          { opacity: 1, y: 0, duration: 0.42, stagger: 0.1, ease: "power2.out" },
          1.12,
        )
        // Leaving keeps the forward movement: the ring comes past the camera.
        .to(purpose, { opacity: 0, y: -40, duration: 0.28, ease: "power1.in", immediateRender: false }, 1.9)
        .to(ring, { autoAlpha: 0, scale: 1.7, duration: 0.36, ease: "power1.in", immediateRender: false }, 1.9)
        .fromTo(
          about,
          { opacity: 0, y: 48 },
          { opacity: 1, y: 0, duration: 0.38, stagger: 0.07, ease: "power2.out" },
          2.24,
        )
        .to({}, { duration: Math.max(0, SPAN - tl.duration()) });

      root.dataset.snaps = STOPS.map((s) => (s / SPAN).toFixed(3)).join(",");

      return () => {
        delete html.dataset.dive;
        delete root.dataset.snaps;
        [heroFilm, heroCopy, hero, view, frame].forEach((el) => el.removeAttribute("style"));
        setPhase(0);
      };
    });

    return () => mm.revert();
  }, []);

  // A link that is out of sight brings its screen back when the keyboard reaches it.
  const showHero = () => {
    if (phase === 0 || !live) return;
    if (lenisRef.current) lenisRef.current.scrollTo(0, { duration: 1 });
    else window.scrollTo({ top: 0 });
  };

  return (
    <div ref={rootRef} className="dive" data-phase={phase}>
      <div className="dive-stage">
        <div className="dive-hero" onFocus={showHero}>
          <Hero filmActive={phase < 2} filmControl={!live || phase === 0} />
        </div>

        <section className="dive-scene" aria-label={intro.label}>
          <div className="dive-window">
            <Film film={INTRO_FILM} first={false} active={!live || phase > 0} control={!live || phase === 2} />
          </div>
          <div className="dive-frame" aria-hidden="true" />

          <div className="dive-panel dive-purpose">
            <div className="dive-mission dive-item">
              <h2 className="label">{intro.missionLabel}</h2>
              <p className="dive-text">{intro.mission}</p>
            </div>
            <div className="dive-ring">
              <CircularText text={intro.ring}>
                <Emblem className="dive-emblem" />
              </CircularText>
            </div>
            <div className="dive-vision dive-item">
              <h2 className="label">{intro.visionLabel}</h2>
              <p className="dive-text">{intro.vision}</p>
            </div>
          </div>

          <div className="dive-panel dive-about">
            <div className="dive-item">
              <h2 className="label">{intro.whatLabel}</h2>
              <p className="title-l dive-statement">{intro.what}</p>
            </div>
            <div className="dive-offer">
              <h2 className="label dive-item">{intro.offerLabel}</h2>
              <ul>
                {intro.offer.map((line) => (
                  <li key={line} className="dive-offer-line dive-item">
                    {line}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

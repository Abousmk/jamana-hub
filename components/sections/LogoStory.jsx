"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Emblem from "@/components/ui/Emblem";
import LivingBackground from "@/components/ui/LivingBackground";
import { useLang } from "@/lib/i18n";
import { clamp, createEmblem, mix, smooth } from "@/lib/emblemCanvas";
import { STORY_SCENES } from "@/lib/media";

gsap.registerPlugin(ScrollTrigger);

/** Layers already gone at each step, for the still version. */
const GONE = [
  [],
  ["crescent"],
  ["crescent", "stairsUp", "stairsDown"],
  ["crescent", "ring", "stairsUp", "stairsDown"],
];

const CREAM = "#F5F0E3";

/** Timeline units, about one screen of scroll each. */
const STEPS = [0.55, 2.05, 3.55];
const LEAVE = 5.15;
const SPAN = LEAVE + 1.74 + 0.3 + 0.7;

/** Each photograph crossfades while the next step's words arrive. */
const PHOTO_CUES = STEPS.map((step) => [step / SPAN, (step + 0.85) / SPAN]);

function Words({ text }) {
  return text.split(" ").map((word, i) => (
    <span key={`${word}-${i}`}>
      <span className="story-word">
        <span>{word}</span>
      </span>{" "}
    </span>
  ));
}

/**
 * Pinned story. One scrubbed timeline drives both the emblem and the words, so
 * each text arrives while its piece is leaving. The last movement carries the
 * emblem through depth into the figures, on a cream ground.
 */
export default function LogoStory() {
  const { t } = useLang();
  const { title, items } = t.hub.manifestoList;
  const stats = t.stats;
  const rootRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    if (!root || !canvas) return undefined;

    const mm = gsap.matchMedia(root);

    mm.add(
      {
        live: "(prefers-reduced-motion: no-preference) and (scripting: enabled)",
        wide: "(min-width: 900px)",
        pointer: "(hover: hover) and (pointer: fine)",
      },
      (context) => {
        const { live, wide, pointer: hasPointer } = context.conditions;
        if (!live) return undefined;

        const stage = root.querySelector(".story-stage");
        const slotA = root.querySelector(".story-slot");
        const slotB = root.querySelector(".story-slot-stats");
        const panels = gsap.utils.toArray(".story-panel", root);
        const board = root.querySelector(".story-stats");
        const ctx = canvas.getContext("2d");
        if (!stage || !slotA || !slotB || !board || !ctx || panels.length <= STEPS.length) return undefined;
        const drawEmblem = createEmblem({ particles: wide ? 900 : 480 });

        const state = { crescent: 0, ring: 0, up: 0, down: 0, focus: 0, land: 0 };
        const fields = Object.keys(state);
        const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
        let box = { w: 0, h: 0, a: null, b: null, copy: 0 };
        let visible = false;
        let last = "";

        const measure = () => {
          const frame = stage.getBoundingClientRect();
          const ratio = Math.min(window.devicePixelRatio || 1, wide ? 1.75 : 2);
          const read = (el) => {
            const r = el.getBoundingClientRect();
            return {
              x: r.left - frame.left + r.width / 2,
              y: r.top - frame.top + r.height / 2,
              size: Math.min(r.width, r.height),
            };
          };
          const copy = read(panels[1] || panels[0]);
          box = { w: frame.width, h: frame.height, a: read(slotA), b: read(slotB), copy: copy.y };
          canvas.width = Math.round(box.w * ratio);
          canvas.height = Math.round(box.h * ratio);
          ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
          last = "";
        };

        // A soft patch of ground colour that quiets the photograph behind the words.
        const veil = (cx, cy, rx, ry, rgb, strength = 1) => {
          const fill = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
          fill.addColorStop(0, `rgba(${rgb}, ${0.88 * strength})`);
          fill.addColorStop(0.6, `rgba(${rgb}, ${0.7 * strength})`);
          fill.addColorStop(1, `rgba(${rgb}, 0)`);
          ctx.save();
          ctx.translate(cx, cy);
          ctx.scale(rx, ry);
          ctx.fillStyle = fill;
          ctx.fillRect(-1, -1, 2, 2);
          ctx.restore();
        };

        const render = () => {
          if (!visible) return;
          pointer.x += (pointer.tx - pointer.x) * 0.07;
          pointer.y += (pointer.ty - pointer.y) * 0.07;
          const n = (v) => (Number.isFinite(Number(v)) ? Number(v) : 0);
          const key = `${fields.map((f) => n(state[f]).toFixed(4)).join()}|${n(pointer.x).toFixed(3)}|${n(pointer.y).toFixed(3)}`;
          if (key === last) return;
          last = key;

          const { w, h, a, b } = box;
          const { land } = state;
          ctx.clearRect(0, 0, w, h);

          // The figure sinks away, then the whole mark comes back from that point.
          const sink = smooth(land / 0.36);
          const rise = smooth((land - 0.34) / 0.6);
          const far = { x: mix(a.x, w * 0.5, wide ? 0.75 : 0), y: mix(a.y, h * 0.46, wide ? 0.6 : 0.3) };
          const near = mix(1, wide ? 1.42 : 1.22, state.focus);
          const x = mix(mix(a.x, far.x, sink), b.x, rise);
          const y = mix(mix(a.y, far.y, sink), b.y, rise);
          const size = mix(mix(a.size * near, a.size * 0.07, sink), b.size, rise ** 1.25);

          // Daylight opens from behind the figure at its farthest.
          const dawn = smooth((land - 0.2) / 0.42);
          const reach = dawn * Math.hypot(Math.max(far.x, w - far.x), Math.max(far.y, h - far.y)) * 1.02;

          if (dawn < 1) {
            if (wide) veil(w * 0.22, h * 0.56, w * 0.34, h * 0.24, "10, 28, 21");
            else veil(w * 0.4, box.copy, w * 0.9, h * 0.16, "10, 28, 21", 0.8);
          }
          if (dawn > 0) {
            ctx.save();
            ctx.beginPath();
            if (dawn < 1) ctx.arc(far.x, far.y, reach, 0, Math.PI * 2);
            else ctx.rect(0, 0, w, h);
            ctx.clip();
            ctx.fillStyle = CREAM;
            ctx.fillRect(0, 0, w, h);
            ctx.restore();
          }

          const back = 1 - smooth((land - 0.34) / 0.4);
          const swing = (v) => Math.sin(clamp(v) * Math.PI);
          drawEmblem(ctx, {
            x: x + pointer.x * 10,
            y: y + pointer.y * 8,
            size,
            yaw:
              pointer.x * 0.42 + swing(state.crescent) * -0.26 + swing(state.ring) * 0.3 +
              swing(state.up) * 0.2 + swing((land - 0.3) / 0.7) * -0.75,
            pitch: pointer.y * -0.3 + swing(state.ring) * 0.12 + swing(land) * 0.18,
            gone: {
              crescent: state.crescent * back,
              ring: state.ring * back,
              stairsUp: state.up * back,
              stairsDown: state.down * back,
            },
            day: dawn,
          });
        };

        // ---- One timeline, in units of about one screen of scroll.
        const words = panels.map((p) => p.querySelectorAll(".story-word > span"));
        const bodies = panels.map((p) => p.querySelectorAll(".story-body"));
        gsap.set(panels, { opacity: 0 });
        gsap.set(panels[0], { opacity: 1 });
        gsap.set(board, { opacity: 0 });
        // Staggered pieces wait for their own start, so they are put away first.
        const boardWords = board.querySelectorAll(".story-word > span");
        const rows = board.querySelectorAll(".ledger-row");
        gsap.set([...words.slice(1).flatMap((list) => [...list]), ...boardWords], { yPercent: 115 });
        gsap.set(rows, { y: 70, opacity: 0 });

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: "bottom bottom",
            scrub: wide ? 0.5 : 0.35,
            invalidateOnRefresh: true,
          },
        });

        const swap = (from, to, at) => {
          tl.to(words[from], { yPercent: -115, duration: 0.3, stagger: 0.02, ease: "power2.in" }, at)
            .set(panels[from], { opacity: 0 }, at + 0.42);
          if (bodies[from].length) {
            tl.to(bodies[from], { y: -36, opacity: 0, duration: 0.28, ease: "power1.in" }, at);
          }
          if (!to) return;
          tl.set(panels[to], { opacity: 1 }, at + 0.3)
            .to(words[to], { yPercent: 0, duration: 0.36, stagger: 0.03, ease: "power3.out" }, at + 0.3)
            .fromTo(bodies[to], { y: 44, opacity: 0 }, { y: 0, opacity: 1, duration: 0.42, ease: "power2.out" }, at + 0.44);
        };

        const steps = STEPS;
        tl.to(state, { crescent: 1, duration: 1, ease: "sine.inOut" }, steps[0]);
        swap(0, 1, steps[0] + 0.06);
        tl.to(state, { up: 1, duration: 0.88, ease: "sine.inOut" }, steps[1])
          .to(state, { down: 1, duration: 0.88, ease: "sine.inOut" }, steps[1] + 0.12);
        swap(1, 2, steps[1] + 0.06);
        tl.to(state, { ring: 1, duration: 1, ease: "sine.inOut" }, steps[2])
          .to(state, { focus: 1, duration: 1, ease: "sine.inOut" }, steps[2] + 0.1);
        swap(2, 3, steps[2] + 0.06);

        const leave = LEAVE;
        swap(3, 0, leave - 0.05);
        tl.to(state, { land: 1, duration: 1.7 }, leave)
          .set(board, { opacity: 1 }, leave + 1.1)
          .to(boardWords, { yPercent: 0, duration: 0.4, stagger: 0.025, ease: "power3.out" }, leave + 1.12)
          .to(rows, { y: 0, opacity: 1, duration: 0.42, stagger: 0.16, ease: "power2.out" }, leave + 1.24)
          .fromTo(
            board.querySelectorAll(".story-source"),
            { opacity: 0 },
            { opacity: 1, duration: 0.3 },
            leave + 1.74,
          )
          .to({}, { duration: 0.7 });
        const span = tl.duration() || 1;
        const settled = [0.12, 1.48, 2.98, 4.48, span - 0.28].map((t) =>
          Math.min(0.995, Math.max(0, t / span)).toFixed(3),
        );
        root.dataset.snaps = settled.join(",");
        measure();
        const resize = new ResizeObserver(measure);
        resize.observe(stage);
        const watch = new IntersectionObserver(([entry]) => {
          visible = entry.isIntersecting;
          last = "";
        });
        watch.observe(stage);
        gsap.ticker.add(render);

        const onMove = (event) => {
          pointer.tx = (event.clientX / window.innerWidth) * 2 - 1;
          pointer.ty = (event.clientY / window.innerHeight) * 2 - 1;
        };
        const onLeave = () => {
          pointer.tx = 0;
          pointer.ty = 0;
        };
        if (hasPointer) {
          window.addEventListener("pointermove", onMove, { passive: true });
          document.documentElement.addEventListener("pointerleave", onLeave);
        }

        return () => {
          window.removeEventListener("pointermove", onMove);
          document.documentElement.removeEventListener("pointerleave", onLeave);
          gsap.ticker.remove(render);
          resize.disconnect();
          watch.disconnect();
        };
      },
    );

    return () => mm.revert();
  }, []);

  return (
    <section ref={rootRef} className="story" aria-label={title}>
      <div className="story-stage">
        <LivingBackground scenes={STORY_SCENES} triggerRef={rootRef} cues={PHOTO_CUES} />
        <canvas ref={canvasRef} className="story-canvas" aria-hidden="true" />
        <div className="story-slot" aria-hidden="true" />
        <div className="story-slot-stats" aria-hidden="true" />

        <div className="story-panel story-panel-first">
          <Emblem className="story-still" />
          <div className="story-copy">
            <h2 className="title-story">
              <Words text={title} />
            </h2>
          </div>
        </div>

        {items.map((item, i) => (
          <div key={item.title} className="story-panel">
            <Emblem without={GONE[i + 1]} className="story-still" />
            <div className="story-copy">
              <h3 className="title-story">
                <Words text={item.title} />
              </h3>
              <p className="story-body">{item.body}</p>
            </div>
          </div>
        ))}

        <div className="story-stats">
          <Emblem className="story-still" />
          <div>
            <h2 className="title-stats">
              <Words text={stats.title} />
            </h2>
            <dl className="ledger">
              {stats.items.map(({ number, label }) => (
                <div key={number} className="ledger-row">
                  <dt className="ledger-figure">{number}</dt>
                  <dd className="ledger-label">{label}</dd>
                </div>
              ))}
            </dl>
            <div className="story-source">
              <p>{stats.source}</p>
              <p>{stats.rezo}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

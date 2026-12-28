"use client";

import { useEffect, useId, useRef } from "react";

/**
 * JAMANA in Shippori Mincho B1 Medium (SIL Open Font License), as outlines with their
 * overlaps merged, so the strokes stay clean at any size.
 */
const LETTERS = [
  "M0 17.6Q0 13.4 2.6 11Q5.2 8.6 8.2 8.6Q13.2 8.6 18.4 12.8Q19.8 14 22.2 16.5Q24.6 19 25.4 19.8Q29.2 24 33 24Q36.2 24 38.6 21Q44.6 14 44.6 -13V-126.8Q44.6 -134.8 40.1 -137.7Q35.6 -140.6 27.2 -140.6H24.4Q23 -140.6 23 -143.2Q23 -146 24.4 -146H83.8Q85.4 -146 85.4 -143.2Q85.4 -140.6 83.8 -140.6H81Q72.4 -140.6 68.1 -137.5Q63.8 -134.4 63.8 -126.8L64 -14.6Q64 3.6 57.3 14.3Q50.6 25 41.3 29.2Q32 33.4 23.2 33.4Q15.6 33.4 10.4 30.8Q5.2 28.2 2.6 24.5Q0 20.8 0 17.6Z",
  "M261.2 -2.6Q261.2 0 260 0H200.2Q198.8 0 198.8 -2.6Q198.8 -4 199.1 -4.7Q199.4 -5.4 200.2 -5.4Q208 -5.4 213.3 -7.7Q218.6 -10 218.6 -15.4Q218.6 -18 217.4 -21.2L208 -48.2Q206.8 -51.8 203.2 -51.8H156.8Q153.2 -51.8 152 -48.4Q146.2 -32.2 144 -25.6Q142.4 -20.8 142.4 -17.6Q142.4 -5.4 161.8 -5.4Q162.6 -5.4 162.8 -4.5Q163 -3.6 163 -2.6Q163 0 161.8 0H112Q110.6 0 110.6 -2.6Q110.6 -5.4 112 -5.4Q118.2 -5.4 124.1 -9.6Q130 -13.8 133.8 -23.2Q137 -31.2 179.2 -143.2Q180.2 -146 183.4 -147L188.2 -148.4Q189.8 -149 191 -149Q192.2 -149 192.6 -148.6Q193.2 -148.2 193.6 -147.2L201.6 -124.2Q208.4 -104.8 218.7 -74.9Q229 -45 237 -22.8Q241 -12.6 246.5 -9Q252 -5.4 260 -5.4Q260.8 -5.4 261 -4.5Q261.2 -3.6 261.2 -2.6ZM157.4 -62.4Q157.4 -61 158.4 -60.2Q159.4 -59.4 161.2 -59.4H199.2Q203 -59.4 203 -62.6L202.6 -64.2L183.4 -119.4Q182.6 -122.2 181.4 -123.6Q180.4 -124.6 180 -124.4Q179.8 -124.4 179.6 -124Q173.4 -107.4 157.8 -64.2Q157.4 -63 157.4 -62.4Z",
  "M291.8 0Q290.2 0 290.2 -2.8Q290.2 -5.4 291.8 -5.4H294.4Q300.8 -5.4 306.2 -10.1Q311.6 -14.8 311.6 -22V-128.4Q311.6 -135.2 307.3 -137.9Q303 -140.6 294.4 -140.6H291.8Q290.4 -140.6 290.4 -143.2Q290.4 -146 291.8 -146H328.8Q332.6 -146 333.8 -142.8L376.8 -39Q378 -36.2 379.6 -36.2Q381.6 -36.2 382.4 -38.8L426.4 -142.8Q427.8 -146 431.4 -146H467Q467.8 -146 468.1 -145.3Q468.4 -144.6 468.4 -143.2Q468.4 -140.6 467 -140.6H464.2Q455.4 -140.6 451.3 -137.6Q447.2 -134.6 447.2 -127V-19.2Q447.2 -11.4 451.4 -8.4Q455.6 -5.4 464.2 -5.4H467Q468.4 -5.4 468.4 -2.8Q468.4 0 467 0H408Q406.8 0 406.8 -2.8Q406.8 -5.4 408 -5.4H411.2Q419.8 -5.4 424 -8.4Q428.2 -11.4 428.2 -19.2V-114.6Q428.2 -116.4 427.6 -117.3Q427 -118.2 426 -118.2Q424.6 -118.2 423.4 -115.6L376.4 -3.2Q375.2 0 373.4 0Q371.6 0 370.4 -3.2L324.4 -114.4Q323.2 -117 321.8 -117Q320.8 -117 320.2 -116.1Q319.6 -115.2 319.6 -113.4V-22Q319.6 -14.8 325.1 -10.1Q330.6 -5.4 336.8 -5.4H339.6Q340.8 -5.4 340.8 -2.8Q340.8 0 339.6 0Z",
  "M648.6 -2.6Q648.6 0 647.4 0H587.6Q586.2 0 586.2 -2.6Q586.2 -4 586.5 -4.7Q586.8 -5.4 587.6 -5.4Q595.4 -5.4 600.7 -7.7Q606 -10 606 -15.4Q606 -18 604.8 -21.2L595.4 -48.2Q594.2 -51.8 590.6 -51.8H544.2Q540.6 -51.8 539.4 -48.4Q533.6 -32.2 531.4 -25.6Q529.8 -20.8 529.8 -17.6Q529.8 -5.4 549.2 -5.4Q550 -5.4 550.2 -4.5Q550.4 -3.6 550.4 -2.6Q550.4 0 549.2 0H499.4Q498 0 498 -2.6Q498 -5.4 499.4 -5.4Q505.6 -5.4 511.5 -9.6Q517.4 -13.8 521.2 -23.2Q524.4 -31.2 566.6 -143.2Q567.6 -146 570.8 -147L575.6 -148.4Q577.2 -149 578.4 -149Q579.6 -149 580 -148.6Q580.6 -148.2 581 -147.2L589 -124.2Q595.8 -104.8 606.1 -74.9Q616.4 -45 624.4 -22.8Q628.4 -12.6 633.9 -9Q639.4 -5.4 647.4 -5.4Q648.2 -5.4 648.4 -4.5Q648.6 -3.6 648.6 -2.6ZM544.8 -62.4Q544.8 -61 545.8 -60.2Q546.8 -59.4 548.6 -59.4H586.6Q590.4 -59.4 590.4 -62.6L590 -64.2L570.8 -119.4Q570 -122.2 568.8 -123.6Q567.8 -124.6 567.4 -124.4Q567.2 -124.4 567 -124Q560.8 -107.4 545.2 -64.2Q544.8 -63 544.8 -62.4Z",
  "M677.6 0Q676.4 0 676.4 -2.8Q676.4 -5.4 677.6 -5.4H680.4Q686.8 -5.4 692.1 -10.1Q697.4 -14.8 697.4 -22V-127.6Q696.6 -134.4 692.6 -137.3Q688.6 -140.2 680.6 -140.6H679Q677 -140.6 676.4 -141.6Q676.2 -142 676.2 -143.2Q676.2 -146 677.6 -146H711.8Q715 -146 716.8 -143.4L788.2 -41.8Q789.6 -39.8 791 -39.8Q792 -39.8 792.7 -40.8Q793.4 -41.8 793.4 -43.6V-124Q793.4 -128.8 790.7 -132.6Q788 -136.4 783.9 -138.5Q779.8 -140.6 776 -140.6H773.2Q771.8 -140.6 771.8 -143.2Q771.8 -144.6 772.1 -145.3Q772.4 -146 773.2 -146H821Q822 -146 822.3 -145.3Q822.6 -144.6 822.6 -143.2Q822.6 -140.6 821 -140.6H818.2Q811.8 -140.6 806.5 -135.9Q801.2 -131.2 801.2 -124V-4.2Q801.2 0 797.6 0H797Q793.8 0 792 -2.6L710.6 -119.2Q709.2 -121.2 707.8 -121.2Q705.4 -121.2 705.4 -117.6V-22Q705.4 -14.6 711 -10Q716.6 -5.4 722.8 -5.4H725.6Q727 -5.4 727 -2.8Q727 0 725.6 0Z",
  "M999 -2.6Q999 0 997.8 0H938Q936.6 0 936.6 -2.6Q936.6 -4 936.9 -4.7Q937.2 -5.4 938 -5.4Q945.8 -5.4 951.1 -7.7Q956.4 -10 956.4 -15.4Q956.4 -18 955.2 -21.2L945.8 -48.2Q944.6 -51.8 941 -51.8H894.6Q891 -51.8 889.8 -48.4Q884 -32.2 881.8 -25.6Q880.2 -20.8 880.2 -17.6Q880.2 -5.4 899.6 -5.4Q900.4 -5.4 900.6 -4.5Q900.8 -3.6 900.8 -2.6Q900.8 0 899.6 0H849.8Q848.4 0 848.4 -2.6Q848.4 -5.4 849.8 -5.4Q856 -5.4 861.9 -9.6Q867.8 -13.8 871.6 -23.2Q874.8 -31.2 917 -143.2Q918 -146 921.2 -147L926 -148.4Q927.6 -149 928.8 -149Q930 -149 930.4 -148.6Q931 -148.2 931.4 -147.2L939.4 -124.2Q946.2 -104.8 956.5 -74.9Q966.8 -45 974.8 -22.8Q978.8 -12.6 984.3 -9Q989.8 -5.4 997.8 -5.4Q998.6 -5.4 998.8 -4.5Q999 -3.6 999 -2.6ZM895.2 -62.4Q895.2 -61 896.2 -60.2Q897.2 -59.4 899 -59.4H937Q940.8 -59.4 940.8 -62.6L940.4 -64.2L921.2 -119.4Q920.4 -122.2 919.2 -123.6Q918.2 -124.6 917.8 -124.4Q917.6 -124.4 917.4 -124Q911.2 -107.4 895.6 -64.2Q895.2 -63 895.2 -62.4Z",
];

const VIEW = { x: -5, y: -154, width: 1009, height: 193 };
const MID = VIEW.x + VIEW.width / 2;

/**
 * The outline draws itself on entry. Under the pointer, a gold light fills the
 * letters and follows; without a hovering pointer it sweeps across by itself
 * while the word is on screen.
 */
export default function HoverWordmark() {
  const ref = useRef(null);
  const glowRef = useRef(null);
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");

  useEffect(() => {
    const svg = ref.current;
    const glow = glowRef.current;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hovers = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (still) {
      svg.dataset.drawn = "true";
      return undefined;
    }

    svg.dataset.drawn = "false";
    const spot = { x: MID, y: -70, r: 0, tx: MID, ty: -70, tr: 0 };
    let frame = 0;
    let visible = false;
    let started = 0;

    const tick = (now) => {
      frame = 0;
      if (!visible) return;
      if (!hovers) {
        if (!started) started = now + 1500;
        const t = Math.max(0, now - started) / 1000;
        spot.tx = MID - Math.cos(t * 0.62) * (VIEW.width / 2 + 20);
        spot.ty = -72 + Math.sin(t * 0.9) * 34;
        spot.tr = now > started ? 205 : 0;
      }
      const ease = hovers ? 0.14 : 0.08;
      spot.x += (spot.tx - spot.x) * ease;
      spot.y += (spot.ty - spot.y) * ease;
      spot.r += (spot.tr - spot.r) * 0.09;
      glow.setAttribute("cx", spot.x.toFixed(1));
      glow.setAttribute("cy", spot.y.toFixed(1));
      glow.setAttribute("r", Math.max(0.01, spot.r).toFixed(1));
      const moving =
        Math.abs(spot.tx - spot.x) + Math.abs(spot.ty - spot.y) + Math.abs(spot.tr - spot.r) > 0.3;
      if (!hovers || moving) frame = window.requestAnimationFrame(tick);
    };
    const wake = () => {
      if (!frame) frame = window.requestAnimationFrame(tick);
    };

    const watch = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (entry.intersectionRatio > 0.3) svg.dataset.drawn = "true";
        if (visible) wake();
      },
      { threshold: [0, 0.35] },
    );
    watch.observe(svg);

    const move = (event) => {
      const box = svg.getBoundingClientRect();
      spot.tx = VIEW.x + ((event.clientX - box.left) / box.width) * VIEW.width;
      spot.ty = VIEW.y + ((event.clientY - box.top) / box.height) * VIEW.height;
      if (spot.tr === 0 && spot.r < 4) {
        spot.x = spot.tx;
        spot.y = spot.ty;
      }
      spot.tr = 190;
      wake();
    };
    const leave = () => {
      spot.tr = 0;
      wake();
    };
    if (hovers) {
      svg.addEventListener("pointermove", move);
      svg.addEventListener("pointerleave", leave);
    }

    return () => {
      window.cancelAnimationFrame(frame);
      watch.disconnect();
      svg.removeEventListener("pointermove", move);
      svg.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <svg
      ref={ref}
      className="wordmark"
      viewBox={`${VIEW.x} ${VIEW.y} ${VIEW.width} ${VIEW.height}`}
      aria-hidden="true"
    >
      <defs>
        <radialGradient
          id={`${id}-glow`}
          ref={glowRef}
          gradientUnits="userSpaceOnUse"
          cx={MID}
          cy="-70"
          r="0.01"
        >
          <stop offset="0" stopColor="#fff" />
          <stop offset="0.45" stopColor="#fff" stopOpacity="0.75" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-gold`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#E8D9A0" />
          <stop offset="0.5" stopColor="#C8A951" />
          <stop offset="1" stopColor="#E8D9A0" />
        </linearGradient>
        <mask id={`${id}-mask`} maskUnits="userSpaceOnUse" {...VIEW}>
          <rect {...VIEW} fill={`url(#${id}-glow)`} />
        </mask>
      </defs>
      <rect {...VIEW} fill="transparent" />
      <g className="wordmark-line">
        {LETTERS.map((d, i) => (
          <path key={d} d={d} pathLength="1" style={{ "--i": i }} />
        ))}
      </g>
      <g className="wordmark-gold" mask={`url(#${id}-mask)`} fill={`url(#${id}-gold)`}>
        {LETTERS.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
    </svg>
  );
}

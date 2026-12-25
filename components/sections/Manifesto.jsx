"use client";

import { useRef } from "react";
import { motion, useTransform } from "framer-motion";
import Reveal from "@/components/ui/Reveal";
import { useLang } from "@/lib/i18n";
import { useSlowScroll } from "@/lib/useSlowScroll";

/** Share of the scroll during which each part of the staircase is drawn. */
const TREADS = [
  [0, 0.28],
  [0.38, 0.62],
  [0.72, 1],
];
const RISERS = [null, [0.28, 0.38], [0.62, 0.72]];

function Stair({ item, index, progress }) {
  const tread = useTransform(progress, TREADS[index], [0, 1]);
  const riser = useTransform(progress, RISERS[index] ?? [0, 1], [0, 1]);

  return (
    <li className="stair">
      <motion.span className="stair-tread" style={{ scaleX: tread }} aria-hidden="true" />
      {RISERS[index] ? (
        <motion.span className="stair-riser" style={{ scaleY: riser }} aria-hidden="true" />
      ) : null}
      <Reveal index={index}>
        <h3 className="title-m">{item.title}</h3>
        <p className="copy mt-4">{item.body}</p>
      </Reveal>
    </li>
  );
}

/** Three convictions set as rising steps, after the stairs in the emblem. */
export default function Manifesto() {
  const { t } = useLang();
  const { title, items } = t.hub.manifestoList;
  const ref = useRef(null);
  const progress = useSlowScroll(ref, ["start 75%", "end 80%"], 1);

  return (
    <section className="section">
      <div className="shell">
        <div ref={ref} className="stairs">
          <Reveal as="h2" className="title-l stairs-title">
            {title}
          </Reveal>
          <ol className="stairs-list">
            {items.map((item, i) => (
              <Stair key={item.title} item={item} index={i} progress={progress} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

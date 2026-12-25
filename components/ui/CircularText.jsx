"use client";

import { useMemo } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { EMBLEM_SRC, IMAGE_QUALITY } from "@/lib/imageConfig";
import { useMotionActive } from "@/lib/useMotionActive";
import "./CircularText.css";

export default function CircularText({
  text = "BÂTIR SANS COMPROMETTRE SA FOI · ",
  size = 200,
  spinDuration = 50,
  fontSize = 11,
  className = "",
}) {
  const { motionActive } = useMotionActive();
  const letters = useMemo(() => Array.from(text), [text]);

  return (
    <div
      className={`circular-text ${className}`.trim()}
      style={{ width: size, height: size, fontSize }}
      aria-hidden="true"
    >
      <motion.div
        className="circular-text__ring"
        animate={motionActive ? { rotate: 360 } : { rotate: 0 }}
        transition={
          motionActive
            ? { duration: spinDuration, ease: "linear", repeat: Infinity }
            : { duration: 0 }
        }
      >
        {letters.map((letter, i) => {
          const angle = (360 / letters.length) * i;
          return (
            <span
              key={`${letter}-${i}`}
              className="circular-text__letter"
              style={{ transform: `rotate(${angle}deg)` }}
            >
              <span className="circular-text__glyph">{letter}</span>
            </span>
          );
        })}
      </motion.div>
      <div className="circular-text__center">
        <Image
          src={EMBLEM_SRC}
          alt=""
          width={90}
          height={90}
          quality={IMAGE_QUALITY.emblem}
        />
      </div>
    </div>
  );
}

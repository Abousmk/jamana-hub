"use client";

import { motion, useMotionValue, useTransform } from "framer-motion";

/** Distance from centre to the notches of an eight-pointed star of radius 1. */
const NOTCH = Math.cos(Math.PI / 4) / Math.cos(Math.PI / 8);
const RADIUS = 496;

const point = (radius, degrees) => {
  const a = (degrees * Math.PI) / 180;
  return `${(radius * Math.cos(a)).toFixed(2)} ${(radius * Math.sin(a)).toFixed(2)}`;
};

const square = (radius, turn) =>
  `M${[0, 90, 180, 270].map((d) => point(radius, d + turn)).join("L")}Z`;

function Ring({ index, radius, turn, progress, shear }) {
  const direction = index % 2 === 0 ? 1 : -1;
  const rotate = useTransform(progress, (p) => p * shear * direction * (1 + index * 0.35));

  return (
    <motion.g className="star-ring" style={{ rotate, "--i": index }}>
      <path d={square(radius, turn)} pathLength="1" />
      <path d={square(radius, turn + 45)} pathLength="1" />
    </motion.g>
  );
}

/**
 * The brand motif: an eight-pointed star made of two squares. Each inner star
 * sits exactly in the notches of the one around it. With `progress`, the rings
 * slowly turn against each other as the page scrolls. `from` skips the outer
 * rings, so one star can be split into layers that move at different speeds.
 */
export default function Star({ from = 0, rings = 4, progress, shear = 24, draw = false }) {
  const still = useMotionValue(0);

  return (
    <svg
      viewBox="-500 -500 1000 1000"
      className={`star ${draw ? "star-draw" : ""}`}
      aria-hidden="true"
      focusable="false"
    >
      {Array.from({ length: rings }, (_, n) => from + n).map((i) => (
        <Ring
          key={i}
          index={i}
          radius={RADIUS * NOTCH ** i}
          turn={i * 22.5}
          progress={progress ?? still}
          shear={progress ? shear : 0}
        />
      ))}
    </svg>
  );
}

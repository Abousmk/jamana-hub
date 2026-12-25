"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useTransform } from "framer-motion";
import { useSlowScroll } from "@/lib/useSlowScroll";

/**
 * Photograph filling its nearest positioned parent. It moves a little slower
 * than the page, so the text in front reads as a separate plane.
 */
export default function Photo({
  src,
  className = "",
  position = "50% 50%",
  sizes = "100vw",
  eager = false,
}) {
  const ref = useRef(null);
  const progress = useSlowScroll(ref, ["start end", "end start"], 0.5);
  const y = useTransform(progress, [0, 1], ["-7%", "7%"]);

  return (
    <div ref={ref} className={`photo ${className}`} aria-hidden="true">
      <motion.div className="photo-plane" style={{ y }}>
        <Image
          src={src}
          alt=""
          fill
          sizes={sizes}
          quality={75}
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : "auto"}
          className="object-cover"
          style={{ objectPosition: position }}
        />
      </motion.div>
    </div>
  );
}

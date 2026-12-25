import Image from "next/image";
import { IMAGE_QUALITY, IMAGE_SIZES } from "@/lib/imageConfig";

/**
 * Dimmed architecture photo behind a section.
 * Decorative only (empty alt) — text stays on TextVeil / content layer.
 */
export default function AtmosphereBackdrop({
  src,
  position = "50% 40%",
  opacity = 0.88,
  className = "",
  veil = "default",
}) {
  const veilClass =
    veil === "band"
      ? "bg-gradient-to-b from-green-abyss/40 via-green-abyss/25 to-green-abyss/75"
      : veil === "soft"
        ? "bg-gradient-to-b from-green-abyss/45 via-green-abyss/50 to-green-abyss/88"
        : "bg-gradient-to-b from-green-abyss/55 via-green-abyss/48 to-green-abyss/90";

  return (
    <div
      className={`pointer-events-none absolute inset-0 z-0 overflow-hidden ${className}`.trim()}
      aria-hidden="true"
    >
      <Image
        src={src}
        alt=""
        fill
        sizes={IMAGE_SIZES.full}
        quality={IMAGE_QUALITY.section}
        className="object-cover"
        style={{ objectPosition: position, opacity }}
      />
      {/* Local dark gradient: photo readable as atmosphere, type stays on TextVeil */}
      <div className={`absolute inset-0 ${veilClass}`} />
      <div className="absolute inset-0 bg-gradient-to-r from-green-abyss/35 via-transparent to-green-abyss/35" />
    </div>
  );
}

/** Slim full-bleed photo band between sections — not a content block. */
export function AtmosphereBand({
  src,
  position = "50% 45%",
  className = "",
}) {
  return (
    <div
      className={`relative h-[min(32vh,260px)] min-h-[140px] w-full max-w-full overflow-hidden ${className}`.trim()}
      aria-hidden="true"
    >
      <AtmosphereBackdrop
        src={src}
        position={position}
        opacity={0.82}
        veil="band"
      />
      <div className="absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-green-abyss to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-green-abyss to-transparent" />
    </div>
  );
}

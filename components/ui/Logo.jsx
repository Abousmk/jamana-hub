import Image from "next/image";
import { EMBLEM_QUALITY, EMBLEM_SRC, WORDMARK_SRC } from "@/lib/imageConfig";

/** Emblem with the JAMANA lettering beside it, both straight from the logo files. */
export default function Logo({ className = "", priority = false }) {
  return (
    <span className={`inline-flex items-center gap-[clamp(0.5rem,2.6vw,0.75rem)] md:gap-4 ${className}`}>
      <Image
        src={EMBLEM_SRC}
        alt="Jamana Hub"
        width={427}
        height={423}
        quality={EMBLEM_QUALITY}
        sizes="64px"
        preload={priority}
        className="h-[clamp(2.5rem,12vw,3rem)] w-auto md:h-14"
      />
      <Image
        src={WORDMARK_SRC}
        alt=""
        width={273}
        height={57}
        quality={EMBLEM_QUALITY}
        sizes="128px"
        preload={priority}
        className="h-[clamp(0.875rem,4.6vw,1.15rem)] w-auto md:h-[1.4rem]"
      />
    </span>
  );
}

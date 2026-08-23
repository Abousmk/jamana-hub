/**
 * Local photography via Pexels (https://www.pexels.com/license/).
 * Attribution in comments only — not shown in UI.
 * Images are illustrative; they do not depict actual Jamana Hub members.
 *
 * Quality, sizes, and emblem paths: see lib/imageConfig.js
 */

export { EMBLEM_SRC, LOGO_SRC } from "./imageConfig";

export const images = {
  // Pexels: Roman Odintsov — Hagia Sophia god rays
  hero: {
    src: "/images/hagia-sophia-rays.png",
    alt: {
      fr: "Rayons lumineux dans l'intérieur d'une mosquée historique",
      en: "God rays in a historic mosque interior",
    },
  },
  // Pexels: İsmail Altın — community through star cutout
  about: {
    src: "/images/community-prayer.png",
    imageClassName: "object-[50%_42%]",
    alt: {
      fr: "Communauté en prière dans une mosquée",
      en: "Community praying in a mosque",
    },
  },
  // Pexels: Abdghat — mosque silhouette at sunset
  editorial: {
    src: "/images/mosque-sunset.png",
    alt: {
      fr: "Silhouette de mosquée au coucher du soleil",
      en: "Mosque silhouette at sunset",
    },
  },
  // Pexels: Wahyu Prabowo — ornate hallway lanterns
  statsBand: {
    src: "/images/mosque-hallway.png",
    alt: {
      fr: "Couloir orné de lanternes dans une mosquée",
      en: "Ornate lantern-lined mosque hallway",
    },
  },
  // Pexels: Fatih Korkmazyürek — Hagia Sophia calligraphy
  exclusiveFilter: {
    src: "/images/hagia-calligraphy.png",
    imageClassName: "object-[68%_36%]",
    alt: {
      fr: "Calligraphie islamique sur une voûte monumentale",
      en: "Islamic calligraphy on a monumental arch",
    },
  },
  // Pexels: Ebahir — modern mosque dome teal/gold
  manifeste: {
    src: "/images/mosque-dome.png",
    imageClassName: "object-[50%_28%]",
    alt: {
      fr: "Dôme de mosquée moderne aux teintes or et turquoise",
      en: "Modern mosque dome in gold and teal",
    },
  },
  // Pexels: Abdghat — mosque silhouette at sunset
  finalCta: {
    src: "/images/mosque-sunset.png",
    alt: {
      fr: "Horizon nocturne avec silhouette de mosquée",
      en: "Night skyline with mosque silhouette",
    },
  },
  benefits: [
    // Pexels: Yusuf Kaya — congregation, chandeliers
    {
      src: "/images/mosque-congregation.png",
      alt: {
        fr: "Congrégation sous les lustres d'une mosquée",
        en: "Congregation beneath mosque chandeliers",
      },
    },
    // Pexels: Ebahir — modern dome
    {
      src: "/images/mosque-dome.png",
      alt: {
        fr: "Dôme de mosquée aux détails dorés",
        en: "Mosque dome with golden details",
      },
    },
    // Pexels: Roman Odintsov — god rays
    {
      src: "/images/hagia-sophia-rays.png",
      alt: {
        fr: "Lumière traversant une voûte sacrée",
        en: "Light through a sacred vaulted ceiling",
      },
    },
    // Pexels: Wahyu Prabowo — hallway perspective
    {
      src: "/images/mosque-hallway.png",
      alt: {
        fr: "Perspective profonde d'un corridor de mosquée",
        en: "Deep perspective of a mosque corridor",
      },
    },
    // Pexels: Fatih Korkmazyürek — calligraphy
    {
      src: "/images/hagia-calligraphy.png",
      alt: {
        fr: "Art calligraphique islamique",
        en: "Islamic calligraphic art",
      },
    },
    // Pexels: İsmail Altın — community prayer
    {
      src: "/images/community-prayer.png",
      alt: {
        fr: "Communauté réunie en prière",
        en: "Community gathered in prayer",
      },
    },
  ],
};

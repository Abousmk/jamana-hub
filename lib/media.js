/**
 * Footage and photographs, free for commercial use without attribution. They
 * were cropped and graded toward the brand green, and are served from this repo.
 */

/*
 * Each film lists its files from best to most widely supported: AV1, then HEVC
 * for Apple devices that cannot play AV1, then H.264. The browser takes the
 * first one it can play. `large` is for big or dense screens.
 */
const AV1 = 'video/mp4; codecs="av01.0.08M.10"';
const AV1_LARGE = 'video/mp4; codecs="av01.0.12M.10"';
const HEVC = 'video/mp4; codecs="hvc1.2.4.L120.90"';
const HEVC_LARGE = 'video/mp4; codecs="hvc1.2.4.L150.90"';
const H264 = "video/mp4";

const film = (name) => ({
  large: [
    { src: `/film/${name}-desktop-large-av1.mp4`, type: AV1_LARGE },
    { src: `/film/${name}-desktop-large-hevc.mp4`, type: HEVC_LARGE },
  ],
  desktop: {
    poster: `/film/${name}-poster-desktop.webp`,
    sources: [
      { src: `/film/${name}-desktop-av1.mp4`, type: AV1 },
      { src: `/film/${name}-desktop.mp4`, type: H264 },
    ],
  },
  mobile: {
    poster: `/film/${name}-poster-mobile.webp`,
    sources: [
      { src: `/film/${name}-mobile-av1.mp4`, type: AV1 },
      { src: `/film/${name}-mobile-hevc.mp4`, type: HEVC },
      { src: `/film/${name}-mobile.mp4`, type: H264 },
    ],
  },
});

/** City film, six shots of Montreal. Sources are listed in public/film/SOURCES.txt. */
export const FILM = film("hero");

/**
 * City lights at night from the International Space Station. NASA footage,
 * listed in public/film/SOURCES.txt. The page does not name the places shown.
 */
export const INTRO_FILM = film("intro");

/** Sources, authors and licences are listed in public/images/SOURCES.txt. */
export const PHOTOS = {
  /** Old Montreal street. Matt Evanoff, 41207820. */
  street: "/images/street.webp",
  /** Hands on a plane. Daniel Reche, 7109999. */
  hands: "/images/hands.webp",
  /** Street clock, Old Montreal. William Finn, 41517220. */
  clock: "/images/clock.webp",
  /** Open door. Benedek Kaufmann, 18968224. */
  door: "/images/door.webp",
  /** Stone entrance, Old Montreal. William Finn, 41534954. */
  facade: "/images/facade.webp",
  /** The St. Lawrence at dusk. Frame from video 3881018. */
  river: "/images/river.webp",
  /** Jacques-Cartier bridge in winter. Frame from video 3881018. */
  bridge: "/images/bridge.webp",
  /** Minaret and dome with the moon at dusk, Istanbul. Yusuf Kaya, Pexels. */
  minaretMoon: "/images/minaret-moon.webp",
  /** Quran cover with gold ornament. Sidik Kurniawan, Unsplash. */
  quranCover: "/images/quran-cover.webp",
  /** Quran on a wooden stand, Grand Mosque, Kuwait City. Optical Chemist, Pexels. */
  quranStand: "/images/quran-stand.webp",
  /** Hagia Sophia interior, Istanbul. fotovegraf, Pexels. */
  hagiaSophia: "/images/hagia-sophia.webp",
  /** Suleymaniye Mosque under a starry sky, Istanbul. Fatih Doğrul, Pexels. */
  starryMosque: "/images/starry-mosque.webp",
  /** Aerial night view of Toronto. Blue Arauz, Pexels. */
  nightCity: "/images/night-city.webp",
};

/*
 * A scene's `position` frames it on desktop, `tablet` below 1024px and `mobile`
 * below 768px. `dim` lowers a brighter photograph. `sizes` covers the width a
 * landscape photograph really takes when it fills a tall screen. `wide` shows a
 * tall portrait at a gentler scale on landscape screens.
 */

/** One photograph for each step of the logo story, in order. None is Montreal. */
export const STORY_SCENES = [
  // Pourquoi Jamana existe: minaret and moon, echoing the crescent of the emblem.
  {
    src: PHOTOS.minaretMoon,
    position: "50% 36%",
    tablet: "50% 14%",
    mobile: "0% 50%",
    dim: 0.9,
    sizes: "(min-width: 1024px) 80vw, 120vw",
    wide: { ratio: "2249 / 4000", height: "200%", top: "-42%", x: "50%", fadeLeft: "9%", fadeRight: "70%" },
  },
  // L'isolement: alone in a wide city at night.
  { src: PHOTOS.nightCity, position: "50% 14%", tablet: "50% 20%", mobile: "55% 50%", dim: 0.9 },
  // La conviction: the Quran on its stand.
  {
    src: PHOTOS.quranStand,
    position: "50% 45%",
    tablet: "50% 50%",
    mobile: "51% 50%",
    dim: 0.82,
    sizes: "(max-width: 767px) 340vw, (max-width: 1023px) 220vw, 120vw",
  },
  // Le rassemblement: the Allah medallion and the chandeliers.
  {
    src: PHOTOS.hagiaSophia,
    position: "50% 70%",
    tablet: "72% 100%",
    mobile: "44% 100%",
    lift: "8%",
    sizes: "(min-width: 1024px) 90vw, (min-width: 768px) 150vw, 230vw",
    wide: { ratio: "2400 / 2569", height: "128%", top: "-36%", x: "58%", fadeLeft: "16%", fadeRight: "80%" },
  },
];

/** The opening photograph returns, framed on the dome, behind the invitation. */
export const INVITE_SCENES = [
  {
    src: PHOTOS.minaretMoon,
    position: "50% 96%",
    tablet: "50% 90%",
    mobile: "62% 100%",
    mobileZoom: "120%",
    dim: 0.7,
    sizes: "(max-width: 767px) 180vw, 100vw",
  },
];

/** Quran cover behind the Name of the day. */
export const NAME_SCENES = [
  { src: PHOTOS.quranCover, position: "50% 50%", tablet: "50% 52%", mobile: "52% 52%", dim: 0.85 },
];

/** Faint night sky behind every footer. */
export const FOOTER_PHOTO = PHOTOS.starryMosque;

/**
 * Media page hero: the back of a camera, and the clips that play on its screen.
 * `screen` holds the four corners of the lit area (top left, top right, bottom
 * right, bottom left) as fractions of the photograph's width and height.
 * Sources in public/images/SOURCES.txt and public/film/SOURCES.txt.
 */
export const MEDIA_HERO = {
  photo: "/images/camera.webp",
  width: 2400,
  height: 1800,
  screen: [
    [0.19651, 0.43441],
    [0.58391, 0.43638],
    [0.5837, 0.81383],
    [0.19225, 0.80934],
  ],
  clips: [
    { src: "/film/media-montreal.mp4", poster: "/film/media-montreal.webp" },
    { src: "/film/media-medina.mp4", poster: "/film/media-medina.webp" },
    { src: "/film/media-mountains.mp4", poster: "/film/media-mountains.webp" },
  ],
};

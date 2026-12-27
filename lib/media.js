/**
 * Footage and photographs, free for commercial use without attribution. They
 * were cropped and graded toward the brand green, and are served from this repo.
 */

/**
 * City film, six shots. Sources, authors and licences are listed in
 * public/film/SOURCES.txt. One shot is not known to be Montreal, so do
 * not caption the film as Montreal.
 */
export const FILM = {
  desktop: {
    poster: "/film/hero-poster-desktop.webp",
    av1: "/film/hero-desktop-av1.mp4",
    h264: "/film/hero-desktop.mp4",
  },
  mobile: {
    poster: "/film/hero-poster-mobile.webp",
    av1: "/film/hero-mobile-av1.mp4",
    h264: "/film/hero-mobile.mp4",
  },
};

/** From Pexels (https://www.pexels.com/license/). Each id opens at https://www.pexels.com/photo/<id>/. */
export const PHOTOS = {
  /** Old Montreal street. Matt Evanoff, 41207820. */
  street: "/images/street.webp",
  /** Stone staircase. Paolo Motti, 31688080. */
  stairs: "/images/stairs.webp",
  /** Hands on a plane. Daniel Reche, 7109999. */
  hands: "/images/hands.webp",
  /** Street clock, Old Montreal. William Finn, 41517220. */
  clock: "/images/clock.webp",
  /** Montreal from Mount Royal at night. Steve Chai, 5206569. */
  night: "/images/night.webp",
  /** Open door. Benedek Kaufmann, 18968224. */
  door: "/images/door.webp",
  /** Stone entrance, Old Montreal. William Finn, 41534954. */
  facade: "/images/facade.webp",
  /** The St. Lawrence at dusk. Frame from video 3881018. */
  river: "/images/river.webp",
  /** Jacques-Cartier bridge in winter. Frame from video 3881018. */
  bridge: "/images/bridge.webp",
  /** Mosque dome with calligraphy. Zeynep Sena Açar, 19239505. Not Montreal. */
  dome: "/images/dome.webp",
  /** Dark mosque interior, stained glass. Beyzaa, 20592568. Not Montreal. */
  glass: "/images/glass.webp",
  /** Golden mosque dome, Cairo. Mohamed Abdelnaby, 39654235. Not Montreal. */
  golden: "/images/golden.webp",
  /** Historic mosque interior with stained glass. Ayşegül Aytören, 33773207. Not Montreal. */
  windows: "/images/windows.webp",
  /** Geometric mosque hall, Isfahan. AmirHadi Manavi Moghadam, 40871495. Not Montreal. */
  hall: "/images/hall.webp",
  /** Mosque arches and hanging lanterns. Ayşegül, 33565988. Not Montreal. */
  lanterns: "/images/lanterns.webp",
  /** Sunlit mosque arch with calligraphy. Sevgi, 30509741. Not Montreal. */
  calligraphy: "/images/calligraphy.webp",
};

/** Photographs that travel behind the logo story. Places are not captioned as Montreal. */
export const STORY_SCENES = [
  { src: PHOTOS.night, position: "50% 62%" },
  { src: PHOTOS.dome, position: "50% 40%" },
  { src: PHOTOS.glass, position: "50% 45%" },
  { src: PHOTOS.golden, position: "50% 42%" },
  { src: PHOTOS.windows, position: "50% 40%" },
  { src: PHOTOS.hall, position: "50% 48%" },
];

/** Photographs behind the invitation. Calligraphy is framed on the lit panel. */
export const INVITE_SCENES = [
  { src: PHOTOS.lanterns, position: "50% 38%" },
  { src: PHOTOS.calligraphy, position: "62% 78%" },
  { src: PHOTOS.stairs, position: "50% 62%" },
];

/** Night photograph behind the Name of the day. */
export const NIGHT_SCENES = [{ src: PHOTOS.night, position: "50% 62%" }];

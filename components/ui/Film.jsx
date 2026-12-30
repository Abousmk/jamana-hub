"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { getImageProps } from "next/image";
import { useLang } from "@/lib/i18n";
import { FILM } from "@/lib/media";

const DESKTOP = "(min-width: 768px)";
/** Screens that show more pixels than a 1920x1080 film holds. */
const LARGE =
  "(min-width: 2000px), (min-width: 1300px) and (min-resolution: 1.5dppx), (min-width: 768px) and (min-resolution: 2dppx)";

const sources = (list, media) =>
  list.map(({ src, type }) => <source key={src} media={media} src={src} type={type} />);

function Poster({ film, first }) {
  const common = {
    alt: "",
    sizes: "100vw",
    quality: 90,
    loading: "eager",
    fetchPriority: first ? "high" : "low",
  };
  const {
    props: { srcSet: desktop },
  } = getImageProps({ ...common, src: film.desktop.poster, width: 1920, height: 1080 });
  const { props: mobile } = getImageProps({
    ...common,
    src: film.mobile.poster,
    width: 1080,
    height: 1920,
  });

  return (
    <picture>
      <source media={DESKTOP} srcSet={desktop} sizes="100vw" />
      {/* eslint-disable-next-line jsx-a11y/alt-text */}
      <img {...mobile} />
    </picture>
  );
}

/**
 * Silent film over its own first frame. Nothing is downloaded for visitors who
 * ask for reduced motion or data saving: they keep the still, and can press play.
 *
 * `active` lets a pinned section hold the film while another layer covers it,
 * and `control` hides the button while the film itself is out of sight.
 */
export default function Film({ film = FILM, first = true, active = true, control = true }) {
  const { t } = useLang();
  const videoRef = useRef(null);
  const stoppedByVisitor = useRef(false);
  const onScreen = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);

  const sync = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    if (!onScreen.current || !active) video.pause();
    else if (!stoppedByVisitor.current) video.play().catch(() => {});
  }, [active]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    // React does not write `muted` to the HTML, and browsers only autoplay muted video.
    video.muted = true;

    stoppedByVisitor.current =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      navigator.connection?.saveData === true;
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;
    const observer = new IntersectionObserver(([entry]) => {
      onScreen.current = entry.isIntersecting;
      sync();
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, [sync]);

  const toggle = () => {
    const video = videoRef.current;
    stoppedByVisitor.current = !video.paused;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

  return (
    <>
      <div className="film" aria-hidden="true">
        <Poster film={film} first={first} />
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          disablePictureInPicture
          preload="none"
          tabIndex={-1}
          data-started={started}
          onPlaying={() => {
            setStarted(true);
            setPlaying(true);
          }}
          onPause={() => setPlaying(false)}
        >
          {sources(film.large, LARGE)}
          {sources(film.desktop.sources, DESKTOP)}
          {sources(film.mobile.sources)}
        </video>
      </div>
      <button
        type="button"
        className="film-toggle"
        hidden={!control}
        onClick={toggle}
        aria-label={playing ? t.hero.pause : t.hero.play}
      >
        <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
          <path d={playing ? "M7 5h3v14H7zM14 5h3v14h-3z" : "M8 5l11 7-11 7z"} />
        </svg>
      </button>
    </>
  );
}

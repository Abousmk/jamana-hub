"use client";

import { useEffect, useRef, useState } from "react";
import { getImageProps } from "next/image";
import { useLang } from "@/lib/i18n";
import { FILM } from "@/lib/media";

const DESKTOP = "(min-width: 768px)";
const AV1 = 'video/mp4; codecs="av01.0.08M.10"';

function Poster() {
  const common = { alt: "", sizes: "100vw", quality: 75, loading: "eager", fetchPriority: "high" };
  const {
    props: { srcSet: desktop },
  } = getImageProps({ ...common, src: FILM.desktop.poster, width: 2560, height: 1440 });
  const { props: mobile } = getImageProps({
    ...common,
    src: FILM.mobile.poster,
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
 */
export default function Film() {
  const { t } = useLang();
  const videoRef = useRef(null);
  const stoppedByVisitor = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;
    // React does not write `muted` to the HTML, and browsers only autoplay muted video.
    video.muted = true;

    stoppedByVisitor.current =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      navigator.connection?.saveData === true;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) video.pause();
      else if (!stoppedByVisitor.current) video.play().catch(() => {});
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const toggle = () => {
    const video = videoRef.current;
    stoppedByVisitor.current = !video.paused;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

  return (
    <>
      <div className="film" aria-hidden="true">
        <Poster />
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
          <source media={DESKTOP} src={FILM.desktop.av1} type={AV1} />
          <source media={DESKTOP} src={FILM.desktop.h264} type="video/mp4" />
          <source src={FILM.mobile.av1} type={AV1} />
          <source src={FILM.mobile.h264} type="video/mp4" />
        </video>
      </div>
      <button
        type="button"
        className="film-toggle"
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

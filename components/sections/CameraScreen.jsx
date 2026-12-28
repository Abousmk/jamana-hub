"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useLang } from "@/lib/i18n";
import { MEDIA_HERO } from "@/lib/media";

const SCREEN_W = 800;
const SCREEN_H = 580;
const FADE_S = 0.9;

/** CSS matrix3d that maps a w×h box onto four corners. */
function quadMatrix(w, h, [[x0, y0], [x1, y1], [x2, y2], [x3, y3]]) {
  const dx1 = x1 - x2;
  const dx2 = x3 - x2;
  const dx3 = x0 - x1 + x2 - x3;
  const dy1 = y1 - y2;
  const dy2 = y3 - y2;
  const dy3 = y0 - y1 + y2 - y3;
  const det = dx1 * dy2 - dx2 * dy1;
  const g = (dx3 * dy2 - dx2 * dy3) / det;
  const k = (dx1 * dy3 - dx3 * dy1) / det;
  const a = x1 - x0 + g * x1;
  const b = x3 - x0 + k * x3;
  const d = y1 - y0 + g * y1;
  const e = y3 - y0 + k * y3;
  const m = [a / w, d / w, 0, g / w, b / h, e / h, 0, k / h, 0, 0, 1, 0, x0, y0, 0, 1];
  return `matrix3d(${m.join(",")})`;
}

/**
 * Photograph of a camera whose screen plays a few clips in turn. The clips are
 * mapped onto the screen's corners, so they stay put at any size. Reduced
 * motion and data saving keep the still frame that is part of the photograph.
 */
export default function CameraScreen({ alt }) {
  const { t } = useLang();
  const rootRef = useRef(null);
  const screenRef = useRef(null);
  const videosRef = useRef([]);
  const controlRef = useRef(null);
  const [active, setActive] = useState(-1);
  const [under, setUnder] = useState(-1);
  const [playing, setPlaying] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const root = rootRef.current;
    const screen = screenRef.current;
    if (!root || !screen) return undefined;
    const place = (w, h) => {
      if (!w || !h) return;
      const corners = MEDIA_HERO.screen.map(([x, y]) => [x * w, y * h]);
      screen.style.transform = quadMatrix(SCREEN_W, SCREEN_H, corners);
      screen.dataset.placed = "true";
    };
    place(root.clientWidth, root.clientHeight);
    const resize = new ResizeObserver(([entry]) => {
      if (entry) place(entry.contentRect.width, entry.contentRect.height);
    });
    resize.observe(root);
    return () => resize.disconnect();
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    // A copy: React clears the refs before this effect's cleanup runs.
    const videos = MEDIA_HERO.clips.map((_, i) => videosRef.current[i]);
    const count = videos.length;
    if (!root || !count || videos.some((v) => !v)) return undefined;
    videos.forEach((v) => {
      v.muted = true;
    });

    const quiet =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      navigator.connection?.saveData === true;
    let wanted = !quiet;
    let visible = false;
    let current = 0;
    let fading = false;
    let timer = 0;
    let disposed = false;
    // Bumped on every stop, so a play() that settles late is ignored.
    let epoch = 0;

    const running = () => !disposed && wanted && visible;
    const stale = (token) => token !== epoch || !running();

    const play = (v) => {
      try {
        return Promise.resolve(v.play());
      } catch (err) {
        return Promise.reject(err);
      }
    };

    const load = (i) => {
      const v = videos[i];
      if (!v.getAttribute("src")) {
        v.src = MEDIA_HERO.clips[i].src;
        v.load();
      }
      return v;
    };

    const start = (i) => {
      const token = epoch;
      const v = load(i);
      return play(v).then(() => {
        if (disposed) return;
        if (stale(token)) {
          if (!running()) v.pause();
          return;
        }
        setEnabled(true);
        setActive(i);
        setPlaying(true);
        load((i + 1) % count);
      });
    };

    const pauseAll = () => {
      epoch += 1;
      window.clearTimeout(timer);
      timer = 0;
      fading = false;
      videos.forEach((v) => v.pause());
      setActive((a) => (a < 0 ? a : current));
      setUnder(-1);
      setPlaying(false);
    };

    const sync = () => {
      if (disposed) return;
      if (running()) {
        const token = epoch;
        start(current).catch((err) => {
          if (stale(token)) return;
          // Blocked autoplay: the next press of the button should start it.
          if (err?.name === "NotAllowedError") wanted = false;
          setPlaying(false);
        });
      } else pauseAll();
    };

    const advance = () => {
      if (fading || !running()) return;
      fading = true;
      const token = epoch;
      const from = current;
      const next = (current + 1) % count;
      const v = load(next);
      v.currentTime = 0;
      play(v)
        .then(() => {
          if (disposed) return;
          if (stale(token)) {
            if (!running() || (next !== current && !fading)) v.pause();
            return;
          }
          current = next;
          setUnder(from);
          setActive(next);
          load((next + 1) % count);
          timer = window.setTimeout(() => {
            timer = 0;
            if (stale(token)) return;
            videos[from].pause();
            setUnder(-1);
            fading = false;
          }, FADE_S * 1000);
        })
        .catch(() => {
          if (stale(token)) return;
          fading = false;
          const prev = videos[from];
          prev.currentTime = 0;
          play(prev).catch(() => {
            if (!stale(token)) setPlaying(false);
          });
        });
    };

    const handlers = videos.map((v, i) => {
      const onTime = () => {
        if (i === current && !v.paused && v.duration && v.duration - v.currentTime <= FADE_S + 0.1) advance();
      };
      const onEnd = () => {
        if (i === current) advance();
      };
      v.addEventListener("timeupdate", onTime);
      v.addEventListener("ended", onEnd);
      return () => {
        v.removeEventListener("timeupdate", onTime);
        v.removeEventListener("ended", onEnd);
      };
    });

    controlRef.current = () => {
      wanted = !wanted;
      sync();
    };

    const observer = new IntersectionObserver((entries) => {
      const entry = entries[entries.length - 1];
      if (disposed || !entry) return;
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(root);

    return () => {
      disposed = true;
      epoch += 1;
      wanted = false;
      visible = false;
      fading = false;
      observer.disconnect();
      handlers.forEach((off) => off());
      window.clearTimeout(timer);
      videos.forEach((v) => v?.pause());
      controlRef.current = null;
    };
  }, []);

  return (
    <div ref={rootRef} className="camera">
      <Image
        src={MEDIA_HERO.photo}
        alt={alt}
        width={MEDIA_HERO.width}
        height={MEDIA_HERO.height}
        quality={90}
        sizes="(max-width: 1023px) 100vw, 60vw"
        preload
        className="camera-photo"
      />
      <div ref={screenRef} className="camera-screen" aria-hidden="true">
        {MEDIA_HERO.clips.map((clip, i) => (
          <video
            key={clip.src}
            ref={(el) => {
              videosRef.current[i] = el;
            }}
            poster={enabled ? clip.poster : undefined}
            muted
            playsInline
            disablePictureInPicture
            preload="auto"
            tabIndex={-1}
            data-active={active === i}
            data-under={under === i}
          />
        ))}
      </div>
      <button
        type="button"
        className="film-toggle camera-toggle"
        onClick={() => controlRef.current?.()}
        aria-label={playing ? t.hero.pause : t.hero.play}
      >
        <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
          <path d={playing ? "M7 5h3v14H7zM14 5h3v14h-3z" : "M8 5l11 7-11 7z"} />
        </svg>
      </button>
    </div>
  );
}

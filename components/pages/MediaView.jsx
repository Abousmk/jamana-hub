"use client";

import CameraScreen from "@/components/sections/CameraScreen";
import NameOfDay from "@/components/sections/NameOfDay";
import NamesCatalog from "@/components/sections/NamesCatalog";
import Reveal from "@/components/ui/Reveal";
import { useLang } from "@/lib/i18n";
import { INSTAGRAM_URL } from "@/lib/social";

export default function MediaView({ initial }) {
  const { t } = useLang();
  const m = t.mediaPage;

  return (
    <>
      <section className="media-hero">
        <div className="shell media-hero-grid">
          <div className="media-hero-copy">
            <p className="label rise-line" style={{ "--i": 0 }}>
              {m.eyebrow}
            </p>
            <h1 className="title-l media-hero-title rise-line" style={{ "--i": 1 }}>
              {m.heroTitle}
            </h1>
            <p className="lede media-hero-lead rise-line" style={{ "--i": 2 }}>
              {m.heroLead}
            </p>
            <div className="rise-line mt-8" style={{ "--i": 3 }}>
              <a href="#serie" className="btn">
                {m.heroCta}
              </a>
            </div>
          </div>
          <div className="media-hero-visual arrive">
            <CameraScreen alt={m.cameraAlt} />
          </div>
        </div>
      </section>

      <section className="shell media-mission" aria-labelledby="mission-title">
        <Reveal as="h2" id="mission-title" className="label">
          {m.missionLabel}
        </Reveal>
        <Reveal as="p" index={1} className="media-mission-text">
          {m.mission}
        </Reveal>
      </section>

      <section id="serie" className="media-series">
        <div className="shell names-split">
          <div>
            <p className="label mb-4">{m.seriesLabel}</p>
            <h2 className="title-l">{m.title}</h2>
            <p className="copy mt-6">{m.intro}</p>
            <p className="mt-6">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link inline-flex min-h-11 items-center"
              >
                {m.follow}
              </a>
            </p>
          </div>
          <NameOfDay initial={initial} />
        </div>
        <div className="shell media-catalog">
          <NamesCatalog initial={initial} />
        </div>
      </section>
    </>
  );
}

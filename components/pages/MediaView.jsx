"use client";

import NameOfDay from "@/components/sections/NameOfDay";
import NamesCatalog from "@/components/sections/NamesCatalog";
import Photo from "@/components/ui/Photo";
import { useLang } from "@/lib/i18n";
import { PHOTOS } from "@/lib/media";
import { INSTAGRAM_URL } from "@/lib/social";

export default function MediaView() {
  const { t } = useLang();
  const m = t.mediaPage;

  return (
    <>
      <section className="scene scene-first dusk">
        <Photo src={PHOTOS.river} position="60% 50%" eager />
        <div className="shell names-split relative">
          <div>
            <h1 className="title-l">{m.title}</h1>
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
          <NameOfDay />
        </div>
      </section>
      <div className="shell section">
        <NamesCatalog />
      </div>
    </>
  );
}

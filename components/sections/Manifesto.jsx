"use client";

import Photo from "@/components/ui/Photo";
import Reveal from "@/components/ui/Reveal";
import { useLang } from "@/lib/i18n";
import { PHOTOS } from "@/lib/media";

/** An empty street, light at the top of the stairs, hands building. */
const SCENES = [
  { src: PHOTOS.street, position: "50% 34%", side: "both" },
  { src: PHOTOS.stairs, position: "62% 50%" },
  { src: PHOTOS.hands, position: "42% 30%", side: "end" },
];

export default function Manifesto() {
  const { t } = useLang();
  const { title, items } = t.hub.manifestoList;

  return (
    <section aria-labelledby="manifesto-title">
      {items.map((item, i) => {
        const { src, position, side } = SCENES[i];
        return (
          <div key={item.title} className="scene" data-side={side}>
            <Photo src={src} position={position} />
            <div className={i === 0 ? "shell scene-open" : "shell"}>
              {i === 0 ? (
                <Reveal as="h2" id="manifesto-title" className="title-l">
                  {title}
                </Reveal>
              ) : null}
              <Reveal className="scene-text">
                <h3 className={i === 0 ? "title-m" : "title-l"}>{item.title}</h3>
                <p className="lede mt-4">{item.body}</p>
              </Reveal>
            </div>
          </div>
        );
      })}
    </section>
  );
}

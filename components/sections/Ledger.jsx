"use client";

import Photo from "@/components/ui/Photo";
import Reveal from "@/components/ui/Reveal";
import { useLang } from "@/lib/i18n";
import { PHOTOS } from "@/lib/media";

export default function Ledger() {
  const { t } = useLang();
  const { title, items, source, rezo } = t.stats;

  return (
    <section className="ledger">
      <div className="ledger-photo">
        <Photo src={PHOTOS.clock} position="50% 28%" sizes="(min-width: 1024px) 42vw, 100vw" />
      </div>
      <div className="ledger-text">
        <Reveal as="h2" className="title-l">
          {title}
        </Reveal>
        <dl className="mt-10 lg:mt-14">
          {items.map(({ number, label }, i) => (
            <Reveal key={number} index={i} className="ledger-row">
              <dt className="ledger-figure">{number}</dt>
              <dd className="text-xl leading-snug">{label}</dd>
            </Reveal>
          ))}
        </dl>
        <p className="mt-6 text-base">{source}</p>
        <p className="mt-2 text-base">{rezo}</p>
      </div>
    </section>
  );
}

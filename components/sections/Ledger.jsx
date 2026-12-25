"use client";

import Reveal from "@/components/ui/Reveal";
import { useLang } from "@/lib/i18n";

export default function Ledger() {
  const { t } = useLang();
  const { title, items, source, rezo } = t.stats;

  return (
    <section className="ledger">
      <div className="shell section grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)] lg:gap-20">
        <Reveal as="h2" className="title-l">
          {title}
        </Reveal>
        <div>
          <dl>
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
      </div>
    </section>
  );
}

"use client";

import NameOfDay from "@/components/sections/NameOfDay";
import NamesCatalog from "@/components/sections/NamesCatalog";
import { useLang } from "@/lib/i18n";
import { INSTAGRAM_URL } from "@/lib/social";

export default function MediaView() {
  const { t } = useLang();
  const m = t.mediaPage;

  return (
    <div className="shell page">
      <div className="grid gap-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,6fr)] lg:items-end lg:gap-20">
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
        <div className="lg:text-right [&_[dir=rtl]]:text-left lg:[&_[dir=rtl]]:text-right">
          <NameOfDay />
        </div>
      </div>

      <NamesCatalog />
    </div>
  );
}

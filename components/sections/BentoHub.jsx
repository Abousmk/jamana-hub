"use client";

import Image from "next/image";
import { useMemo } from "react";
import { motion } from "framer-motion";
import { Moon } from "lucide-react";
import { editorialFadeAt, editorialViewport, staticFade } from "@/lib/motion";
import { useLang } from "@/lib/i18n";
import { withLocale } from "@/lib/locale";
import { images } from "@/lib/images";
import { IMAGE_QUALITY, IMAGE_SIZES } from "@/lib/imageConfig";
import { useTally } from "@/components/TallyModal";
import { useMotionActive } from "@/lib/useMotionActive";
import SectionEyebrow from "@/components/ui/SectionEyebrow";
import GoldButton from "@/components/ui/GoldButton";
import MagicBento from "@/components/ui/MagicBento";
import ChromaSection from "@/components/ui/ChromaSection";
import Reveal from "@/components/ui/Reveal";
import TextVeil from "@/components/ui/TextVeil";
import ManifestoList from "@/components/sections/ManifestoList";
import RealityStats from "@/components/sections/RealityStats";
import EcosystemCards from "@/components/sections/EcosystemCards";

const HUB_HEADER_CLASS = "text-left";

const SECTION_TITLE_CLASS = "type-h2 type-stack-title title-display text-balance";
const SECTION_SUBTITLE_CLASS = "type-lede type-measure type-stack-copy text-pretty";

function HubSectionHeader({ eyebrow, title, subtitle, className = "" }) {
  return (
    <header className={`${HUB_HEADER_CLASS} ${className}`.trim()}>
      <SectionEyebrow>{eyebrow}</SectionEyebrow>
      {title ? <h2 className={SECTION_TITLE_CLASS}>{title}</h2> : null}
      {subtitle ? <h3 className={SECTION_SUBTITLE_CLASS}>{subtitle}</h3> : null}
    </header>
  );
}

function enrichCard(card, lang, open) {
  const imageData = card.cardKey ? images[card.cardKey] : null;

  const enriched = {
    ...card,
    ...(imageData && {
      image: imageData.src,
      imageAlt: imageData.alt[lang],
      imageClassName: imageData.imageClassName,
    }),
    ...(card.href && { href: withLocale(card.href, lang) }),
  };

  if (card.action === "tally") {
    return { ...enriched, onClick: () => open() };
  }

  return enriched;
}

function SelectionBlock() {
  const { t, lang } = useLang();
  const imageData = images.exclusiveFilter;
  const heading = t.hub.sectionHeadings.selection;
  const { disableMotion, motionKey } = useMotionActive();
  const fadeAt = (delay) => (disableMotion ? staticFade : editorialFadeAt(delay));

  return (
    <section className="section-breath-alt section-rule">
      <div className="section-breath-content py-28 md:py-36">
        <Reveal>
          <TextVeil tone="deep" size="title">
            <HubSectionHeader
              eyebrow={t.hub.sections.selection}
              title={heading.title}
              subtitle={heading.subtitle}
            />
          </TextVeil>
        </Reveal>

        <motion.div
          key={`selection-columns-${motionKey}`}
          variants={{ hidden: {}, show: {} }}
          initial="hidden"
          whileInView="show"
          viewport={editorialViewport}
          className="mt-12 grid min-w-0 max-w-full grid-cols-1 gap-12 md:mt-16 lg:mt-20 lg:grid-cols-[minmax(0,55fr)_minmax(0,40fr)] lg:gap-x-20 lg:gap-y-0 xl:gap-x-28"
        >
          <TextVeil
            as={motion.div}
            variants={fadeAt(0)}
            tone="deep"
            size="title"
            className="min-w-0 max-w-full"
          >
            <p className="type-declaration title-display min-w-0 max-w-full">
              <span>{t.selection.declarationLine1}</span>
              <span>{t.selection.declarationLine2}</span>
            </p>
          </TextVeil>

          <TextVeil
            tone="deep"
            size="block"
            className="min-w-0 w-full max-w-full"
          >
            <motion.p variants={fadeAt(0.08)} className="type-body">
              {t.selection.explanation}
            </motion.p>

            <ul className="mt-8 list-none p-0 md:mt-10">
              {t.selection.points.map((label, i) => (
                <motion.li
                  key={label}
                  variants={fadeAt(0.12 + i * 0.04)}
                  className="flex min-w-0 max-w-full items-center gap-3 border-b border-gold/[0.12] py-6"
                >
                  <Moon
                    className="size-4 shrink-0 text-gold"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <span className="min-w-0 break-words font-body text-[11px] font-medium uppercase leading-snug tracking-[0.25em] text-cream/85">
                    {label}
                  </span>
                </motion.li>
              ))}
            </ul>
          </TextVeil>
        </motion.div>

        <Reveal className="mt-12 md:mt-16">
          <div className="relative overflow-hidden rounded-xl border border-gold/25 bg-green-abyss/80 p-6 md:p-10 lg:p-12">
            <div className="pointer-events-none absolute inset-0" aria-hidden="true">
              <Image
                src={imageData.src}
                alt={imageData.alt[lang]}
                fill
                quality={IMAGE_QUALITY.section}
                sizes={IMAGE_SIZES.selection}
                className="object-cover object-[68%_36%] brightness-[1.22] contrast-[1.14] saturate-[1.08]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-green-abyss/88 via-green-abyss/38 to-green-abyss/28" />
              <div className="absolute inset-0 hidden bg-gradient-to-r from-green-abyss/50 via-transparent to-transparent md:block" />
            </div>
            <div className="relative flex flex-col gap-5 md:gap-6 lg:max-w-3xl">
              <p className="font-display text-[clamp(1.25rem,2.2vw,1.5rem)] leading-snug text-gold/90">
                {t.selection.lead}
              </p>
              <p className="type-body">
                {t.selection.body}
              </p>
              <p className="type-body italic">
                {t.selection.closing}
              </p>
              <div className="pt-2">
                <GoldButton tally className="px-6 sm:px-10">
                  {t.selection.cta} →
                </GoldButton>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function TwinImageCard({ card }) {
  return (
    <ChromaSection enabled={false} className="w-full">
      <MagicBento cards={[card]} textAutoHide={false} gridClassName="card-grid--twins" />
    </ChromaSection>
  );
}

export default function BentoHub() {
  const { t, lang } = useLang();
  const { open } = useTally();

  const { aboutCard, batirCard } = useMemo(() => {
    const enriched = t.bento.cards.map((card) => enrichCard(card, lang, open));
    return {
      aboutCard: enriched.find((c) => c.slot === "about"),
      batirCard: enriched.find((c) => c.slot === "batir"),
    };
  }, [t.bento.cards, lang, open]);

  return (
    <div id="hub" className="relative scroll-mt-20 w-full max-w-full overflow-x-clip">
      <section className="section-weave">
        <div className="section-breath-content py-16 md:py-24">
          <Reveal>
            <TextVeil tone="abyss" size="title">
              <h2 className="type-h2 title-display text-balance">
                {t.bento.eyebrow}
              </h2>
            </TextVeil>
          </Reveal>

          {aboutCard ? (
            <Reveal className="mt-6 md:mt-8">
              <TwinImageCard card={aboutCard} />
            </Reveal>
          ) : null}
        </div>
      </section>

      <ManifestoList />

      {batirCard ? (
        <section className="section-weave">
          <div className="section-breath-content py-12 md:py-16">
            <Reveal>
              <TwinImageCard card={batirCard} />
            </Reveal>
          </div>
        </section>
      ) : null}

      <RealityStats />

      <EcosystemCards />

      <SelectionBlock />
    </div>
  );
}

import {
  SITE_URL,
  absoluteUrl,
  languageAlternates,
} from "@/lib/locale";

export { SITE_URL };

export const OG_IMAGE = {
  url: "/og-image.jpg",
  width: 1200,
  height: 630,
  alt: "Jamana Hub — Foi · Ambition · Excellence",
};

export const SEO = {
  fr: {
    title: "Jamana Hub — Bâtir sans compromettre sa foi",
    description:
      "Communauté de jeunes musulmans qui construisent un projet, une carrière ou une entreprise, sans mettre leur foi de côté. Série 99 Noms, chaque jour à 19 h sur Instagram.",
    mediaTitle: "99 Noms",
    mediaDescription:
      "Un Nom d'Allah par jour : épisode court, chaque soir à 19 h (Montréal) sur Instagram @jamanahub. Guide gratuit des 33 premiers Noms.",
    guideTitle: "Les 33 premiers Noms",
    guideDescription:
      "Guide gratuit des 33 premiers Noms d'Allah. Commente NAMES sous la publication épinglée d'Instagram @jamanahub pour le recevoir en message privé.",
    postulerTitle: "Rejoindre",
    postulerDescription:
      "Rejoindre Jamana Hub, la communauté de jeunes musulmans qui bâtissent sans compromettre leur foi.",
    privacyTitle: "Politique de confidentialité",
    privacyDescription:
      "Politique de confidentialité de Jamana Hub : collecte et traitement des renseignements personnels conformément à la Loi 25 (Québec).",
    legalTitle: "Mentions légales",
    legalDescription:
      "Mentions légales de Jamana Hub : éditeur du site, hébergement et conditions d'utilisation.",
  },
  en: {
    title: "Jamana Hub — Build without compromising your faith",
    description:
      "A community of young Muslims building a project, a career, or a business, without setting their faith aside. 99 Names series, every day at 7 p.m. on Instagram.",
    mediaTitle: "99 Names",
    mediaDescription:
      "One Name of Allah a day: a short episode, every evening at 7 p.m. (Montreal) on Instagram @jamanahub. Free guide to the first 33 Names.",
    guideTitle: "The first 33 Names",
    guideDescription:
      "Free guide to the first 33 Names of Allah. Comment NAMES under the pinned Instagram post @jamanahub to receive it by direct message.",
    postulerTitle: "Join",
    postulerDescription:
      "Join Jamana Hub, the community of young Muslims who build without compromising their faith.",
    privacyTitle: "Privacy policy",
    privacyDescription:
      "Jamana Hub privacy policy: collection and processing of personal information under Quebec’s Law 25 (Loi 25).",
    legalTitle: "Legal notice",
    legalDescription:
      "Jamana Hub legal notice: site publisher, hosting, and terms of use.",
  },
};

/**
 * @param {{ locale: "fr"|"en", path: string, title?: string, description?: string, absoluteTitle?: boolean }} opts
 */
export function buildPageMetadata({
  locale,
  path,
  title,
  description,
  absoluteTitle = false,
}) {
  const copy = SEO[locale] || SEO.fr;
  const pageTitle = title ?? copy.title;
  const pageDescription = description ?? copy.description;
  const url = absoluteUrl(path, locale);
  const ogLocale = locale === "en" ? "en_CA" : "fr_CA";
  const ogTitle = absoluteTitle || pageTitle.includes("Jamana Hub")
    ? pageTitle
    : `${pageTitle} — Jamana Hub`;

  return {
    title: absoluteTitle ? { absolute: pageTitle } : pageTitle,
    description: pageDescription,
    alternates: {
      canonical: url,
      languages: languageAlternates(path),
    },
    openGraph: {
      title: ogTitle,
      description: pageDescription,
      url,
      siteName: "Jamana Hub",
      locale: ogLocale,
      type: "website",
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: pageDescription,
      images: [OG_IMAGE.url],
    },
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Jamana Hub",
    url: SITE_URL,
    logo: `${SITE_URL}/Jamana_embleme_seul_transparent.png`,
    description: SEO.fr.description,
    areaServed: {
      "@type": "AdministrativeArea",
      name: "Quebec",
    },
    sameAs: [
      "https://www.instagram.com/jamanahub/",
      "https://www.threads.net/@jamanahub",
    ],
  };
}

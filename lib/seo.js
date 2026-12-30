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
  alt: "Jamana Hub\u00a0: Bâtir sans compromettre sa foi",
};

export const SEO = {
  fr: {
    title:
      "Jamana Hub — Réseau de jeunes musulmans au Québec",
    description:
      "Un réseau de jeunes musulmans à Montréal, ouvert à tout le Québec, pour bâtir ses études, sa carrière et ses projets sans compromettre sa foi.",
    mediaTitle: "Jamana Media",
    mediaDescription:
      "Jamana Media\u00a0: la série des 99 Noms d'Allah. Un court épisode chaque jour à 19\u00a0h (heure de Montréal), sur Instagram.",
    postulerTitle: "Rejoindre",
    postulerDescription:
      "Rejoins Jamana Hub, un réseau ouvert aux jeunes musulmans du Québec qui bâtissent leurs études, leur carrière, un projet ou une entreprise.",
    privacyTitle: "Politique de confidentialité",
    privacyDescription:
      "Politique de confidentialité de Jamana Hub\u00a0: collecte et traitement des renseignements personnels conformément à la Loi 25 (Québec).",
    legalTitle: "Mentions légales",
    legalDescription:
      "Mentions légales de Jamana Hub\u00a0: éditeur du site, hébergement et conditions d'utilisation.",
  },
  en: {
    title:
      "Jamana Hub — Network of young Muslims in Quebec",
    description:
      "A network of young Muslims in Montreal, open to all of Quebec, for building your education, career, and projects without compromising your faith.",
    mediaTitle: "Jamana Media",
    mediaDescription:
      "Jamana Media: the 99 Names of Allah series. A short episode every day at 7:00\u00a0p.m. (Montreal time), on Instagram.",
    postulerTitle: "Join",
    postulerDescription:
      "Join Jamana Hub, an open network for young Muslims in Quebec building their education, a career, a project, or a business.",
    privacyTitle: "Privacy policy",
    privacyDescription:
      "Jamana Hub privacy policy: collection and processing of personal information under Quebec's Law 25 (Loi 25).",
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
      "https://www.tiktok.com/@jamana.hub",
      "https://www.youtube.com/@Jamanahub",
    ],
  };
}

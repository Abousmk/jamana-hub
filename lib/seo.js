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
    title:
      "Jamana Hub — Réseau de jeunes professionnels et entrepreneurs musulmans au Québec",
    description:
      "Réseau de jeunes professionnels et entrepreneurs musulmans au Québec et à Montréal. Networking, entrepreneuriat et valeurs partagées pour bâtir sans se renier.",
    mediaTitle: "99 Noms",
    mediaDescription:
      "Jamana Media : 99 Noms - un Nom d'Allah par jour, chaque jour à 19 h (Montréal), sur Instagram.",
    guideTitle: "Les 33 premiers Noms",
    guideDescription:
      "Les 33 premiers Noms — gratuits. Commente NAMES sous la publication épinglée Instagram de Jamana Hub.",
    postulerTitle: "Rejoindre",
    postulerDescription:
      "Rejoins Jamana Hub, la communauté de professionnels et entrepreneurs musulmans au Québec. Une invitation pour celles et ceux qui bâtissent avec leurs valeurs.",
    privacyTitle: "Politique de confidentialité",
    privacyDescription:
      "Politique de confidentialité de Jamana Hub : collecte et traitement des renseignements personnels conformément à la Loi 25 (Québec).",
    legalTitle: "Mentions légales",
    legalDescription:
      "Mentions légales de Jamana Hub : éditeur du site, hébergement et conditions d'utilisation.",
  },
  en: {
    title:
      "Jamana Hub — Network of young Muslim professionals and entrepreneurs in Quebec",
    description:
      "Network of young Muslim professionals and entrepreneurs in Quebec and Montreal. Networking, entrepreneurship, and shared values to build without compromise.",
    mediaTitle: "99 Names",
    mediaDescription:
      "Jamana Media: 99 Names - one Name of Allah a day, every day at 7:00 p.m. (Montreal), on Instagram.",
    guideTitle: "The first 33 Names",
    guideDescription:
      "The first 33 Names — free. Comment NAMES under Jamana Hub's pinned Instagram post.",
    postulerTitle: "Join",
    postulerDescription:
      "Join Jamana Hub, the community of Muslim professionals and entrepreneurs in Quebec. An invitation for those who build with their values.",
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
      "https://www.tiktok.com/@jamana.hub",
      "https://www.youtube.com/@Jamanahub",
    ],
  };
}

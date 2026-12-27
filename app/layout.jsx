import { headers } from "next/headers";
import { Aref_Ruqaa, Jost, Libre_Bodoni } from "next/font/google";
import Providers from "@/components/Providers";
import { buildPageMetadata, OG_IMAGE, organizationJsonLd, SEO } from "@/lib/seo";
import "./globals.css";

const titleFont = Libre_Bodoni({
  variable: "--font-title",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const bodyFont = Jost({
  variable: "--font-body",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500"],
  display: "swap",
});

const arabicFont = Aref_Ruqaa({
  variable: "--font-arabic",
  subsets: ["arabic"],
  weight: "400",
  display: "swap",
  preload: false,
});

const homeMeta = buildPageMetadata({
  locale: "fr",
  path: "/",
  title: SEO.fr.title,
  description: SEO.fr.description,
  absoluteTitle: true,
});

export const metadata = {
  metadataBase: new URL("https://jamana-hub.vercel.app"),
  title: {
    default: SEO.fr.title,
    template: "%s — Jamana Hub",
  },
  description: SEO.fr.description,
  icons: {
    icon: "/Jamana_embleme_seul_transparent.png",
    apple: "/apple-touch-icon.png",
  },
  alternates: homeMeta.alternates,
  openGraph: {
    ...homeMeta.openGraph,
    images: [OG_IMAGE],
  },
  twitter: homeMeta.twitter,
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0A1C15",
};

export default async function RootLayout({ children }) {
  const headerList = await headers();
  const locale =
    headerList.get("x-jamana-locale") === "en" ? "en" : "fr";
  const jsonLd = organizationJsonLd();

  return (
    <html
      lang={locale}
      suppressHydrationWarning
      className={`${titleFont.variable} ${bodyFont.variable} ${arabicFont.variable}`}
    >
      <body suppressHydrationWarning>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(sessionStorage.getItem('jamana-intro-seen')==='1'||matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.dataset.introSkip='1'}catch(e){}",
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

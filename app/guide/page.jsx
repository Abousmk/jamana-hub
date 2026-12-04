import GuideView from "@/components/pages/GuideView";
import { buildPageMetadata, SEO } from "@/lib/seo";

export const metadata = buildPageMetadata({
  locale: "fr",
  path: "/guide",
  title: SEO.fr.guideTitle,
  description: SEO.fr.guideDescription,
});

export default function GuidePage() {
  return <GuideView />;
}

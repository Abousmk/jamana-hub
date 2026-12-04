import GuideView from "@/components/pages/GuideView";
import { buildPageMetadata, SEO } from "@/lib/seo";

export const metadata = buildPageMetadata({
  locale: "en",
  path: "/guide",
  title: SEO.en.guideTitle,
  description: SEO.en.guideDescription,
});

export default function EnGuidePage() {
  return <GuideView />;
}

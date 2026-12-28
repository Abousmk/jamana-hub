import MediaView from "@/components/pages/MediaView";
import { getLiveNameKey } from "@/lib/namesCalendar";
import { buildPageMetadata, SEO } from "@/lib/seo";

export const metadata = buildPageMetadata({
  locale: "fr",
  path: "/media",
  title: SEO.fr.mediaTitle,
  description: SEO.fr.mediaDescription,
});

export default function MediaPage() {
  return <MediaView initial={getLiveNameKey(new Date())} />;
}

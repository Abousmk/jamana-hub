import { headers } from "next/headers";
import NotFoundView from "@/components/pages/NotFoundView";

export async function generateMetadata() {
  const locale = (await headers()).get("x-jamana-locale");
  return { title: locale === "en" ? "Page not found" : "Page introuvable" };
}

export default function NotFound() {
  return <NotFoundView />;
}

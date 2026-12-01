import HomeClient from "@/components/HomeClient";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata("home");

export default function HomePage() {
  return <HomeClient />;
}

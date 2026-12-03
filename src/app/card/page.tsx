import DigitalCardClient from "@/components/DigitalCardClient";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata("card");

export default function CardPage() {
  return <DigitalCardClient />;
}

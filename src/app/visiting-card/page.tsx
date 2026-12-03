import VisitingCardClient from "@/components/VisitingCardClient";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata("visitingCard");

export default function VisitingCardPage() {
  return <VisitingCardClient />;
}

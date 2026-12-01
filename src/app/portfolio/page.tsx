import PortfolioClient from "@/components/PortfolioClient";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata("portfolio");

export default function PortfolioPage() {
  return <PortfolioClient />;
}

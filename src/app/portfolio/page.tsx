import PortfolioClient from "@/components/PortfolioClient";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata("portfolio");

const PORTFOLIO_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Open IT Solutions Engineering Portfolio",
  url: "https://openitsolutions.in/portfolio",
  description:
    "Verified enterprise case studies across POS systems, Magento 2, WooCommerce, and mobile apps.",
  publisher: {
    "@type": "Organization",
    name: "Open IT Solutions",
    url: "https://openitsolutions.in",
  },
};

export default function PortfolioPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(PORTFOLIO_JSON_LD) }}
      />
      <PortfolioClient />
    </>
  );
}

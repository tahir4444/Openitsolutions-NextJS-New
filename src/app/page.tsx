import HomeClient from "@/components/HomeClient";
import { buildPageMetadata, FAQ_ITEMS, getFaqJsonLd } from "@/lib/seo";

export const metadata = buildPageMetadata("home");

export default function HomePage() {
  const faqJsonLd = getFaqJsonLd(FAQ_ITEMS);
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <HomeClient />
    </>
  );
}

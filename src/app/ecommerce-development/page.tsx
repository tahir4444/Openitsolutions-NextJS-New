import ServiceLandingLayout from "@/components/ServiceLandingLayout";
import { buildServicePageMetadata, SERVICE_PAGES } from "@/lib/service-pages";

export const metadata = buildServicePageMetadata("ecommerce-development");

export default function EcommerceDevelopmentPage() {
  return <ServiceLandingLayout config={SERVICE_PAGES["ecommerce-development"]} />;
}

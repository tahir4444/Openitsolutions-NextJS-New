import ServiceLandingLayout from "@/components/ServiceLandingLayout";
import { buildServicePageMetadata, SERVICE_PAGES } from "@/lib/service-pages";

export const metadata = buildServicePageMetadata("mobile-app-development");

export default function MobileAppDevelopmentPage() {
  return <ServiceLandingLayout config={SERVICE_PAGES["mobile-app-development"]} />;
}

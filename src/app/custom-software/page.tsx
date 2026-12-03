import ServiceLandingLayout from "@/components/ServiceLandingLayout";
import { buildServicePageMetadata, SERVICE_PAGES } from "@/lib/service-pages";

export const metadata = buildServicePageMetadata("custom-software");

export default function CustomSoftwarePage() {
  return <ServiceLandingLayout config={SERVICE_PAGES["custom-software"]} />;
}

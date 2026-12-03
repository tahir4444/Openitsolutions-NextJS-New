import ServiceLandingLayout from "@/components/ServiceLandingLayout";
import { buildServicePageMetadata, SERVICE_PAGES } from "@/lib/service-pages";

export const metadata = buildServicePageMetadata("pos-software");

export default function PosSoftwarePage() {
  return <ServiceLandingLayout config={SERVICE_PAGES["pos-software"]} />;
}

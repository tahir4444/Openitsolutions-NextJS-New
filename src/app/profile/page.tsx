import ProfileClient from "@/components/ProfileClient";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata("profile");

export default function ProfilePage() {
  return <ProfileClient />;
}

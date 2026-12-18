import { permanentRedirect } from "next/navigation";

export default function LegacyServicesRedirectPage() {
  permanentRedirect("/solutions");
}

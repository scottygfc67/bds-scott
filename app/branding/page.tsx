import {
  ServiceGuide,
  guideMetadata,
} from "@/components/services/ServiceGuide";
export const metadata = guideMetadata("branding");
export default function Page() {
  return <ServiceGuide id="branding" />;
}

import {
  ServiceGuide,
  guideMetadata,
} from "@/components/services/ServiceGuide";
export const metadata = guideMetadata("web");
export default function Page() {
  return <ServiceGuide id="web" />;
}

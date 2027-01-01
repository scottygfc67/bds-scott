import {
  ServiceGuide,
  guideMetadata,
} from "@/components/services/ServiceGuide";
export const metadata = guideMetadata("cms");
export default function Page() {
  return <ServiceGuide id="cms" />;
}

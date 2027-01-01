import {
  ServiceGuide,
  guideMetadata,
} from "@/components/services/ServiceGuide";
export const metadata = guideMetadata("hub");
export default function Page() {
  return <ServiceGuide id="hub" />;
}

import {
  ServiceGuide,
  guideMetadata,
} from "@/components/services/ServiceGuide";
export const metadata = guideMetadata("software");
export default function Page() {
  return <ServiceGuide id="software" />;
}

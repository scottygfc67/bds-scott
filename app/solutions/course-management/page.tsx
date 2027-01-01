import {
  ServiceGuide,
  guideMetadata,
} from "@/components/services/ServiceGuide";
export const metadata = guideMetadata("training");
export default function Page() {
  return <ServiceGuide id="training" />;
}

import {
  ServiceGuide,
  guideMetadata,
} from "@/components/services/ServiceGuide";
export const metadata = guideMetadata("tiktok");
export default function Page() {
  return <ServiceGuide id="tiktok" />;
}

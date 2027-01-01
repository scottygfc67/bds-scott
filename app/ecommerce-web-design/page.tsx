import {
  ServiceGuide,
  guideMetadata,
} from "@/components/services/ServiceGuide";
export const metadata = guideMetadata("shop");
export default function Page() {
  return <ServiceGuide id="shop" />;
}

import { Industry, sectorMeta } from "@/components/industries/Industry";
export const metadata = sectorMeta("restaurants");
export default function Page() {
  return <Industry id="restaurants" />;
}

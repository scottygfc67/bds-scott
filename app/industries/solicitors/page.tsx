import { Industry, sectorMeta } from "@/components/industries/Industry";
export const metadata = sectorMeta("solicitors");
export default function Page() {
  return <Industry id="solicitors" />;
}

import { Industry, sectorMeta } from "@/components/industries/Industry";
export const metadata = sectorMeta("tradesmen");
export default function Page() {
  return <Industry id="tradesmen" />;
}

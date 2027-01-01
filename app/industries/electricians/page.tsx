import { Industry, sectorMeta } from "@/components/industries/Industry";
export const metadata = sectorMeta("electricians");
export default function Page() {
  return <Industry id="electricians" />;
}

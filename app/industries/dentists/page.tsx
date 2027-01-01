import { Industry, sectorMeta } from "@/components/industries/Industry";
export const metadata = sectorMeta("dentists");
export default function Page() {
  return <Industry id="dentists" />;
}

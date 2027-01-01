import { Industry, sectorMeta } from "@/components/industries/Industry";
export const metadata = sectorMeta("musicians");
export default function Page() {
  return <Industry id="musicians" />;
}

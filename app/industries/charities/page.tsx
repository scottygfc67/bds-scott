import { Industry, sectorMeta } from "@/components/industries/Industry";
export const metadata = sectorMeta("charities");
export default function Page() {
  return <Industry id="charities" />;
}

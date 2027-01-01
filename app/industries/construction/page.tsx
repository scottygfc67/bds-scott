import { Industry, sectorMeta } from "@/components/industries/Industry";
export const metadata = sectorMeta("construction");
export default function Page() {
  return <Industry id="construction" />;
}

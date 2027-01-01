import { Industry, sectorMeta } from "@/components/industries/Industry";
export const metadata = sectorMeta("plumbers");
export default function Page() {
  return <Industry id="plumbers" />;
}

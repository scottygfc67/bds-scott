import { Industry, sectorMeta } from "@/components/industries/Industry";
export const metadata = sectorMeta("estate-agents");
export default function Page() {
  return <Industry id="estate-agents" />;
}

import { Industry, sectorMeta } from "@/components/industries/Industry";
export const metadata = sectorMeta("roofers");
export default function Page() {
  return <Industry id="roofers" />;
}

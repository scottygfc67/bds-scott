import { Industry, sectorMeta } from "@/components/industries/Industry";
export const metadata = sectorMeta("startups");
export default function Page() {
  return <Industry id="startups" />;
}

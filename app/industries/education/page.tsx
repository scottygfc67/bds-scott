import { Industry, sectorMeta } from "@/components/industries/Industry";
export const metadata = sectorMeta("education");
export default function Page() {
  return <Industry id="education" />;
}

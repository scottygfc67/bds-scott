import { Industry, sectorMeta } from "@/components/industries/Industry";
export const metadata = sectorMeta("accountants");
export default function Page() {
  return <Industry id="accountants" />;
}

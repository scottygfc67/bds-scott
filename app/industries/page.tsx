import { Industries } from "@/components/industries/Industry";
import { createPageMetadata } from "@/lib/seo";
export const metadata = createPageMetadata({
  title: "Web Design by Industry | Belfast & UK",
  description:
    "Explore 16 industries, from building contractors and clinics to musicians and restaurants. See how Briggs designs websites for each business.",
  path: "/industries",
});
export default function Page() {
  return <Industries />;
}

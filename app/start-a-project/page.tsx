import type { Metadata } from "next";
import { StartProjectPage } from "@/components/project-enquiry/StartProjectPage";
import { SiteFooter } from "@/components/landing/SiteFooter";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Start a Project",
  description: "Book a discovery call or send a project enquiry to Briggs Digital Solutions. Discuss your website, custom software or business management system.",
  path: "/start-a-project",
});

export default function Page() {
  return <><StartProjectPage /><SiteFooter /></>;
}

import type { Metadata } from "next";
import { ServiceLanding } from "@/components/seo/ServiceLanding";
import { seoPage } from "@/lib/seo-pages";
import { createPageMetadata } from "@/lib/seo";
const page = seoPage("/bespoke-software-development");
export const metadata: Metadata = createPageMetadata({title:page.title,description:page.description,path:page.path});
export default function Page(){return <ServiceLanding page={page}/>;}

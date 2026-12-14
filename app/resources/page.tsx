import type { Metadata } from "next";
import { DirectoryHub } from "@/components/seo/DirectoryHub";
import { createPageMetadata } from "@/lib/seo";
export const metadata:Metadata=createPageMetadata({title:"Website Resources, Guides & Funding",description:"Explore Briggs website cost guides, pricing calculator and Northern Ireland business funding information.",path:"/resources"});
export default function Page(){return <DirectoryHub type="resources"/>;}

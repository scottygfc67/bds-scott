import type { Metadata } from "next";
import { DirectoryHub } from "@/components/seo/DirectoryHub";
import { createPageMetadata } from "@/lib/seo";
export const metadata:Metadata=createPageMetadata({title:"Industries | Websites for Your Business",description:"Explore Briggs website design and digital systems for trades, construction, healthcare, professional services and other industries.",path:"/industries"});
export default function Page(){return <DirectoryHub type="industries"/>;}

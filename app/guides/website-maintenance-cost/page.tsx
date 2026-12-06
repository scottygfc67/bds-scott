import type { Metadata } from "next";
import { guides } from "@/lib/seo-guides";
import { CostResource } from "@/components/seo/CostResource";
import { createPageMetadata } from "@/lib/seo";
const guide=guides[0];
export const metadata:Metadata=createPageMetadata({title:guide.title,description:guide.description,path:guide.path});
export default function Page(){return <CostResource guide={guide}/>;}

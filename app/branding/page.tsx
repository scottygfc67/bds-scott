import { ServicePage } from "@/components/landing/ServicePage";
import { createPageMetadata } from "@/lib/seo";
const intro="We design logos and visual identities that customers can recognise across your website, packaging and social channels.";
export const metadata=createPageMetadata({title:"Branding & Logo Design Belfast",path:"/branding",description:intro});
export default function Page(){
  return <ServicePage index={1} intro={intro} items={[
    ["Logo design","A primary wordmark, a compact mark for smaller spaces and light and dark versions for different backgrounds."],
    ["Colours and typography","A palette and type system tested on the things your customers see, from a mobile product page to a printed label."],
    ["Brand guidelines","A practical guide to spacing, sizing and colour use, along with the logo files your team and suppliers need."]
  ]}/>
}

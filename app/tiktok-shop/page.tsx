import { ServicePage } from "@/components/landing/ServicePage";
import { createPageMetadata } from "@/lib/seo";
const intro="We help businesses set up TikTok Shop, prepare product listings and connect an existing ecommerce store.";
export const metadata=createPageMetadata({title:"TikTok Shop Setup & Integration",path:"/tiktok-shop",description:intro});
export default function Page(){
  return <ServicePage index={3} intro={intro} items={[
    ["Shop setup","We walk through seller onboarding with you and configure delivery and returns around how you fulfil orders. TikTok handles approval."],
    ["Product listings","We organise images, descriptions, categories and variants so customers can pick the right product from a video."],
    ["Store integration","We check compatibility with your existing store and test product, stock and order syncing before launch."]
  ]}/>
}

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { LightSiteHeader } from "@/components/landing/LightSiteHeader";
import { SiteFooter } from "@/components/landing/SiteFooter";
import { DiscoveryCallLink } from "@/components/booking/DiscoveryBooking";
import { seoPages } from "@/lib/seo-pages";
import { guides } from "@/lib/seo-guides";
import styles from "./SeoLanding.module.css";
import { ResourceCards } from "./ResourceCards";

const industryGroups = [
  {heading:"Trades and property", paths:["/industries/construction","/industries/tradesmen","/industries/plumbers","/industries/electricians","/industries/roofers","/industries/estate-agents"]},
  {heading:"Health, beauty and education",paths:["/industries/aesthetics","/industries/beauty-salons","/industries/dentists","/industries/education"]},
  {heading:"Professional, hospitality and community",paths:["/industries/solicitors","/industries/accountants","/industries/restaurants","/industries/charities","/industries/musicians","/industries/startups"]},
];
const resourceGroups=[
 {heading:"Plan your website",pages:[{path:"/pricing",heading:"Website design packages",description:"Compare our standard website development packages."},{path:"/website-cost-calculator",heading:"Website cost calculator",description:"Estimate your package based on your requirements."},{path:"/guides/website-design-cost",heading:"Website design costs",description:"Understand the factors that influence your project budget."},...guides]},
 {heading:"Funding and support",pages:[{path:"/business-grants",heading:"Northern Ireland business grants",description:"Explore selected funding schemes, published eligibility criteria and illustrative contributions."}]}
];
export function DirectoryHub({type}:{type:"industries"|"resources"}){
 const industries=seoPages.filter(p=>p.path.startsWith("/industries/"));
 const assigned=new Set(industryGroups.flatMap(g=>g.paths));
 const unassigned=industries.filter(p=>!assigned.has(p.path));
 const groups=type==="industries"?[...industryGroups.map(g=>({heading:g.heading,pages:industries.filter(p=>g.paths.includes(p.path))})),...(unassigned.length?[{heading:"Other industries",pages:unassigned}]:[])]:resourceGroups;
 return <><LightSiteHeader compact/><main className={styles.main}>
  <section className={styles.hero+(type==="industries"?" "+styles.editorialHero:"")}><div className={styles.wrap}><p className={styles.label}>{type==="industries"?"Industries":"Resources"}</p><h1 className={styles.heading}>{type==="industries"?"Websites built for your industry":"Plan your digital project"}<span>.</span></h1><p className={styles.intro}>{type==="industries"?"Explore websites and digital systems designed around the way different businesses work.":"Practical guides, pricing tools and funding information to help you make informed decisions about your next website."}</p></div></section>
  {type==="resources"?<ResourceCards/>:groups.map((group,i)=><section key={group.heading} className={styles.section+(i%2===0?" "+styles.dark:"")}><div className={styles.wrap}><h2 className={styles.sectionTitle}>{group.heading}<span>.</span></h2><div className={styles.directoryGrid}>{group.pages.map(page=><article key={page.path} className={styles.row}><h3><Link href={page.path}>{page.heading} <ArrowUpRight size={16} aria-hidden="true"/></Link></h3><p>{page.description}</p></article>)}</div></div></section>)}
  <section className={styles.section+(groups.length%2===0?" "+styles.dark:"")}><div className={styles.wrap}><h2 className={styles.sectionTitle}>Let’s talk about your project<span>.</span></h2><div className={styles.actions}><DiscoveryCallLink className={styles.button}>Book a discovery call <ArrowUpRight size={20} aria-hidden="true"/></DiscoveryCallLink><Link className={styles.textLink} href="/start-a-project">Send an enquiry</Link></div></div></section>
 </main><SiteFooter/></>;
}

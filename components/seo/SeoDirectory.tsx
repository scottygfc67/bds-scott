import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { seoPages } from "@/lib/seo-pages";
import { guides } from "@/lib/seo-guides";
import styles from "./SeoLanding.module.css";
const resources=[{path:"/business-grants",heading:"Small business grants in Northern Ireland",description:"Explore funding schemes, eligibility questions and illustrative contributions."},{path:"/guides/website-design-cost",heading:"How much does a website cost?",description:"Understand development and ongoing costs."},...guides];
const groups=[{name:"Services and systems",pages:seoPages.filter(p=>!p.path.startsWith("/industries/"))},{name:"Industry websites",pages:seoPages.filter(p=>p.path.startsWith("/industries/"))},{name:"Guides and funding",pages:resources}];
export function SeoDirectory(){return <section id="services-and-industries" className={styles.main+" "+styles.section}><div className={styles.wrap}><p className={styles.label}>Explore / Services and industries</p><h2 className={styles.sectionTitle}>Built for the way you work<span>.</span></h2>{groups.map(group=><div key={group.name} className={styles.directorySection}><h3>{group.name}</h3><div className={styles.directoryGrid}>{group.pages.map(page=><article className={styles.row} key={page.path}><h4><Link href={page.path}>{page.heading} <ArrowUpRight aria-hidden="true" size={16}/></Link></h4><p>{page.description}</p></article>)}</div></div>)}</div></section>;}

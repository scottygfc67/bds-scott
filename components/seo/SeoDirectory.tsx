import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { seoPages } from "@/lib/seo-pages";
import styles from "./SeoLanding.module.css";
const groups=[{name:"Services and systems",pages:seoPages.filter(p=>!p.path.startsWith("/industries/"))},{name:"Explore further",pages:[{path:"/industries",heading:"Websites by industry",description:"Explore our complete industry directory."},{path:"/resources",heading:"Guides, tools and funding",description:"Find the right resources for your next project."}]}];
export function SeoDirectory(){return <section id="services-and-industries" className={styles.main+" "+styles.section}><div className={styles.wrap}><p className={styles.label}>Explore / Services and industries</p><h2 className={styles.sectionTitle}>Built for the way you work<span>.</span></h2>{groups.map(group=><div key={group.name} className={styles.directorySection}><h3>{group.name}</h3><div className={styles.directoryGrid}>{group.pages.map(page=><article className={styles.row} key={page.path}><h4><Link href={page.path}>{page.heading} <ArrowUpRight aria-hidden="true" size={16}/></Link></h4><p>{page.description}</p></article>)}</div></div>)}</div></section>;}

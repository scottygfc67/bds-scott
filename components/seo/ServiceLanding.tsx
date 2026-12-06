import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { LightSiteHeader } from "@/components/landing/LightSiteHeader";
import { SiteFooter } from "@/components/landing/SiteFooter";
import { WebsiteAdminDemo } from "@/components/seo/WebsiteAdminDemo";
import { seoPages, type SeoPage } from "@/lib/seo-pages";
import { DISCOVERY_CALL_URL } from "@/lib/site";
import styles from "./SeoLanding.module.css";

const relatedLabels: Record<string,string> = {"/pricing":"Website design packages","/website-cost-calculator":"Website cost calculator","/what-we-build":"What we build"};
export function ServiceLanding({ page }: { page: SeoPage }) {
  return <><LightSiteHeader compact/><main className={styles.main}>
    <section className={styles.hero}><div className={styles.wrap}><p className={styles.label}>{page.label}</p><h1 className={styles.heading}>{page.heading}<span>.</span></h1><p className={styles.intro}>{page.intro}</p><div className={styles.actions} style={{marginTop:28}}><a className={styles.button} href={DISCOVERY_CALL_URL} target="_blank" rel="noopener noreferrer">Book a discovery call <ArrowUpRight aria-hidden="true" size={20}/></a><Link className={styles.textLink} href="/start-a-project">{page.cta}</Link></div></div></section>
    <section className={styles.section+" "+styles.dark}><div className={styles.wrap+" "+styles.split}><div><p className={styles.label}>01 / The purpose</p><h2 className={styles.sectionTitle}>{page.whyTitle}<span>.</span></h2></div><div className={styles.prose}>{page.why.map(p=><p key={p}>{p}</p>)}</div></div></section>
    <section className={styles.section}><div className={styles.wrap+" "+styles.split}><div><p className={styles.label}>02 / What we can build</p><h2 className={styles.sectionTitle}>Built around your business<span>.</span></h2><p className={styles.prose}>We agree the features and responsibilities that fit your project before development starts.</p></div><div className={styles.rows}>{page.features.map(([title,body])=><div className={styles.row} key={title}><h3>{title}</h3><p>{body}</p></div>)}</div></div></section>
    <section className={styles.section+" "+styles.dark}><div className={styles.wrap}><p className={styles.label}>03 / Real projects</p><h2 className={styles.sectionTitle}>See the work behind it<span>.</span></h2><div className={styles.proofGrid}>{page.proof.map(project=><article className={styles.proofCard} key={project.slug}><Link href={"/work/"+project.slug}><div className={styles.proofImage}><Image src={project.image} alt={project.alt} fill sizes="(max-width: 900px) 90vw, 45vw" style={{objectFit:"contain"}}/></div><h3>{project.name} <ArrowUpRight aria-hidden="true" size={20}/></h3></Link><p>{project.description}</p><Link className={styles.textLink} href={"/work/"+project.slug}>Read case study</Link></article>)}</div></div></section>
    <section className={styles.section}><div className={styles.wrap+" "+styles.split}><div><p className={styles.label}>04 / Our approach</p><h2 className={styles.sectionTitle}>{page.approachTitle}<span>.</span></h2></div><div className={styles.prose}>{page.approach.map(p=><p key={p}>{p}</p>)}<Link className={styles.textLink} href="/how-we-work">How we work <ArrowUpRight aria-hidden="true" size={16}/></Link></div></div></section>
    {page.demo && <WebsiteAdminDemo dark/>}
    <section className={styles.section+(page.demo?"":" "+styles.dark)}><div className={styles.wrap}><p className={styles.label}>05 / Questions</p><h2 className={styles.sectionTitle}>Frequently asked<span>.</span></h2><div className={styles.faq}>{page.faq.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></div></section>
    <section className={styles.section+(page.demo?" "+styles.dark:"")}><div className={styles.wrap+" "+styles.split}><h2 className={styles.sectionTitle}>Explore related services<span>.</span></h2><div className={styles.rows}>{page.related.map(path=><div className={styles.row} key={path}><Link className={styles.textLink} href={path}>{seoPages.find(p=>p.path===path)?.heading ?? relatedLabels[path] ?? path} <ArrowUpRight aria-hidden="true" size={16}/></Link></div>)}</div></div></section>
    <section className={styles.section+(page.demo?"":" "+styles.dark)}><div className={styles.wrap}><h2 className={styles.sectionTitle}>Let's build yours<span>.</span></h2><div className={styles.actions}><a className={styles.button} href={DISCOVERY_CALL_URL} target="_blank" rel="noopener noreferrer">Book a 30-minute call <ArrowUpRight aria-hidden="true" size={20}/></a><Link className={styles.textLink} href="/start-a-project">{page.cta}</Link></div></div></section>
  </main><SiteFooter/></>;
}

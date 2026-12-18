import Link from "next/link";
import { ArrowUpRight, FileText } from "lucide-react";
import { LightSiteHeader } from "@/components/landing/LightSiteHeader";
import { SiteFooter } from "@/components/landing/SiteFooter";
import { DiscoveryCallLink } from "@/components/booking/DiscoveryBooking";
import type { guides } from "@/lib/seo-guides";
import styles from "./SeoLanding.module.css";
import article from "./GuideArticle.module.css";
export function CostResource({guide}:{guide:typeof guides[number]}){
  return <><LightSiteHeader compact/><main className={styles.main}>
    <header className={article.hero}><div className={article.wrap}><Link className={article.back} href="/resources">← All resources</Link><div className={article.heroGrid}><div><p className={styles.label}>Resources / Website costs</p><h1>{guide.heading}<span>{guide.heading.endsWith("?")?"":"."}</span></h1><p className={styles.intro}>{guide.intro}</p></div><div className={article.heroArt} aria-hidden="true"><FileText size={70} strokeWidth={1.1}/></div></div></div></header>
    <div className={article.readingGrid}><aside><nav aria-label="In this guide" className={article.toc}><strong>In this guide</strong>{guide.sections.map((section,i)=><a href={"#section-"+i} key={section.heading}>{section.heading}</a>)}<a href="#plan">Plan your project</a></nav></aside>
      <article className={article.content}>{guide.sections.map((section,i)=><section id={"section-"+i} key={section.heading}><h2>{section.heading}<span>.</span></h2>{section.paragraphs.map(p=><p key={p}>{p}</p>)}</section>)}
      <section id="plan" className={article.plan}><h2>Plan your project<span>.</span></h2><DiscoveryCallLink className={styles.button}>Book a discovery call <ArrowUpRight size={20} aria-hidden="true"/></DiscoveryCallLink><div className={article.related}>{guide.related.map(([path,label])=><Link href={path} key={path}>{label} <ArrowUpRight size={16} aria-hidden="true"/></Link>)}</div></section></article>
    </div></main><SiteFooter/></>;
}

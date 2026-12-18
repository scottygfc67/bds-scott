import { DiscoveryCallLink } from "@/components/booking/DiscoveryBooking";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { LightSiteHeader } from "@/components/landing/LightSiteHeader";
import { SiteFooter } from "@/components/landing/SiteFooter";
import { portfolioProjects, caseStudyPath } from "@/lib/portfolio";
import { createPageMetadata } from "@/lib/seo";
import styles from "./page.module.css";

export const metadata: Metadata = createPageMetadata({
  title: "Our Work",
  description: "Explore custom websites and digital business systems by Briggs Digital Solutions, built for real organisations across Northern Ireland and beyond.",
  path: "/work",
});

export default function WorkPage() {
  return <><div className={styles.canvas}><LightSiteHeader active="work" compact />
    <main className={styles.galleryMain}>
      <header className={styles.galleryIntro}><div><p className={styles.eyebrow}><i/> Selected work</p><h1>Our work<span>.</span></h1></div><p>Different businesses, different challenges. Explore the public-facing websites and bespoke management systems we’ve built around each organisation.</p></header>
      <div className={styles.galleryGrid}>{portfolioProjects.map((project,index)=><article className={styles.galleryCard} key={project.slug} id={project.slug}>
        <Link href={caseStudyPath(project)} className={styles.galleryImage} aria-label={"Explore "+project.name}>
          <Image src={project.desktopImage} alt={project.name+" public website"} fill sizes="(max-width: 700px) 90vw, 45vw" priority={index===0}/>
          <span className={styles.galleryArrow}><ArrowUpRight aria-hidden="true"/></span>
        </Link>
        <div className={styles.galleryCopy}><div><p className={styles.galleryCategory}>{project.category}</p><h2><Link href={caseStudyPath(project)}>{project.name}</Link></h2><p>{project.description}</p></div><Link href={caseStudyPath(project)} className={styles.galleryLink}>Case study <ArrowUpRight size={16} aria-hidden="true"/></Link></div>
      </article>)}</div>
      <section className={styles.galleryCta}><h2>Let’s build yours.</h2><DiscoveryCallLink className={styles.button}>Book a discovery call <ArrowUpRight aria-hidden="true"/></DiscoveryCallLink></section>
    </main></div><SiteFooter/></>;
}

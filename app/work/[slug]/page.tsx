import { DiscoveryCallLink } from "@/components/booking/DiscoveryBooking";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { LightSiteHeader } from "@/components/landing/LightSiteHeader";
import { SiteFooter } from "@/components/landing/SiteFooter";
import { portfolioProjects, publishedAdminScreens, caseStudyPath } from "@/lib/portfolio";
import { absoluteUrl, createPageMetadata } from "@/lib/seo";
import styles from "../page.module.css";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return portfolioProjects.map(project => ({ slug: project.caseSlug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = portfolioProjects.find(item => item.caseSlug === slug);
  if (!project) notFound();
  return createPageMetadata({title:project.seoTitle,description:project.seoDescription,path:caseStudyPath(project)});
}
export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const project = portfolioProjects.find(item => item.caseSlug === slug);
  if (!project) notFound();
  const admin = publishedAdminScreens(project);
  const primary = admin.find(screen=>screen.output==="lustra-admin-treatments.jpg") ?? admin[0];
  const breadcrumb = {"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:[{ "@type":"ListItem",position:1,name:"Home",item:absoluteUrl("/") },{ "@type":"ListItem",position:2,name:"Our Work",item:absoluteUrl("/work") },{ "@type":"ListItem",position:3,name:project.name,item:absoluteUrl(caseStudyPath(project)) }]};
  return <>
    <div className={styles.canvas}>
      <LightSiteHeader active="work" compact />
      <main className={`${styles.main} ${styles.compactCase}`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(breadcrumb).replace(/</g,"\\u003c")}} />
        <nav aria-label="Breadcrumb" className={styles.breadcrumb}><Link href="/">Home</Link><span>/</span><Link href="/work">Our Work</Link><span>/</span><span aria-current="page">{project.name}</span></nav>
        <div className={styles.detailHero}>
        <header className={`${styles.intro} ${styles.detailIntro}`}>
          <span className={styles.eyebrow}><i />{project.category} / {project.year}</span>
          <h1>{project.name}<span>.</span></h1>
          <h2>{project.headline}</h2>
          <p>{project.description}</p>
          <a href={project.url} target="_blank" rel="noopener noreferrer" className={styles.button}>Visit website <ArrowUpRight aria-hidden="true"/></a>
        </header>
          <div className={styles.visual}>
            <span className={styles.visualLabel}>Public website / Responsive design</span>
            <div className={styles.publicDevices}>
              <a href={project.url} target="_blank" rel="noopener noreferrer" className={styles.desktop} data-device-frame="desktop"><div className={styles.browser} aria-hidden="true"><i/><i/><i/></div><div className={styles.screen}><Image src={project.desktopImage} alt={project.name+" public website on desktop"} fill sizes="(max-width:900px) 90vw, 55vw" priority/></div></a>
              <div className={styles.mobile} data-device-frame="mobile"><Image src={project.mobileImage} alt={project.name+" responsive mobile website"} fill sizes="(max-width:900px) 22vw, 12vw"/></div>
            </div>
          </div>
        </div>
        <section className={styles.featureRow}>
          <div>
            <p className={styles.caseLabel}>The brief</p>
            <h2>What the site needed to do.</h2>
            <p>{project.brief}</p>
          </div>
          <div>
            <p className={styles.caseLabel}>Public website</p>
            <h2>For visitors.</h2>
            <p>{project.publicExperience}</p>
          </div>
        </section>
        <section className={styles.featureRow+" "+styles.darkBand}>
          <div>
            <p className={styles.caseLabel}>Behind the website</p>
            <h2>The management system.</h2>
            <p>{project.caseStudy.intro}</p>
          </div>
          {primary ? <a href={"/work/"+primary.output} target="_blank" rel="noopener noreferrer" data-device-frame="admin">
            <Image src={"/work/"+primary.output} width={1440} height={900} sizes="(max-width:850px) 92vw, 55vw" alt={project.name+" "+primary.label}/>
            {primary.label} <ArrowUpRight size={18}/>
          </a> : <p>{project.approach}</p>}
        </section>
        <section className={styles.featureRow}>
          <div><p className={styles.caseLabel}>From dashboard to website</p>
            <h2>How it works in practice.</h2>
            <p>{project.example}</p>
          </div>
          {project.secondaryImage ? <a href={project.secondaryImage} target="_blank" rel="noopener noreferrer">
            <Image src={project.secondaryImage} width={1440} height={900} sizes="(max-width:850px) 92vw, 55vw" alt={project.name+" public treatment listings"}/>
            View the treatment directory <ArrowUpRight size={18}/>
          </a> : <ol>{project.caseStudy.workflow.map(step=><li key={step.title}><h3>{step.title}</h3><p>{step.body}</p></li>)}</ol>}
        </section>
        <details className={styles.moreScreens}>
          <summary>Explore all features{admin.length>1?" and screenshots":""}</summary>
          <div className={styles.modules}>{project.caseStudy.modules.map(module=><div key={module.title}><h3>{module.title}</h3><p>{module.body}</p></div>)}</div>
          {admin.filter(screen=>screen!==primary).map(screen=><a key={screen.id} href={"/work/"+screen.output} target="_blank" rel="noopener noreferrer" data-device-frame="admin">
            <Image src={"/work/"+screen.output} width={1440} height={900} sizes="(max-width:850px) 92vw, 75vw" alt={project.name+" "+screen.label}/>
            {screen.label} <ArrowUpRight size={18}/>
          </a>)}
        </details>
        <div className={styles.outcomeGrid}>
        <section className={styles.detailSection}><p className={styles.caseLabel}>Connected technology</p><h2>Integrations & infrastructure.</h2><p>{project.integrations}</p></section>
        <section className={styles.detailSection}><p className={styles.caseLabel}>Business value</p><h2>What this means for the business.</h2><p>{project.outcome}</p><p>{project.caseStudy.benefit}</p></section>
        </div>
        <section className={styles.detailSection+" "+styles.darkBand}><h2>Explore more of our work.</h2><div className={styles.related}>{portfolioProjects.filter(item=>item.slug!==project.slug).map(item=><Link key={item.slug} href={caseStudyPath(item)}>{item.name}</Link>)}<Link href="/what-we-build">What we build</Link><Link href="/work">All projects</Link></div></section>
        <section className={styles.cta}><h2>Let&apos;s build yours<span>.</span></h2><div className={styles.ctaActions}><DiscoveryCallLink className={styles.button}>Book a call <ArrowUpRight aria-hidden="true"/></DiscoveryCallLink><Link href="/start-a-project#project-form" className={styles.textLink}>Send an enquiry <ArrowUpRight aria-hidden="true"/></Link></div></section>
      </main>
    </div><SiteFooter/>
  </>;
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { LightSiteHeader } from "@/components/landing/LightSiteHeader";
import { SiteFooter } from "@/components/landing/SiteFooter";
import { portfolioProjects, publishedAdminScreens, caseStudyPath } from "@/lib/portfolio";
import { absoluteUrl, createPageMetadata } from "@/lib/seo";
import { DISCOVERY_CALL_URL } from "@/lib/site";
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
        <div className={styles.projectFacts}><div><span>Sector & location</span><strong>{project.category}</strong></div><div><span>Delivered</span><strong>{project.year}</strong></div><div><span>Solution</span><strong>Website + custom management system</strong></div></div>
          <div className={styles.narrative+" "+styles.darkBand}>
            <section><h2>The brief.</h2><p>{project.brief}</p></section>
            <section><h2>Our approach.</h2><p>{project.approach}</p></section>
            <section><h2>The public experience.</h2><p>{project.publicExperience}</p></section>
          </div>
        <section className={styles.detailSection}>
          <p className={styles.caseLabel}>01 / Behind the website</p><h2>The custom management system.</h2><p>{project.caseStudy.intro}</p>
          {admin.length>0 && <div className={styles.adminShowcase}><span className={styles.visualLabel}>Inside the system / Actual admin screens</span><div className={styles.adminGrid}>{admin.map(screen=><a key={screen.id} href={`/work/${screen.output}`} target="_blank" rel="noopener noreferrer" className={styles.adminScreen} data-device-frame="admin" aria-label={`View full-size ${project.name} ${screen.label}`}><div className={styles.browser} aria-hidden="true"><i/><i/><i/></div><div className={styles.screen}><Image src={`/work/${screen.output}`} alt={`${project.name} ${screen.label} admin interface`} fill sizes="(max-width:767px) 90vw, 45vw"/></div><span>{screen.label}</span></a>)}</div></div>}
          <div className={styles.modules}>{project.caseStudy.modules.map(module=><div key={module.title}><h3>{module.title}</h3><p>{module.body}</p></div>)}</div>
        </section>
        <section className={styles.detailSection+" "+styles.darkBand}><p className={styles.caseLabel}>02 / Day-to-day operations</p><h2>How it works in practice.</h2><p>{project.example}</p><ol className={styles.workflow}>{project.caseStudy.workflow.map((step,i)=><li key={step.title}><span>{String(i+1).padStart(2,"0")}</span><div><h3>{step.title}</h3><p>{step.body}</p></div></li>)}</ol></section>
        <div className={styles.outcomeGrid}>
        <section className={styles.detailSection}><p className={styles.caseLabel}>03 / Connected technology</p><h2>Integrations & infrastructure.</h2><p>{project.integrations}</p></section>
        <section className={styles.detailSection}><p className={styles.caseLabel}>04 / Business value</p><h2>What this means for the business.</h2><p>{project.outcome}</p><p>{project.caseStudy.benefit}</p></section>
        </div>
        <section className={styles.detailSection+" "+styles.darkBand}><h2>Explore more of our work.</h2><div className={styles.related}>{portfolioProjects.filter(item=>item.slug!==project.slug).map(item=><Link key={item.slug} href={caseStudyPath(item)}>{item.name}</Link>)}<Link href="/what-we-build">What we build</Link><Link href="/work">All projects</Link></div></section>
        <section className={styles.cta}><h2>Let&apos;s build yours<span>.</span></h2><div className={styles.ctaActions}><a href={DISCOVERY_CALL_URL} target="_blank" rel="noopener noreferrer" className={styles.button}>Book a call <ArrowUpRight aria-hidden="true"/></a><Link href="/start-a-project#project-form" className={styles.textLink}>Send an enquiry <ArrowUpRight aria-hidden="true"/></Link></div></section>
      </main>
    </div><SiteFooter/>
  </>;
}

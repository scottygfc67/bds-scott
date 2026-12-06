import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { LightSiteHeader } from "@/components/landing/LightSiteHeader";
import { SiteFooter } from "@/components/landing/SiteFooter";
import { portfolioProjects, publishedAdminScreens, caseStudyPath } from "@/lib/portfolio";
import { createPageMetadata } from "@/lib/seo";
import { DISCOVERY_CALL_URL } from "@/lib/site";
import styles from "./page.module.css";

export const metadata: Metadata = createPageMetadata({
  title: "Our Work",
  description: "Explore custom websites and digital business systems by Briggs Digital Solutions, built for real organisations across Northern Ireland and beyond.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
      <div className={styles.canvas}>
        <LightSiteHeader active="work" compact />
        <main className={styles.main}>
          <header className={styles.intro}>
            <span className={styles.eyebrow}><i /> Selected work / 2026</span>
            <h1>Our work<span>.</span></h1>
            <p>Different businesses. Different challenges. Custom websites and management systems designed around how each organisation actually works.</p>
          </header>
          <div className={styles.projects}>
            {portfolioProjects.map((project, index) => {
              const adminScreens = publishedAdminScreens(project).slice(0, 1);
              return (
                <article className={styles.project+(index%2===0?" "+styles.darkBand:"")} key={project.slug} id={project.slug}>
                  <div className={styles.visual}>
                    <span className={styles.visualLabel}>01 / Public website</span>
                    <div className={styles.publicDevices}>
                      <a href={project.url} target="_blank" rel="noopener noreferrer" className={styles.desktop} data-device-frame="desktop" aria-label={`Visit ${project.name} (opens in a new tab)`}>
                        <div className={styles.browser} aria-hidden="true"><i /><i /><i /></div>
                        <div className={styles.screen}>
                          <Image src={project.desktopImage} alt={`${project.name} desktop website`} fill sizes="(max-width: 767px) 90vw, 57vw" priority={index === 0} />
                        </div>
                      </a>
                      <div className={styles.mobile} data-device-frame="mobile">
                        <Image src={project.mobileImage} alt={`${project.name} mobile website`} fill sizes="(max-width: 767px) 24vw, 12vw" />
                      </div>
                      <span className={styles.mobileLabel}>{adminScreens.length ? "03" : "02"} / Responsive mobile</span>
                    </div>
                    {adminScreens.length > 0 && (
                      <div className={styles.adminShowcase}>
                        <span className={styles.visualLabel}>02 / Custom admin system</span>
                        <div className={styles.adminGrid}>
                          {adminScreens.map((screen) => (
                            <a className={styles.adminScreen} data-device-frame="admin" key={screen.id} href={`/work/${screen.output}`} target="_blank" rel="noopener noreferrer" aria-label={`View full-size ${project.name} ${screen.label} (opens in a new tab)`}>
                              <div className={styles.browser} aria-hidden="true"><i /><i /><i /></div>
                              <div className={styles.screen}>
                                <Image src={`/work/${screen.output}`} alt={`${project.name} ${screen.label}`} fill sizes="(max-width: 767px) 88vw, 28vw" />
                              </div>
                              <span>{screen.label}</span>
                            </a>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                  <div className={styles.copy}>
                    <div className={styles.projectHeading}>
                      <div className={styles.meta}><span>{String(index + 1).padStart(2, "0")}</span><i /><span>{project.year}</span></div>
                      <p className={styles.category}>{project.category}</p>
                      <h2>{project.name}</h2>
                      <h3>{project.headline}</h3>
                    </div>
                    <div className={styles.projectBody}>
                    <p className={styles.description}>{project.description}</p>
                    <ul className={styles.features}>{project.features.map(feature => <li key={feature.title}>{feature.title} — {feature.detail}</li>)}</ul>
                    <Link href={caseStudyPath(project)} className={styles.button}>Read case study <ArrowUpRight aria-hidden="true" /></Link>
                    <a href={project.url} target="_blank" rel="noopener noreferrer" className={styles.textLink}>Visit website <ArrowUpRight aria-hidden="true" /></a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
          <section className={styles.cta}>
            <h2>Let&apos;s build yours<span>.</span></h2>
            <div className={styles.ctaActions}><a href={DISCOVERY_CALL_URL} target="_blank" rel="noopener noreferrer" className={styles.button}>Book a call <ArrowUpRight aria-hidden="true" /></a><Link href="/start-a-project#project-form" className={styles.textLink}>Send an enquiry <ArrowUpRight aria-hidden="true" /></Link></div>
          </section>
        </main>
      </div>
      <SiteFooter />
    </>
  );
}

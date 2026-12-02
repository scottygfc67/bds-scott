import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { LightSiteHeader } from "@/components/landing/LightSiteHeader";
import { SiteFooter } from "@/components/landing/SiteFooter";
import { portfolioProjects, publishedAdminScreens } from "@/lib/portfolio";
import { createPageMetadata } from "@/lib/seo";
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
              const adminScreens = publishedAdminScreens(project);
              return (
                <article className={styles.project} key={project.slug} id={project.slug}>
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
                    <div className={styles.meta}><span>{String(index + 1).padStart(2, "0")}</span><i /><span>{project.year}</span></div>
                    <p className={styles.category}>{project.category}</p>
                    <h2>{project.name}</h2>
                    <h3>{project.headline}</h3>
                    <p className={styles.description}>{project.description}</p>
                    <p className={styles.systemIntro}>{project.caseStudy.intro}</p>
                    <a href={project.url} target="_blank" rel="noopener noreferrer" className={styles.button}>View project <ArrowUpRight aria-hidden="true" /></a>
                  </div>
                  <div className={styles.caseStudy}>
                    <section aria-label={`What ${project.name} can manage`}>
                      <p className={styles.caseLabel}>01 / The system</p>
                      <h3>What the business can manage.</h3>
                      <div className={styles.modules}>{project.caseStudy.modules.map(module => <div key={module.title}><h4>{module.title}</h4><p>{module.body}</p></div>)}</div>
                    </section>
                    <section aria-label={`${project.name} operational workflow`}>
                      <p className={styles.caseLabel}>02 / Day-to-day operations</p>
                      <h3>How it works in practice.</h3>
                      <ol className={styles.workflow}>{project.caseStudy.workflow.map((step, i) => <li key={step.title}><span>{String(i+1).padStart(2,"0")}</span><div><h4>{step.title}</h4><p>{step.body}</p></div></li>)}</ol>
                      <p className={styles.benefit}>{project.caseStudy.benefit}</p>
                    </section>
                  </div>
                </article>
              );
            })}
          </div>
          <section className={styles.cta}>
            <h2>Let&apos;s build yours<span>.</span></h2>
            <Link href="/start-a-project" className={styles.button}>Start a project <ArrowUpRight aria-hidden="true" /></Link>
          </section>
        </main>
      </div>
      <SiteFooter />
    </>
  );
}

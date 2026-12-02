import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { LightSiteHeader } from "@/components/landing/LightSiteHeader";
import { SiteFooter } from "@/components/landing/SiteFooter";
import { portfolioProjects } from "@/lib/portfolio";
import { createPageMetadata } from "@/lib/seo";
import styles from "./page.module.css";

export const metadata: Metadata = createPageMetadata({
  title: "Our Work",
  description: "Explore custom websites and digital projects by Briggs Digital Solutions, built for real businesses across Northern Ireland and beyond.",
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
            <p>Different businesses. Different challenges. Custom websites and digital systems designed around how each business actually works.</p>
          </header>
          <div className={styles.projects}>
            {portfolioProjects.map((project, index) => (
              <article className={styles.project} key={project.slug}>
                <div className={styles.visual}>
                  <a href={project.url} target="_blank" rel="noopener noreferrer" className={styles.desktop} aria-label={`Visit ${project.name} (opens in a new tab)`}>
                    <div className={styles.browser} aria-hidden="true"><i /><i /><i /></div>
                    <div className={styles.screen}>
                      <Image src={project.desktopImage} alt={`${project.name} desktop website`} fill sizes="(max-width: 767px) 90vw, 57vw" priority={index === 0} />
                    </div>
                  </a>
                  <div className={styles.mobile}>
                    <Image src={project.mobileImage} alt={`${project.name} mobile website`} fill sizes="(max-width: 767px) 24vw, 12vw" />
                  </div>
                </div>
                <div className={styles.copy}>
                  <div className={styles.meta}><span>{String(index + 1).padStart(2, "0")}</span><i /><span>{project.year}</span></div>
                  <p className={styles.category}>{project.category}</p>
                  <h2>{project.name}</h2>
                  <h3>{project.headline}</h3>
                  <p className={styles.description}>{project.description}</p>
                  {"features" in project && <ul className={styles.features}>{project.features.map(feature => <li key={feature.title}>{feature.title} — {feature.detail}</li>)}</ul>}
                  <a href={project.url} target="_blank" rel="noopener noreferrer" className={styles.button}>View project <ArrowUpRight aria-hidden="true" /></a>
                </div>
              </article>
            ))}
          </div>
          <section className={styles.cta}>
            <h2>Let's build yours<span>.</span></h2>
            <Link href="/start-a-project" className={styles.button}>Start a project <ArrowUpRight aria-hidden="true" /></Link>
          </section>
        </main>
      </div>
      <SiteFooter />
    </>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  CalendarDays,
  Check,
  FileText,
  Globe2,
  Mail,
  MessageSquareText,
} from "lucide-react";
import {
  buildAreas,
  links,
  navItems,
  processSteps,
  proofMetrics,
} from "@/lib/landing-content";
import { featuredProject, otherProjects, publishedAdminScreens, caseStudyPath } from "@/lib/portfolio";
import styles from "./LandingPage.module.css";
import { SiteFooter } from "./SiteFooter";

const easing = [0.22, 1, 0.36, 1] as const;

function SectionLabel({ number, children, inverse = false }: { number: string; children: React.ReactNode; inverse?: boolean }) {
  return (
    <div className={`${styles.sectionLabel} ${inverse ? styles.sectionLabelInverse : ""}`}>
      <span className={styles.labelSquare} aria-hidden="true" />
      <span className={styles.labelNumber}>{number}</span>
      <span aria-hidden="true">/</span>
      <span>{children}</span>
      <span className={styles.labelRule} aria-hidden="true" />
    </div>
  );
}

function BlueDot() {
  return <span className={styles.blueDot} aria-hidden="true">.</span>;
}

function Reveal({ children, className = "", delay = 0, amount = 0.18 }: { children: React.ReactNode; className?: string; delay?: number; amount?: number }) {
  return (
    <motion.div
      className={className}
      initial={false}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: 0.6, delay, ease: easing }}
    >
      {children}
    </motion.div>
  );
}

function PrimaryLink({ href, children, className = "" }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <Link href={href} className={`${styles.primaryButton} ${className}`}>
      <span>{children}</span><ArrowUpRight aria-hidden="true" />
    </Link>
  );
}

function LandingHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const previousBodyOverflow = document.body.style.overflow;
    const previousRootOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousRootOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <motion.header className={styles.header} initial={false} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, ease: easing }}>
      <Link href="/" aria-label="Briggs Digital Solutions — home" className={styles.logoLink}>
        <Image
          src="/bdslogo.png"
          alt="Briggs Digital Solutions"
          width={740}
          height={181}
          sizes="(max-width: 420px) 168px, (max-width: 767px) 185px, 255px"
          className={styles.logo}
          priority
        />
      </Link>
      <nav aria-label="Primary" className={styles.desktopNav}>
        {navItems.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
      </nav>
      <PrimaryLink href={links.startProject} className={styles.headerCta}>Start a Project</PrimaryLink>
      <button className={styles.menuButton} type="button" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((value) => !value)}>
        <span /><span /><span />
      </button>
      <div id="mobile-menu" className={`${styles.mobileMenu} ${open ? styles.mobileMenuOpen : ""}`} aria-hidden={!open}>
        <nav aria-label="Mobile primary">
          {[...navItems, { label: "Start a Project", href: links.startProject }].map((item, index) => (
            <Link key={item.href} href={item.href} tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>
              <span>0{index + 1}</span>{item.label}<ArrowRight aria-hidden="true" />
            </Link>
          ))}
        </nav>
      </div>
    </motion.header>
  );
}

function HeroSection() {
  const lines = ["WE BUILD", "WEBSITES THAT", "DO MORE."];
  return (
    <section id="top" className={styles.hero}>
      <motion.div className={styles.heroMedia} initial={false} animate={{ scale: 1 }} transition={{ duration: 1.1, ease: easing }}>
        <Image src="/hero.png" alt="Belfast skyline at dusk with the Harland and Wolff cranes" fill priority sizes="100vw" className={styles.heroImage} />
      </motion.div>
      <div className={styles.heroOverlay} aria-hidden="true" />
      <LandingHeader />
      <div className={styles.heroContent}>
        <motion.div className={styles.heroEyebrow} initial={false} animate={{ opacity: 1 }} transition={{ duration: 0.4, delay: 0.15 }}>
          Belfast based <span>/</span> Working worldwide <i aria-hidden="true" />
        </motion.div>
        <h1 className={styles.heroTitle} aria-label="We build websites that do more.">
          {lines.map((line, i) => (
            <span className={styles.heroLineClip} key={line}>
              <motion.span initial={false} animate={{ y: 0 }} transition={{ duration: 0.65, delay: 0.22 + i * 0.09, ease: easing }}>
                <span className={styles.desktopHeroLine}>{line}</span>
                <span className={styles.mobileHeroLine}>{["WE BUILD", "WEBSITES", "THAT DO", "MORE."][i] ?? ""}</span>
                {i === lines.length - 1 && <BlueDot />}
              </motion.span>
            </span>
          ))}
          <span className={`${styles.heroLineClip} ${styles.mobileOnlyLastLine}`}>
            <motion.span initial={false} animate={{ y: 0 }} transition={{ duration: 0.65, delay: 0.49, ease: easing }}>MORE.<BlueDot /></motion.span>
          </span>
        </h1>
        <motion.p className={styles.heroCopy} initial={false} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.48, delay: 0.48, ease: easing }}>
          Design-led websites, web applications and digital systems built around what your business actually needs.
        </motion.p>
        <motion.div className={styles.heroActions} initial={false} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.48, delay: 0.58, ease: easing }}>
          <PrimaryLink href={links.startProject}>Start a Project</PrimaryLink>
          <Link href={links.work} className={styles.secondaryButton}>See Our Work <ArrowUpRight aria-hidden="true" /></Link>
        </motion.div>
      </div>
      <div className={styles.heroMicrocopy}>Design<br />Development<br />Systems</div>
      <motion.div className={styles.heroProof} initial={false} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, delay: 0.72, ease: easing }}>
        {proofMetrics.map((metric) => (
          <div key={metric.number} className={styles.proofMetric}>
            <span>{metric.number}</span><strong>{metric.title}</strong><small>{metric.detail}</small>
          </div>
        ))}
      </motion.div>
    </section>
  );
}

function DesktopDevice({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return (
    <div className={`${styles.desktopDevice} ${className}`} data-device-frame="desktop">
      <div className={styles.browserBar}><span /><span /><span /></div>
      <Image src={src} alt={alt} width={1522} height={692} sizes="(max-width: 767px) 94vw, 62vw" />
    </div>
  );
}

function FeatureIcon({ name }: { name: string }) {
  const props = { size: 28, strokeWidth: 1.6, "aria-hidden": true } as const;
  if (name === "file") return <FileText {...props} />;
  if (name === "calendar") return <CalendarDays {...props} />;
  if (name === "mail") return <Mail {...props} />;
  if (name === "chart") return <BarChart3 {...props} />;
  return <Globe2 {...props} />;
}

function ProjectActions({ url, slug }: { url: string; slug: string }) {
  return (
    <div className={styles.projectActions}>
      <a href={url} target="_blank" rel="noopener noreferrer" className={styles.primaryButton}>
        <span>View Project</span><ArrowUpRight aria-hidden="true" />
      </a>
      <Link href={`/work/${slug}`} className={styles.projectTextLink}>Explore the system <ArrowRight aria-hidden="true" /></Link>
    </div>
  );
}

function SelectedWorkSection() {
  const featuredAdmin = publishedAdminScreens(featuredProject)[0];
  const secondaryImage = featuredAdmin
    ? `/work/${featuredAdmin.output}`
    : ("secondaryImage" in featuredProject ? featuredProject.secondaryImage : undefined) ?? featuredProject.desktopImage;
  return (
    <section id="work" className={styles.selectedWork}>
      <div className={styles.selectedInner}>
        <div className={styles.workCopy}>
          <Reveal><SectionLabel number="02">Selected Work</SectionLabel></Reveal>
          <Reveal delay={0.04}><h2 className={styles.sectionTitle}>Designed<br />By Us<BlueDot /></h2></Reveal>
          <Reveal delay={0.08}><p className={styles.sectionIntro}>Good design gets attention. The right technology turns that attention into something useful.</p></Reveal>
          <Reveal className={styles.projectCopy} delay={0.1}>
            <div className={styles.projectMeta}><span>01</span><i /><span>{featuredProject.year}</span></div>
            <h3>{featuredProject.titleLines.map((line, index) => <span key={line}>{line}{index < featuredProject.titleLines.length - 1 && <br />}</span>)}</h3>
            <h4>{featuredProject.headline}</h4>
            <p>{featuredProject.description}</p>
            <ProjectActions url={featuredProject.url} slug={featuredProject.caseSlug} />
          </Reveal>
        </div>
        <div className={styles.workVisuals}>
          <Reveal className={styles.publicVisual} delay={0.08}>
            <span className={styles.visualLabel}>01 / Public Website</span>
            <DesktopDevice src={featuredProject.desktopImage} alt={featuredProject.name + " website on desktop"} />
          </Reveal>
          <Reveal className={styles.adminVisual} delay={0.16}>
            <span className={styles.visualLabel}>{featuredAdmin ? "02 / Custom Admin Dashboard" : "02 / Public Treatments Page"}</span>
            <DesktopDevice src={secondaryImage} alt={featuredAdmin ? `${featuredProject.name} ${featuredAdmin.label}` : `${featuredProject.name} public treatments and prices page`} />
          </Reveal>
          <Reveal className={styles.phoneVisual} delay={0.22}>
            <div className={styles.phoneShell} data-device-frame="mobile">
              <Image src={featuredProject.mobileImage} alt={featuredProject.name + " website on mobile"} width={390} height={844} sizes="(max-width: 767px) 42vw, 15vw" />
            </div>
            <span className={`${styles.visualLabel} ${styles.phoneLabel}`}>03 / Responsive Mobile</span>
          </Reveal>
        </div>
        <div className={styles.mobileProjectActions}><ProjectActions url={featuredProject.url} slug={featuredProject.caseSlug} /></div>
        <div className={styles.featureStrip}>
          {featuredProject.features.map((feature) => (
            <div key={feature.title} className={styles.featureItem}>
              <FeatureIcon name={feature.icon} /><div><strong>{feature.title}</strong><span>{feature.detail}</span></div>
            </div>
          ))}
        </div>
        <div className={styles.portfolioMore}>
          <div className={styles.portfolioMoreHeading}>
            <h3>More of our work<span aria-hidden="true">.</span></h3>
            <p>Different industries. Different needs. Built for the business behind each website. <Link href={links.work} className={styles.projectTextLink}>View all work <ArrowUpRight aria-hidden="true" /></Link></p>
          </div>
          <div className={styles.portfolioGrid}>
            {otherProjects.map((project, index) => (
              <article className={styles.portfolioCard} key={project.slug}>
                <a href={project.url} target="_blank" rel="noopener noreferrer" className={styles.portfolioPreview} aria-label={`View ${project.name} website (opens in a new tab)`}>
                  <div className={styles.portfolioBrowserBar} aria-hidden="true"><i /><i /><i /></div>
                  <div className={styles.portfolioScreenshot}>
                    <Image src={project.desktopImage} alt={`${project.name} homepage screenshot`} fill sizes="(max-width: 767px) 92vw, 44vw" />
                  </div>
                </a>
                <div className={styles.portfolioCardMeta}><span>{String(index + 2).padStart(2, "0")} / {project.year}</span><span>{project.category}</span></div>
                <div className={styles.portfolioCardBottom}>
                  <div><h4>{project.name}</h4><p>{project.description}</p></div>
                  <Link href={caseStudyPath(project)} aria-label={`Explore ${project.name} case study`} className={styles.portfolioVisit}><ArrowUpRight aria-hidden="true" /></Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function WhatWeBuildSection() {
  return (
    <section id="what-we-build" className={styles.buildSection}>
      <div className={styles.sectionInner}>
        <div className={styles.buildHeader}>
          <Reveal><SectionLabel number="03" inverse>What We Build</SectionLabel></Reveal>
          <Reveal delay={0.04}><h2 className={styles.sectionTitle}>Built Around<br />How Your Business<br />Actually Works<BlueDot /></h2></Reveal>
          <Reveal delay={0.08}><p className={styles.sectionIntro}>Every business is different. We design the public-facing experience, then build the custom tools, integrations and workflows behind it — so everything actually works together.</p></Reveal>
          <div className={styles.buildMicrocopy}>Websites.<br />Management systems.<br />Digital systems.<br />Built for you.</div>
        </div>
        <div className={styles.buildGrid}>
          {buildAreas.map((area, index) => (
            <Reveal className={styles.buildArea} key={area.number} delay={index * 0.06} amount={0.12}>
              <div className={styles.buildAreaMeta}><strong>{area.number}</strong><i /><span>{area.label}</span></div>
              <div className={styles.buildAreaTitleRow}><h3>{area.title}</h3><span className={styles.decorativeArrow} aria-hidden="true"><ArrowRight /></span></div>
              <p>{area.body}</p>
              <div className={styles.buildImage}><Image src={area.image} alt={area.alt} width={1536} height={1024} sizes="(max-width: 767px) 92vw, 31vw" /></div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HowWeWorkSection() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [journey, setJourney] = useState({ start: 0, end: 0, current: 0, complete: false });

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const root = timelineRef.current;
      const first = nodeRefs.current[0];
      const last = nodeRefs.current[processSteps.length - 1];
      if (!root || !first || !last) return;
      const rootTop = root.getBoundingClientRect().top;
      const firstRect = first.getBoundingClientRect();
      const lastRect = last.getBoundingClientRect();
      const start = firstRect.top + firstRect.height / 2 - rootTop;
      const end = lastRect.top + lastRect.height / 2 - rootTop;
      // Travel only after the first circle crosses the viewport reading line,
      // and end precisely when the launch circle reaches that same line.
      const readingLine = window.innerHeight * 0.62;
      const distance = lastRect.top + lastRect.height / 2 - (firstRect.top + firstRect.height / 2);
      const progress = distance > 0
        ? Math.max(0, Math.min(1, (readingLine - (firstRect.top + firstRect.height / 2)) / distance))
        : 0;
      const current = start + (end - start) * progress;
      setJourney(previous =>
        Math.abs(previous.current - current) < 0.5 &&
        Math.abs(previous.start - start) < 0.5 &&
        Math.abs(previous.end - end) < 0.5 &&
        previous.complete === (progress >= 1)
          ? previous
          : { start, end, current, complete: progress >= 1 }
      );
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    const observer = new ResizeObserver(schedule);
    if (timelineRef.current) observer.observe(timelineRef.current);
    nodeRefs.current.forEach(node => { if (node) observer.observe(node); });
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    schedule();
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      observer.disconnect();
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <section id="how-we-work" className={styles.processSection}>
      <div className={styles.sectionInner}>
        <div className={styles.processHeader}>
          <Reveal><SectionLabel number="04">How We Work</SectionLabel></Reveal>
          <Reveal delay={0.04}><h2 className={styles.sectionTitle}>Clear Process.<br />No Surprises<BlueDot /></h2></Reveal>
          <Reveal delay={0.08}><p className={styles.sectionIntro}>From our first call to launch, we work with you to build something that fits the way your business actually operates. We aim to deliver in 14 days or less, depending on the project.</p></Reveal>
          <div className={styles.processMicrocopy}>Discovery first.<br />Built together.<br />14-day target.</div>
        </div>
        <div className={styles.timeline} ref={timelineRef}>
          <div className={styles.timelineLine} aria-hidden="true" />
          <div className={styles.timelineProgress} style={{ top: journey.start, height: Math.max(0, journey.current - journey.start) }} aria-hidden="true" />
          <span className={`${styles.timelineTravelDot} ${journey.complete ? styles.timelineTravelDotComplete : ""}`} style={{ top: journey.current }} aria-hidden="true"><Check className={styles.timelineCheck} strokeWidth={3} /></span>
          {processSteps.map((step, index) => (
            <Reveal className={styles.timelineStep} key={step.number} delay={index * 0.07} amount={0.2}>
              <header><strong>{step.number}</strong><i /><span>{step.label}</span></header>
              <h3>{step.title}</h3>
              <span ref={node => { nodeRefs.current[index] = node; }} className={`${styles.timelineNode} ${index === processSteps.length - 1 ? styles.timelineNodeFinal : ""}`} aria-hidden="true" />
              <p>{step.body}</p>
              <ul>{step.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
            </Reveal>
          ))}
        </div>
        <Reveal className={styles.reassurance} amount={0.1}>
          <div className={styles.reassuranceTitle}>You deal with the people<br />actually building it<BlueDot /></div>
          <p>We keep you involved from the discovery call through to launch, so the finished website feels right for your business and how you want to run it.</p>
          <div className={styles.approvalCallout}><MessageSquareText aria-hidden="true" /><span>We aim for 14 days or less, with time for your feedback and final approval.</span></div>
          <div className={styles.processActions}><PrimaryLink href={links.startProject}>Start a Project</PrimaryLink><a href={links.email}>Get in touch</a></div>
        </Reveal>
      </div>
    </section>
  );
}

export function LandingPage() {
  return <><main><HeroSection /><SelectedWorkSection /><WhatWeBuildSection /><HowWeWorkSection /></main><SiteFooter /></>;
}

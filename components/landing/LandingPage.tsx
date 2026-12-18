"use client";

import { DiscoveryCallLink } from "@/components/booking/DiscoveryBooking";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  CalendarDays,
  FileText,
  Globe2,
  Mail,
  MessageSquareText,
  Check,
  Send,
  Zap,
} from "lucide-react";
import {
  buildAreas,
  links,
  proofMetrics,
} from "@/lib/landing-content";
import { featuredProject, otherProjects, publishedAdminScreens, caseStudyPath } from "@/lib/portfolio";
import styles from "./LandingPage.module.css";
import { SiteFooter } from "./SiteFooter";
import { SiteNavigation } from "./SiteNavigation";
import { ServiceInfo } from "./ServiceInfo";
import { ProjectContactSection } from "@/components/project-enquiry/StartProjectPage";
import { WebsiteAdminDemo } from "@/components/seo/WebsiteAdminDemo";
import { IntegrationPlayground } from "@/components/seo/IntegrationPlayground";
import { ProcessTimeline } from "./ProcessTimeline";

const easing = [0.22, 1, 0.36, 1] as const;

function SectionLabel({ children, inverse = false }: { children: React.ReactNode; inverse?: boolean }) {
  return (
    <div className={`${styles.sectionLabel} ${inverse ? styles.sectionLabelInverse : ""}`}>
      <span className={styles.labelSquare} aria-hidden="true" />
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

function BookingLink({ className = "", children = "Book a Call" }: { className?: string; children?: React.ReactNode }) {
  return <DiscoveryCallLink className={`${styles.primaryButton} ${className}`}><span>{children}</span><ArrowUpRight aria-hidden="true" /></DiscoveryCallLink>;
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
          src="/briggs-wordmark-light.png"
          alt="Briggs Digital Solutions"
          width={1436}
          height={396}
          sizes="(max-width: 420px) 168px, (max-width: 767px) 185px, 255px"
          className={styles.logo}
          priority
        />
      </Link>
      <nav aria-label="Primary" className={styles.desktopNav}>
        <SiteNavigation />
      </nav>
      <BookingLink className={styles.headerCta} />
      <button className={styles.menuButton} type="button" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((value) => !value)}>
        <span /><span /><span />
      </button>
      <div id="mobile-menu" className={`${styles.mobileMenu} ${open ? styles.mobileMenuOpen : ""}`} aria-hidden={!open}>
        <nav aria-label="Mobile primary">
          <SiteNavigation mobile visible={open} onNavigate={()=>setOpen(false)} />
          <DiscoveryCallLink tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>Book a Call<ArrowUpRight aria-hidden="true" /></DiscoveryCallLink>
        </nav>
      </div>
    </motion.header>
  );
}

function HeroSection() {
  return (
    <section id="top" className={styles.hero}>
      <motion.div className={styles.heroMedia} initial={false} animate={{ scale: 1 }} transition={{ duration: 1.1, ease: easing }}>
        <Image src="/hero.png" alt="Belfast skyline at dusk with the Harland and Wolff cranes" fill priority sizes="100vw" className={styles.heroImage} />
      </motion.div>
      <div className={styles.heroOverlay} aria-hidden="true" />
      <LandingHeader />
      <div className={styles.heroContent}>
        <motion.div className={styles.heroEyebrow} initial={false} animate={{ opacity: 1 }} transition={{ duration: 0.4, delay: 0.15 }}>
          Belfast, Northern Ireland <span>/</span> UK &amp; Ireland <i aria-hidden="true" />
        </motion.div>
        <h1 className={styles.heroTitle}>
          <span className={styles.heroSemanticTitle}>
            WEB DESIGN<br />{" "}
            THAT DOES<br className={styles.heroOptionalBreak} />{" "}
            MORE<span className={styles.blueDot}>.</span>
          </span>
        </h1>
        <motion.p className={styles.heroCopy} initial={false} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.48, delay: 0.48, ease: easing }}>
          We’re a Belfast web design and development agency building bespoke websites, custom software and management systems for businesses across Northern Ireland, the UK and Ireland.
        </motion.p>
        <motion.div className={styles.heroActions} initial={false} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.48, delay: 0.58, ease: easing }}>
          <BookingLink />
          <Link href={links.work} className={styles.secondaryButton}>View Our Work <ArrowUpRight aria-hidden="true" /></Link>
        </motion.div>
      </div>
      <div className={styles.heroMicrocopy}>Design<br />Development<br />Systems</div>
      <motion.div className={styles.heroProof} initial={false} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, delay: 0.72, ease: easing }}>
        {proofMetrics.map((metric) => (
          <div key={metric.number} className={styles.proofMetric}>
            <strong>{metric.title}</strong><small>{metric.detail}</small>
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
  const [view,setView] = useState<"website"|"admin"|"mobile">("website");
  const [activeProject,setActiveProject]=useState(0);
  const featuredAdmin = publishedAdminScreens(featuredProject)[0];
  const secondaryImage = featuredAdmin
    ? `/work/${featuredAdmin.output}`
    : ("secondaryImage" in featuredProject ? featuredProject.secondaryImage : undefined) ?? featuredProject.desktopImage;
  return (<>
    <section id="work" className={styles.selectedWork}>
      <div className={styles.selectedInner}>
        <div className={styles.workHeading}>
          <SectionLabel>Selected Work</SectionLabel>
          <h2 className={styles.sectionTitle}>Designed by us<BlueDot /></h2>
          <p className={styles.sectionIntro}>Good design gets attention. The right technology turns that attention into something useful.</p>
        </div>
        <div className={styles.workCopy}>
          <Reveal className={styles.projectCopy} delay={0.1}>
            <div className={styles.projectMeta}><span>{featuredProject.year}</span><i /></div>
            <h3>{featuredProject.titleLines.map((line, index) => <span key={line}>{line}{index < featuredProject.titleLines.length - 1 && <br />}</span>)}</h3>
            <h4>{featuredProject.headline}</h4>
            <p>{featuredProject.description}</p>
            <ProjectActions url={featuredProject.url} slug={featuredProject.caseSlug} />
          </Reveal>
        </div>
        <div className={styles.projectViewer}>
          <div className={styles.viewerControls} role="group" aria-label="Explore the project">
            <button type="button" aria-pressed={view==="website"} onClick={()=>setView("website")}>Website</button>
            <button type="button" aria-pressed={view==="admin"} onClick={()=>setView("admin")}>{featuredAdmin?"Admin dashboard":"Treatments page"}</button>
            <button type="button" aria-pressed={view==="mobile"} onClick={()=>setView("mobile")}>Mobile</button>
          </div>
          <div className={styles.viewerCanvas} data-view={view}>
            <div hidden={view!=="website"} className={styles.viewerDesktop}><DesktopDevice src={featuredProject.desktopImage} alt={featuredProject.name + " website on desktop"}/></div>
            <div hidden={view!=="admin"} className={styles.viewerDesktop}><DesktopDevice src={secondaryImage} alt={featuredAdmin ? featuredProject.name+" "+featuredAdmin.label : featuredProject.name+" public treatments and prices page"}/></div>
            <div hidden={view!=="mobile"} className={styles.viewerPhone}><div className={styles.phoneShell}><Image src={featuredProject.mobileImage} alt={featuredProject.name+" website on mobile"} width={390} height={844} sizes="200px"/></div></div>
          </div>
          <p className={styles.viewerCaption} aria-live="polite">{view==="website"?"The website customers see.":view==="admin"?(featuredAdmin?"The management tools built for the business behind it.":"Explore the public treatments and pricing experience."):"The same experience, designed for mobile."}</p>
        </div>
        <div className={styles.mobileProjectActions}><ProjectActions url={featuredProject.url} slug={featuredProject.caseSlug} /></div>
        <div className={styles.featureStrip}>
          {featuredProject.features.map((feature) => (
            <div key={feature.title} className={styles.featureItem}>
              <FeatureIcon name={feature.icon} /><div><strong>{feature.title}</strong><span>{feature.detail}</span></div>
            </div>
          ))}
        </div>
      </div>
    </section>
    <section className={styles.moreWorkSection} aria-label="More projects">
      <div className={styles.sectionInner}>
        <div className={styles.portfolioMore}>
          <div className={styles.portfolioMoreHeading}>
            <h3>More of our work<span aria-hidden="true">.</span></h3>
            <p>Different industries. Different needs. Built for the business behind each website. <Link href={links.work} className={styles.projectTextLink}>View all work <ArrowUpRight aria-hidden="true" /></Link></p>
          </div>
          <div className={styles.photoProjects} style={{gridTemplateColumns:otherProjects.map((_,i)=>i===activeProject?"2.25fr":"1fr").join(" ")}}>
            {otherProjects.map((project,i) => (
              <article className={styles.photoProject} key={project.slug} data-active={i===activeProject}>
                <div className={styles.photoMedia}><Image src={project.desktopImage} alt={project.name+" homepage screenshot"} fill sizes="(max-width: 700px) 90vw, 480px" /></div>
                <button className={styles.photoSelect} type="button" aria-pressed={i===activeProject} aria-label={"Show "+project.name} onClick={()=>setActiveProject(i)}><span>{project.name}</span><ArrowUpRight size={18} aria-hidden="true"/></button>
                <div className={styles.photoDetails} hidden={i!==activeProject}>
                  <small>{project.category} · {project.year}</small><p>{project.description}</p>
                  <Link href={caseStudyPath(project)}>Explore project <ArrowUpRight size={15} aria-hidden="true"/></Link>
                  <a href={project.url} target="_blank" rel="noopener noreferrer">Live website <ArrowUpRight size={15} aria-hidden="true"/></a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  </>);
}

function EnquiryIllustration({shown}:{shown:boolean}) {
  const [sent,setSent]=useState(false);
  return <article className={styles.bentoCard+" "+styles.chatCard} data-shown={shown}>
    <div className={styles.bentoText}><h3>Less manual work</h3><p>Turn customer enquiries into organised, actionable information.</p></div>
    <div className={styles.chatVisual}>
      <div className={styles.chatMessage}><span className={styles.chatAvatar}><MessageSquareText size={15}/></span><span>Hi, could I get a quote?</span></div>
      <motion.div className={styles.chatMessage+" "+styles.chatReply} aria-hidden={!sent} initial={false} animate={{opacity:sent?1:0,y:sent?0:5}}><span>Of course! We've received your request.</span><span className={styles.chatAvatar}><Zap size={15}/></span></motion.div>
      <div className={styles.chatFooter}><button type="button" onClick={()=>setSent(v=>!v)}>{sent?"Reset example":"Send example enquiry"}<Send size={14} aria-hidden="true"/></button><span role="status">{sent?<><Check size={14}/> Enquiry saved</>:"Example workflow"}</span></div>
    </div>
  </article>;
}
function WhatWeBuildSection() {
  const [active,setActive]=useState(0);
  return (
    <section id="what-we-build" className={styles.buildSection}>
      <div className={styles.sectionInner}>
        <div className={styles.buildHeader}>
          <SectionLabel>What We Build</SectionLabel>
          <h2 className={styles.sectionTitle}>Built around how your business actually works<BlueDot /></h2>
          <p className={styles.sectionIntro}>Every business is different. We design the public-facing experience, then build the custom tools, integrations and workflows behind it — so everything works together.</p>
        </div>
        <div className={styles.serviceShowcase}>
          <div className={styles.serviceRail} role="group" aria-label="Explore our services">
            {buildAreas.map((area,index)=>(
              <article className={styles.serviceRow} key={area.number} data-active={active===index}>
                <div className={styles.serviceRowTop}>
                  <h3><button className={styles.servicePick} type="button" aria-pressed={active===index} onClick={()=>setActive(index)}>{area.title}<ArrowUpRight size={20} aria-hidden="true"/></button></h3>
                  <ServiceInfo title={area.title} triggerClassName={styles.serviceInfo}/>
                </div>
                <p hidden={active!==index}>{area.body}</p>
              </article>
            ))}
            <article className={styles.serviceRow} data-active={active===3}>
              <div className={styles.serviceRowTop}><h3><button className={styles.servicePick} type="button" aria-pressed={active===3} onClick={()=>setActive(3)}>Automation<ArrowUpRight size={20} aria-hidden="true"/></button></h3></div>
              <p hidden={active!==3}>Turn customer enquiries into organised, actionable information.</p>
            </article>
          </div>
          <div className={styles.serviceStage}>
            {buildAreas.map((area,index)=>(
              <div className={styles.serviceVisual} key={area.number} hidden={active!==index}>
                <Image src={area.image} alt={area.alt} width={1536} height={1024} sizes="(max-width: 800px) 90vw, 55vw"/>
              </div>
            ))}
            <div className={styles.serviceVisual} hidden={active!==3}><EnquiryIllustration shown={active===3}/></div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function HowWeWorkSection({ homepage = false }: { homepage?: boolean } = {}) {
  return (
    <section id="how-we-work" className={styles.processSection}>
      <div className={styles.sectionInner}>
        <div className={styles.processHeader}>
          <Reveal><SectionLabel>How We Work</SectionLabel></Reveal>
          <Reveal delay={0.04}><h2 className={styles.sectionTitle}>Clear process. No surprises<BlueDot /></h2></Reveal>
          <Reveal delay={0.08}><p className={styles.sectionIntro}>From our first call to launch, we work with you to build something that fits the way your business actually operates. We aim to deliver in 14 days or less, depending on the project.</p></Reveal>
          <div className={styles.processMicrocopy}>Discovery first.<br />Built together.<br />14-day target.</div>
        </div>
        <ProcessTimeline compact={homepage} />
        <Reveal className={styles.reassurance} amount={0.1}>
          <div className={styles.reassuranceTitle}>You deal with the people<br />actually building it<BlueDot /></div>
          <p>We keep you involved from the discovery call through to launch, so the finished website feels right for your business and how you want to run it.</p>

          <div className={styles.processActions}><BookingLink /><Link href={homepage ? "#project-form" : links.startProject+"#project-form"}>Send an enquiry</Link></div>
        </Reveal>
      </div>
    </section>
  );
}

export function LandingPage() {
  return <><main><HeroSection /><SelectedWorkSection /><WhatWeBuildSection /><WebsiteAdminDemo /><IntegrationPlayground /><HowWeWorkSection homepage /><ProjectContactSection homepage /></main><SiteFooter /></>;
}

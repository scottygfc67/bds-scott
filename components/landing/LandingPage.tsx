"use client";

import { DiscoveryCallLink } from "@/components/booking/DiscoveryBooking";
import { SelectedWork, StudioServices } from "./Studio";
import studio from "./Studio.module.css";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import {
  links,
  proofMetrics,
} from "@/lib/landing-content";
import styles from "./LandingPage.module.css";
import { SiteFooter } from "./SiteFooter";
import { SiteNavigation } from "./SiteNavigation";
import { MobileSiteNavigation } from "./MobileSiteNavigation";
import { ProjectContactSection } from "@/components/project-enquiry/StartProjectPage";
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
      <MobileSiteNavigation menuId="mobile-menu" />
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
            <span className={styles.heroHighlight}>MORE</span>
          </span>
        </h1>
        <motion.p className={styles.heroCopy} initial={false} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.48, delay: 0.48, ease: easing }}>
          We design websites and brands, build ecommerce stores and set up TikTok Shop for businesses across the UK and Ireland.
        </motion.p>
        <motion.div className={styles.heroActions} initial={false} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.48, delay: 0.58, ease: easing }}>
          <BookingLink />
          <Link href="#work" className={styles.secondaryButton}>View Our Work <ArrowUpRight aria-hidden="true" /></Link>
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

export function HowWeWorkSection({ homepage = false }: { homepage?: boolean } = {}) {
  return (
    <section id="how-we-work" className={`${styles.processSection}${homepage ? " " + styles.processPaper : ""}`}>
      <div className={styles.sectionInner}>
        <div className={styles.processHeader}>
          <Reveal><SectionLabel>How We Work</SectionLabel></Reveal>
          <Reveal delay={0.04}><h2 className={styles.sectionTitle}>Clear process. No surprises<BlueDot /></h2></Reveal>
          <Reveal delay={0.08}><p className={styles.sectionIntro}>From our first call to launch, we work with you to build something that fits the way your business actually operates. We aim to deliver in 14 days or less, depending on the project.</p></Reveal>
          <div className={styles.processMicrocopy}>Discovery first.<br />Built together.<br />14-day target.</div>
        </div>
        <ProcessTimeline compact={homepage} />
        <Reveal className={styles.reassurance} amount={0.1}>
          <div className={styles.reassuranceTitle}>You deal with the people<br />{" "}actually building it<BlueDot /></div>
          <p>We keep you involved from the discovery call through to launch, so the finished website feels right for your business and how you want to run it.</p>

          <div className={styles.processActions}><BookingLink /><Link href={homepage ? "#project-form" : links.startProject+"#project-form"}>Send an enquiry</Link></div>
        </Reveal>
      </div>
    </section>
  );
}

export function LandingPage() {
  return <><main><HeroSection /><SelectedWork /><StudioServices />
  <section className={studio.paper} aria-labelledby="why-briggs">
    <div className={studio.inner}>
      <div className={studio.heading}><h2 id="why-briggs">Why Briggs<span>.</span></h2></div>
      <div className={studio.split}>
        <div><h3>Work directly with your designer and developer.</h3><p>Show us how you take bookings, sell products or handle enquiries. We design around the way you work.</p></div>
        <div><h3>Keep everyday changes in your hands.</h3><p>With a custom dashboard, your team can change a price or publish a course date without waiting for a developer.</p></div>
      </div>
      <div id="how-we-work" className={studio.steps}>
        <h2>How we work<span>.</span></h2>
        <ol>{["Talk through your goals","Agree the scope and timeline","Design and build together","Review, launch and hand over"].map((title,i)=><li key={title}><span>0{i+1}</span>{title}</li>)}</ol>
      </div>
    </div>
  </section><ProjectContactSection homepage /></main><SiteFooter /></>;
}



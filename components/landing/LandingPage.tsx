"use client";

import { DiscoveryCallLink } from "@/components/booking/DiscoveryBooking";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import {
  links,
} from "@/lib/landing-content";
import { PortfolioShowcase } from "./PortfolioShowcase";
import styles from "./LandingPage.module.css";
import { SiteFooter } from "./SiteFooter";
import { StudioHero, StudioServices, StudioProcess, StudioCTA } from "./StudioPreview";
import { ProjectContactSection } from "@/components/project-enquiry/StartProjectPage";
import { WebsiteAdminDemo } from "@/components/seo/WebsiteAdminDemo";
import { ConnectedWorkflow } from "./ConnectedWorkflow";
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
  return <><main data-studio-home><StudioHero /><PortfolioShowcase /><StudioServices /><WebsiteAdminDemo neutral studio /><ConnectedWorkflow /><StudioProcess /><StudioCTA /><ProjectContactSection homepage showDiscovery={false} /></main><SiteFooter /></>;
}



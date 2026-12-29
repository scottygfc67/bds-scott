"use client";

/**
 * Homepage-specific adaptations of Shadcnblocks free registry blocks.
 * Feature73: https://www.shadcnblocks.com/block/feature73
 * Process1: https://www.shadcnblocks.com/block/process1
 * Feature197: https://www.shadcnblocks.com/block/feature197
 * Cta38: https://www.shadcnblocks.com/block/cta38
 * Source designs and original code © Shadcnblocks.com.
 * License metadata: https://www.shadcnblocks.com/license
 * Free end-product use: https://www.shadcnblocks.com/terms
 */
import Image from "next/image";
import Link from "next/link";
import { useId, useState } from "react";
import { ArrowUpRight, ArrowRight, Check, ChevronDown, Monitor, PanelsTopLeft, Workflow, MessageSquareText, FileText, PencilRuler, ListChecks, Rocket, Clock } from "lucide-react";
import { DiscoveryCallLink } from "@/components/booking/DiscoveryBooking";
import { links, processSteps } from "@/lib/landing-content";
import { CONTACT_EMAIL, CONTACT_EMAIL_HREF } from "@/lib/site";
import styles from "./ShadcnHomeSections.module.css";

const features = [
  {
    title: "Websites",
    description: "Custom websites designed around your brand, your customers and your goals.",
    image: { src: "/whatwedo_mockup_1.png", alt: "Example of a responsive business website" },
    href: "/small-business-web-design",
    icon: Monitor,
  },
  {
    title: "Management systems",
    description: "Manage your content, bookings and enquiries without waiting on a developer.",
    image: { src: "/whatwedo_mockup_2.png", alt: "Example of a bespoke content management dashboard" },
    href: "/custom-cms-development",
    icon: PanelsTopLeft,
  },
  {
    title: "Digital systems",
    description: "Connect the tools your business relies on, from payments to automated workflows.",
    image: { src: "/whatwedo_mockup_3.png", alt: "Example of connected business tools and automated workflows" },
    href: "/bespoke-software-development",
    icon: Workflow,
  },
] as const;

/** Feature73: three image-led feature cards with full-card links and brand-specific type and surfaces. */
export function Feature73() {
  return (
    <section id="what-we-build" className={styles.services} aria-labelledby="services-heading">
      <div className={styles.container}>
        <header className={styles.splitHeading}>
          <div>
            <p className={styles.eyebrow}>What we build</p>
            <h2 id="services-heading" className={styles.heading}>Built around<br className={styles.desktopBreak} /> your business.</h2>
          </div>
          <div className={styles.headingAside}>
            <p>From the website your customers see to the systems you use every day.</p>
            <Link href={links.whatWeBuild} className={styles.textLink}>View all services <ArrowUpRight size={17} aria-hidden="true" /></Link>
          </div>
        </header>
        <div className={styles.featureGrid}>
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <article key={feature.title} className={styles.featureCard}>
                <Link href={feature.href} className={styles.cardLink} aria-label={`Explore ${feature.title.toLowerCase()}`}>
                  <div className={styles.cardMedia}>
                    <Image src={feature.image.src} alt={feature.image.alt} fill sizes="(max-width: 600px) 32vw, (max-width: 900px) 44vw, 33vw" />
                  </div>
                  <div className={styles.cardBody}>
                    <div className={styles.cardTitle}>
                      <span className={styles.iconTile}><Icon size={20} strokeWidth={1.7} aria-hidden="true" /></span>
                      <h3>{feature.title}</h3>
                      <ArrowUpRight size={21} className={styles.cardArrow} aria-hidden="true" />
                    </div>
                    <p>{feature.description}</p>
                  </div>
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const stageIcons = [MessageSquareText, FileText, PencilRuler, ListChecks, Rocket];
const previews = ["Your project brief", "Your agreed plan", "Your website & admin tools", "Your feedback", "Your live website"] as const;

/**
 * Process1: sticky heading alongside ordered stages.
 * Feature197: one open accordion item with its matching detail panel.
 * Existing Briggs process content and all five stages are retained.
 */
export function Process1() {
  const [activeTabId, setActiveTabId] = useState<number | null>(0);
  const id = useId();

  return (
    <section id="how-we-work" className={styles.process} aria-labelledby="process-heading">
      <div className={`${styles.container} ${styles.processGrid}`}>
        <div className={styles.processIntro}>
          <p className={styles.eyebrow}>How we work</p>
          <h2 id="process-heading" className={styles.heading}>Clear process.<br />No surprises.</h2>
          <p>From our first call to launch, we work with you to build something that fits the way your business actually operates.</p>
          <div className={styles.processTiming}><Clock size={19} aria-hidden="true" /><span>14-day delivery target, depending on the project.</span></div>
          <Link className={styles.textLink} href={links.howWeWork}>See our full process <ArrowUpRight size={17} aria-hidden="true" /></Link>
        </div>
        <ol className={styles.processSteps}>
          {processSteps.map((step, index) => {
            const Icon = stageIcons[index] ?? Check;
            const open = activeTabId === index;
            const buttonId = `${id}-button-${index}`;
            const panelId = `${id}-panel-${index}`;
            return (
              <li key={step.number} className={styles.processItem} data-open={open}>
                <h3>
                  <button id={buttonId} type="button" aria-expanded={open} aria-controls={panelId} className={styles.stepTrigger} onClick={() => setActiveTabId(open ? null : index)}>
                    <span className={styles.stepNumber}>{step.number}</span>
                    <Icon size={21} strokeWidth={1.7} className={styles.stepIcon} aria-hidden="true" />
                    <span>{step.title}</span>
                    <ChevronDown size={21} className={styles.stepChevron} aria-hidden="true" />
                  </button>
                </h3>
                <div id={panelId} role="region" aria-labelledby={buttonId} hidden={!open} className={styles.stepContent}>
                  <p>{step.body}</p>
                  <div className={styles.deliverable}>
                    <h4>{previews[index]}</h4>
                    <ul>{step.bullets.map((bullet) => <li key={bullet}><Check size={15} aria-hidden="true" /><span>{bullet}</span></li>)}</ul>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

/** Cta38: contained inverted call-to-action panel, adapted to the Briggs violet/lime palette. */
export function Cta38() {
  return (
    <section className={styles.ctaSection} aria-labelledby="contact-heading">
      <div className={styles.container}>
        <div className={styles.ctaPanel}>
          <p className={styles.eyebrow}>Start a project</p>
          <h2 id="contact-heading" className={styles.heading}>Let’s talk about your project.</h2>
          <p>Choose a time for a 30-minute discovery call, or send us your project details in your own time. You’ll deal with the people actually building it.</p>
          <div className={styles.ctaButtons}>
            <DiscoveryCallLink className={styles.primaryButton}>Book a Call <ArrowUpRight size={19} aria-hidden="true" /></DiscoveryCallLink>
            <Link href="#project-form" className={styles.outlineButton}>Send an enquiry <ArrowRight size={19} aria-hidden="true" /></Link>
          </div>
          <a className={styles.email} href={CONTACT_EMAIL_HREF}>{CONTACT_EMAIL}</a>
        </div>
      </div>
    </section>
  );
}

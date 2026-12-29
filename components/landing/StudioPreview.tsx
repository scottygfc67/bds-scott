"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useId } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowDown, ArrowRight, ArrowUpRight, CalendarDays, Check, Clock, FileText, ListChecks, MessageSquareText, Monitor, PanelsTopLeft, PencilRuler, Rocket, Workflow } from "lucide-react";
import { DiscoveryCallLink } from "@/components/booking/DiscoveryBooking";
import { links, proofMetrics, processSteps } from "@/lib/landing-content";
import { CONTACT_EMAIL, CONTACT_EMAIL_HREF } from "@/lib/site";
import { SiteNavigation } from "./SiteNavigation";
import { MobileSiteNavigation } from "./MobileSiteNavigation";
import styles from "./StudioPreview.module.css";

/**
 * Original Briggs preview. Uses editorial split copy, an independently drawn
 * photo aperture, accessible selection controls, and existing brand assets.
 * No Pro registry source, geometry, or preview assets have been copied.
 */
export function StudioHero() {
  return <section id="top" className={styles.hero} aria-labelledby="studio-title">
    <div className={styles.frame}>
      <header className={styles.header}>
        <Link href="/" aria-label="Briggs Digital Solutions — home" className={styles.wordmark}>
          <Image src="/briggs-wordmark-light.png" alt="Briggs Digital Solutions" width={1436} height={396} sizes="(max-width: 900px) 155px, 200px" preload />
        </Link>
        <nav className={styles.navRail} aria-label="Primary"><SiteNavigation /></nav>
        <DiscoveryCallLink className={`${styles.button} ${styles.primary} ${styles.headerCta}`}>Book a Call <ArrowUpRight size={19} aria-hidden="true" /></DiscoveryCallLink>
        <MobileSiteNavigation menuId="studio-mobile-menu" />
      </header>

      <div className={styles.heroIntro}>
        <div className={styles.heroStatement}>
          <p className={styles.kicker}><span className={styles.locationDot}/> Belfast, Northern Ireland <span className={styles.dotSeparator}>/</span> UK &amp; Ireland</p>
          <h1 id="studio-title">WEB DESIGN<br/>THAT DOES <span className={styles.highlight}>MORE</span></h1>
        </div>
        <div className={styles.heroActions}>
          <p>We’re a Belfast web design and development agency building bespoke websites, custom software and management systems for businesses across Northern Ireland, the UK and Ireland.</p>
          <div className={styles.buttonRow}>
            <DiscoveryCallLink className={`${styles.button} ${styles.primary}`}>Book a Call <ArrowUpRight size={20} aria-hidden="true"/></DiscoveryCallLink>
            <Link href={links.work} className={`${styles.button} ${styles.outline}`}>View Our Work <ArrowUpRight size={20} aria-hidden="true"/></Link>
          </div>
        </div>
      </div>

      <div className={styles.heroScene}>
        {/* Hand-designed normalized path: a long photographic plate with a
            recessed lower-right ledge for the proof points. The mobile path
            keeps the visual notch while the same proof content reflows below. */}
        <svg className={styles.maskDefs} width="0" height="0" aria-hidden="true">
          <defs>
            <clipPath id="briggs-studio-aperture" clipPathUnits="objectBoundingBox">
              <path d="M .026 0 H .974 Q 1 0 1 .09 V .70 Q 1 .76 .978 .76 H .595 Q .57 .76 .557 .83 L .534 .944 Q .524 1 .50 1 H .026 Q 0 1 0 .91 V .09 Q 0 0 .026 0 Z" />
            </clipPath>
            <clipPath id="briggs-studio-aperture-mobile" clipPathUnits="objectBoundingBox">
              <path d="M .045 0 H .955 Q 1 0 1 .08 V .75 Q 1 .82 .965 .82 H .81 Q .78 .82 .76 .88 L .73 .956 Q .714 1 .678 1 H .045 Q 0 1 0 .92 V .08 Q 0 0 .045 0 Z" />
            </clipPath>
          </defs>
        </svg>
        <div className={styles.heroPhoto}>
          <Image src="/hero.png" alt="Belfast skyline and Harland and Wolff cranes at dusk" fill preload sizes="(max-width: 900px) 94vw, 94vw" />
        </div>
        <a href="#work" aria-label="Scroll to selected work" className={styles.sceneArrow}><ArrowDown size={22} aria-hidden="true"/></a>
        <div className={styles.proofRail}>
          {proofMetrics.map((metric) => <div key={metric.title}><strong>{metric.title}</strong><small>{metric.detail}</small></div>)}
        </div>
      </div>
    </div>
  </section>;
}

const services = [
  { title:"Websites", caption:"Designed for your customers", description:"Custom websites designed around your brand, your customers and your goals.", image:"/whatwedo_mockup_1.png", alt:"Northridge example website", href:"/small-business-web-design", Icon:Monitor },
  { title:"Management systems", caption:"Built for the way you work", description:"Manage your content, bookings and enquiries without waiting on a developer.", image:"/whatwedo_mockup_2.png", alt:"Example content management dashboard", href:"/custom-cms-development", Icon:PanelsTopLeft },
  { title:"Digital systems", caption:"Connect what matters", description:"Connect the tools your business relies on, from payments to automated workflows.", image:"/whatwedo_mockup_3.png", alt:"Example connected business tools", href:"/bespoke-software-development", Icon:Workflow },
] as const;

export function StudioServices() {
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();
  const item = services[active];

  return <section id="what-we-build" className={styles.services} aria-labelledby="studio-services-heading">
    <div className={styles.frame}>
      <header className={styles.sectionHeading}>
        <div><p className={styles.kicker}>What we build</p><h2 id="studio-services-heading">Made to work.<br/>Built around you.</h2></div>
        <div><p>From the website your customers see to the systems you use every day.</p><Link className={styles.textLink} href={links.whatWeBuild}>View all services <ArrowUpRight size={18} aria-hidden="true" /></Link></div>
      </header>
      <div className={styles.servicesLayout}>
        <div role="group" aria-label="Explore our services" className={styles.serviceList}>
          {services.map(({title, Icon, href}, i) => <div key={title} className={styles.serviceRow} data-active={active === i}>
            <button type="button" aria-label={`Preview ${title.toLowerCase()}`} aria-pressed={active === i} onClick={() => setActive(i)} onPointerEnter={(e) => { if (e.pointerType==="mouse") setActive(i); }}>
              <Icon size={24} strokeWidth={1.7} aria-hidden="true"/><span>{title}</span><ArrowRight size={24} aria-hidden="true"/>
            </button>
            <Link href={href} className={styles.serviceDirect} aria-label={`Explore ${title.toLowerCase()}`}><ArrowUpRight size={21} aria-hidden="true"/></Link>
          </div>)}
          <div className={styles.serviceCopy} aria-live="polite">
            <p className={styles.serviceCaption}>{item.caption}</p><p>{item.description}</p>
          </div>
        </div>
        <div className={styles.serviceVisual}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={item.title} className={styles.serviceImage} initial={reduced ? false : { opacity:0, y:10 }} animate={{ opacity:1, y:0 }} exit={reduced ? undefined : { opacity:0, y:-6 }} transition={{duration: .22}}>
              <Image src={item.image} alt={item.alt} fill sizes="(max-width: 900px) 90vw, 53vw" />
            </motion.div>
          </AnimatePresence>
          <Link href={item.href} className={styles.visualLink}>Explore {item.title.toLowerCase()} <ArrowUpRight size={18} aria-hidden="true"/></Link>
        </div>
      </div>
    </div>
  </section>;
}

const stageIcons = [MessageSquareText, FileText, PencilRuler, ListChecks, Rocket];
const stepShort = ["Discover","Agree","Build","Refine","Launch"];
const stepOutputs = ["Your project brief","Your agreed plan","Your website & admin tools","Your feedback","Your live website"];

export function StudioProcess() {
  const [active,setActive] = useState(0);
  const id=useId();
  const step = processSteps[active];
  const reduced = useReducedMotion();
  return <section id="how-we-work" className={styles.process} aria-labelledby="studio-process-heading">
    <div className={styles.frame}>
      <header className={styles.sectionHeading}>
        <div><p className={styles.kicker}>How we work</p><h2 id="studio-process-heading">Clear process.<br/>No surprises.</h2></div>
        <div><p>From our first call to launch, we’ll build something around how your business operates.</p><p className={styles.timing}><Clock size={18} aria-hidden="true"/> 14-day delivery target, depending on the project.</p></div>
      </header>
      <div className={styles.timeline} role="group" aria-label="Choose a project stage">
        {processSteps.map((stage,i) => {
          const Icon=stageIcons[i];
          return <button key={stage.number} type="button" aria-label={stage.title} aria-pressed={active===i} aria-controls={id} onClick={()=>setActive(i)} className={styles.stageButton}>
            <span className={styles.stepTop}><span>{stage.number}</span><Icon size={22} strokeWidth={1.7} aria-hidden="true"/></span>
            <span className={styles.longLabel}>{stage.title}</span><span className={styles.shortLabel}>{stepShort[i]}</span>
          </button>;
        })}
      </div>
      <div id={id} role="region" aria-label={step.title} className={styles.stepPanel}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div className={styles.stepDetails} key={step.title} initial={reduced?false:{opacity:0,y:7}} animate={{opacity:1,y:0}} exit={reduced?undefined:{opacity:0}} transition={{duration:.18}}>
            <div><h3>{step.title}</h3><p>{step.body}</p></div>
            <div className={styles.deliverables}><h4>{stepOutputs[active]}</h4><ul>{step.bullets.map(bullet=><li key={bullet}><Check size={17} aria-hidden="true"/>{bullet}</li>)}</ul></div>
          </motion.div>
        </AnimatePresence>
      </div>
      <Link className={styles.textLink} href={links.howWeWork}>See our full process <ArrowUpRight size={18} aria-hidden="true"/></Link>
    </div>
  </section>;
}

export function StudioCTA() {
  return <section className={styles.ctaSection} aria-labelledby="contact-heading">
    <div className={styles.frame}>
      <div className={styles.ctaTab}><CalendarDays size={17} aria-hidden="true"/> Start a project</div>
      <div className={styles.ctaPanel}>
        <div className={styles.ctaCopy}><h2 id="contact-heading">Let’s talk about<br/>your project.</h2><p>Choose a time for a 30-minute discovery call, or share your project details. You’ll deal with the people actually building it.</p></div>
        <div className={styles.actionWell}>
          <DiscoveryCallLink className={`${styles.button} ${styles.primary}`}>Book a Call <ArrowUpRight size={19} aria-hidden="true"/></DiscoveryCallLink>
          <Link className={`${styles.button} ${styles.outline}`} href="#project-form">Send an enquiry <ArrowRight size={19} aria-hidden="true"/></Link>
          <a className={styles.email} href={CONTACT_EMAIL_HREF}>{CONTACT_EMAIL}</a>
        </div>
      </div>
    </div>
  </section>;
}

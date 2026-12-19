"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, ChevronRight, Mail, Monitor, Plus, Smartphone } from "lucide-react";
import { useId, useState } from "react";
import styles from "./ServicesTriptych.module.css";

type ServiceKey = "website" | "management" | "systems";
const services = [
  { key: "website", title: "Websites", summary: "Make the right first impression.", expanded: "Custom websites designed around your brand, your customers and your goals.", href: "/small-business-web-design", cta: "Explore websites" },
  { key: "management", title: "Management systems", summary: "Update your website, your way.", expanded: "Change content, manage enquiries and update your site. Without waiting on a developer.", href: "/custom-cms-development", cta: "Explore management systems" },
  { key: "systems", title: "Digital systems", summary: "Connect the tools you rely on.", expanded: "Connect your bookings, payments and enquiries with the tools your business uses.", href: "/bespoke-software-development", cta: "Explore digital systems" },
] as const;

function Architecture({ className = "" }: { className?: string }) {
  return <Image src="/service-architecture.webp" alt="" width={1200} height={900} sizes="(max-width: 760px) 80vw, 40vw" className={className} />;
}

function BrowserBar() {
  return <div aria-hidden="true" className={styles.browserBar}><i/><i/><i/></div>;
}

function WebsitePreview({ expanded }: { expanded: boolean }) {
  const [device, setDevice] = useState<"desktop" | "mobile">("desktop");
  if (!expanded) return <div className={styles.websiteTeaser} aria-hidden="true"><BrowserBar/><Architecture/></div>;
  return <div className={styles.websiteDemo}>
    <div className={styles.deviceControls} role="group" aria-label="Preview website layout">
      <button type="button" aria-pressed={device === "desktop"} onClick={() => setDevice("desktop")}><Monitor size={16}/> Desktop</button>
      <button type="button" aria-pressed={device === "mobile"} onClick={() => setDevice("mobile")}><Smartphone size={16}/> Mobile</button>
    </div>
    <div className={styles.websitePreview} data-device={device}>
      <BrowserBar/>
      <div className={styles.sampleSite}>
        <div className={styles.sampleNav}>NORTHRIDGE <span>Studio &nbsp; Work</span></div>
        <div className={styles.sampleHero}><Architecture/><strong>Spaces<br/>made better.</strong></div>
        <div className={styles.sampleBottom}>Design for the way you live. <ArrowUpRight size={14} aria-hidden="true"/></div>
      </div>
    </div>
    <span className={styles.srOnly} role="status">{device === "desktop" ? "Desktop website preview" : "Mobile website preview"}</span>
  </div>;
}

function ManagementPreview({ expanded }: { expanded: boolean }) {
  const [selected, setSelected] = useState<"content" | "enquiries">("content");
  const content = selected === "content";
  if (!expanded) return <div className={styles.managementTeaser} aria-hidden="true">
    <div className={styles.teaserRow}><span>Website content</span><ChevronRight size={20}/></div>
    <div className={styles.teaserRow}><span>Enquiries</span><ChevronRight size={20}/></div>
    <div className={styles.teaserBrowser}><BrowserBar/><Architecture/></div>
  </div>;
  return <div className={styles.managementDemo} data-selection={selected}>
    <div className={styles.managementChoices} role="group" aria-label="Choose a management feature">
      <button type="button" aria-pressed={content} onClick={() => setSelected("content")}>Website content <ChevronRight aria-hidden="true"/></button>
      <button type="button" aria-pressed={!content} onClick={() => setSelected("enquiries")}>Enquiries <ChevronRight aria-hidden="true"/></button>
    </div>
    <div className={styles.connector} aria-hidden="true"><span className={styles.connectorStart}/><span className={styles.connectorTurn}/><span className={styles.connectorEnd}/></div>
    <div className={styles.managementBrowser} aria-label={content ? "Example website with editable content highlighted" : "Example website with enquiry capture highlighted"}>
      <BrowserBar/>
      <div className={styles.previewBody}>
        <Architecture className={styles.previewPhoto}/>
        <div className={styles.previewContent} data-highlight={content} aria-hidden="true"><span/><span/></div>
        {content ? <div className={styles.previewLines} aria-hidden="true"><span/><span/></div> : <div className={styles.enquiryResult}><Mail size={16} aria-hidden="true"/><span>New enquiry</span><Check size={15} aria-hidden="true"/></div>}
      </div>
    </div>
    <span className={styles.srOnly} role="status">{content ? "Your management system lets you change the content displayed on your website." : "Website enquiries are delivered to your management system."}</span>
  </div>;
}

function SystemsPreview({ expanded }: { expanded: boolean }) {
  const [sent, setSent] = useState(false);
  if (!expanded) return <div className={styles.systemsTeaser} aria-hidden="true"><Image src="/service-connections.webp" alt="" width={760} height={760} sizes="(max-width: 760px) 75vw, 25vw" /></div>;
  return <div className={styles.systemsDemo}>
    <div className={styles.workflowSource}>
      <span>Website enquiry</span>
      <button type="button" onClick={() => setSent(!sent)}>{sent ? "Reset example" : "Send example enquiry"} <ArrowUpRight size={17} aria-hidden="true"/></button>
    </div>
    <div className={styles.workflowImage} aria-hidden="true"><Image src="/service-connections.webp" alt="" width={760} height={760} sizes="14vw"/></div>
    <div className={styles.workflowOutputs} role="status">
      {["Customer record", "Email confirmation", "Team notification"].map(label => <div data-sent={sent} key={label}><span>{label}</span>{sent ? <Check size={18} aria-label="Completed"/> : <span className={styles.waitingDot} aria-label="Waiting"/>}</div>)}
      <span className={styles.srOnly}>{sent ? "Three example actions completed. No data was sent." : "Example workflow awaiting enquiry."}</span>
    </div>
  </div>;
}

export function ServicesTriptych() {
  const [active, setActive] = useState<ServiceKey | null>("management");
  const id = useId();

  return <section className={styles.section} id="what-we-build" aria-labelledby={id + "-title"}>
    <div className={styles.inner}>
      <header className={styles.header}>
        <div>
          <p className={styles.kicker}>What we build</p>
          <h2 id={id + "-title"}>Built around your business.</h2>
        </div>
        <p className={styles.intro}>From the website your customers see to the systems you use every day.</p>
      </header>
      <div className={styles.panels} data-active={active ?? "none"}>
        {services.map(service => {
          const expanded = active === service.key;
          const cardId = id + "-" + service.key;
          return <article key={service.key} className={styles.panel} data-service={service.key} data-expanded={expanded}>
            <h3 className={styles.serviceTitle}>
              <button type="button" aria-expanded={expanded} aria-controls={cardId} onClick={() => setActive(current => current === service.key ? null : service.key)}>
                <span>{service.key === "website" ? service.title : service.key === "management" ? <>Management<br/> systems</> : <>Digital<br/> systems</>}</span>
                <span className={styles.plus}><Plus aria-hidden="true" strokeWidth={2.4}/></span>
              </button>
            </h3>
            <p className={styles.summary}>{expanded ? service.expanded : service.summary}</p>
            <div id={cardId} className={styles.visual}>
              {service.key === "website" ? <WebsitePreview expanded={expanded}/> : service.key === "management" ? <ManagementPreview expanded={expanded}/> : <SystemsPreview expanded={expanded}/>}
            </div>
            {expanded && <Link className={styles.explore} href={service.href}>{service.cta} <ArrowUpRight size={23} aria-hidden="true"/></Link>}
          </article>;
        })}
      </div>
      <p className={styles.hint}>Explore a service to see what you can control.</p>
    </div>
  </section>;
}

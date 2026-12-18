"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, ChevronRight } from "lucide-react";
import { useId, useState } from "react";
import { DiscoveryCallLink } from "@/components/booking/DiscoveryBooking";
import { LightSiteHeader } from "./LightSiteHeader";
import { SiteFooter } from "./SiteFooter";
import { ServiceInfo } from "./ServiceInfo";
import { buildAreas, links } from "@/lib/landing-content";
import { caseStudyPath, portfolioProjects } from "@/lib/portfolio";
import { formatGBP, packages } from "@/lib/pricing";
import styles from "./BriggsHome.module.css";

const serviceDetails = [
  { href: "/small-business-web-design", title: "Websites made for your customers.", points: ["Custom design, not templates", "Mobile-first, fast and accessible", "Built with search and enquiries in mind"] },
  { href: "/custom-cms-development", title: "Your business, in your hands.", points: ["A bespoke administration panel", "Update content, services and records", "Tools designed around your day-to-day work"] },
  { href: "/bespoke-software-development", title: "Make your digital tools work together.", points: ["Bookings, payments and enquiries", "Integrations with existing services", "Automate the repetitive tasks"] },
] as const;

export function CapabilitiesPanel() {
  const [active, setActive] = useState(0);
  const id = useId();
  return <div className={styles.capabilityGrid}>
    <div role="tablist" aria-label="What we build" className={styles.tabs} onKeyDown={event => {
      let next = active;
      if (event.key === "ArrowDown" || event.key === "ArrowRight") next = (active + 1) % buildAreas.length;
      else if (event.key === "ArrowUp" || event.key === "ArrowLeft") next = (active + buildAreas.length - 1) % buildAreas.length;
      else if (event.key === "Home") next = 0;
      else if (event.key === "End") next = buildAreas.length - 1;
      else return;
      event.preventDefault();
      setActive(next);
      document.getElementById(id + "-tab-" + next)?.focus();
    }}>
      {buildAreas.map((area,index) => <button key={area.title} id={id+"-tab-"+index} type="button" role="tab" aria-selected={active===index} aria-controls={id+"-panel-"+index} tabIndex={active===index?0:-1} className={styles.tab} onClick={()=>setActive(index)}>
        <span><small>{area.label}</small><strong>{area.title}</strong></span><ChevronRight aria-hidden="true" size={23}/>
      </button>)}
    </div>
    {buildAreas.map((area,index) => <div key={area.title} role="tabpanel" id={id+"-panel-"+index} aria-labelledby={id+"-tab-"+index} tabIndex={0} hidden={active!==index} className={styles.panel}>
      <div className={styles.panelImage}><Image src={area.image} alt={area.alt} fill sizes="(max-width: 850px) 90vw, 48vw" /></div>
      <div className={styles.panelContent}>
        <div className={styles.panelTitle}><h3>{serviceDetails[index].title}</h3><ServiceInfo title={area.title} triggerClassName={styles.infoButton}/></div>
        <p>{area.body}</p>
        <ul>{serviceDetails[index].points.map(point=><li key={point}><Check size={16} aria-hidden="true"/>{point}</li>)}</ul>
        <Link href={serviceDetails[index].href} className={styles.textLink}>Explore {area.title.toLowerCase()} <ArrowUpRight size={17} aria-hidden="true"/></Link>
      </div>
    </div>)}
  </div>;
}

function Button({children="Book a discovery call",className=""}:{children?:React.ReactNode;className?:string}){
  return <DiscoveryCallLink className={styles.button+" "+className}>{children}<ArrowUpRight size={20} aria-hidden="true"/></DiscoveryCallLink>;
}

const featured = portfolioProjects.find(p=>p.slug==="arbworx") ?? portfolioProjects[0];
const work = [featured,...portfolioProjects.filter(p=>p.slug!==featured.slug)].slice(0,3);

function Hero(){
  return <section className={styles.hero}>
    <div className={styles.heroInner}>
      <div className={styles.heroCopy}>
        <p className={styles.eyebrow}><span/> Web design & development · Belfast</p>
        <h1>Websites built<br className={styles.desktopBreak}/> around your <em>business.</em></h1>
        <p className={styles.heroIntro}>Bespoke websites and digital systems, with custom-built admin panels that give you the tools to manage your business yourself.</p>
        <div className={styles.actions}><Button/><Link className={styles.textLink} href={links.work}>See our work <ArrowRight aria-hidden="true" size={18}/></Link></div>
        <p className={styles.region}>Northern Ireland · UK · Ireland</p>
      </div>
      <Link href={caseStudyPath(featured)} className={styles.heroVisual} aria-label="Explore the ArbWorx NI website and management system case study">
        <div className={styles.heroVisualTop}><span>Website + management system</span><ArrowUpRight size={19} aria-hidden="true"/></div>
        <div className={styles.webWindow}>
          <div className={styles.windowBar}><i/><i/><i/><span>arbworxni.com</span></div>
          <Image src="/work/arbworx-desktop.jpg" alt="ArbWorx NI's public-facing training website" width={1440} height={900} sizes="(max-width: 850px) 88vw, 44vw" priority/>
        </div>
        <div className={styles.adminWindow}><div className={styles.windowBar}><i/><i/><i/><span>Course management</span></div>
          <Image src="/work/arbworx-admin-courses.jpg" alt="ArbWorx NI's bespoke course management admin panel" width={1440} height={900} sizes="(max-width: 850px) 65vw, 30vw" priority/>
        </div>
        <div className={styles.heroCaption}><span>ArbWorx NI</span><span>Real client project</span></div>
      </Link>
    </div>
  </section>
}

function Work(){
  const descriptions = {
    arbworx:"Training website and connected course management.",
    lustra:"Clinic website with in-house treatment and skincare management.",
    schoolofthought:"Learning support website and custom administration tools.",
    dbm:"Artist website with gig, music and content management."
  } as const;
  return <section id="work" className={styles.work}><div className={styles.wrap}>
    <div className={styles.sectionHead}><div><p className={styles.eyebrow}><span/> Selected work</p><h2>Real businesses.<br/>Real solutions.</h2></div><Link href={links.work} className={styles.textLink}>All projects <ArrowUpRight size={19} aria-hidden="true"/></Link></div>
    <div className={styles.projectGrid}>
      {work.map((project)=><article key={project.slug} className={styles.project}><Link href={caseStudyPath(project)} className={styles.projectImage} aria-label={"Read "+project.name+" case study"}><Image src={project.desktopImage} alt={project.name+" website"} fill sizes="(max-width: 700px) 90vw, (max-width: 1000px) 45vw, 31vw"/><span className={styles.projectArrow}><ArrowUpRight size={22} aria-hidden="true"/></span></Link><div className={styles.projectDetails}><h3><Link href={caseStudyPath(project)}>{project.name}</Link></h3><p>{descriptions[project.slug as keyof typeof descriptions]??project.description}</p></div></article>)}
    </div>
  </div></section>;
}

function Services(){
  return <section id="what-we-build" className={styles.services}><div className={styles.wrap}>
    <div className={styles.sectionHead}><div><p className={styles.eyebrow}><span/> What we build</p><h2>More than a website.</h2></div><p className={styles.sectionIntro}>We build what sits in front of your customers and what sits behind the scenes — around how your business actually operates.</p></div>
    <CapabilitiesPanel/>
  </div></section>;
}

function Pricing(){
  return <section id="pricing" className={styles.pricing}><div className={styles.wrap}>
    <div className={styles.sectionHead}><div><p className={styles.eyebrow}><span/> Pricing</p><h2>Clear starting prices.</h2></div><Link href={links.pricing} className={styles.textLink}>Compare packages <ArrowUpRight size={19} aria-hidden="true"/></Link></div>
    <div className={styles.priceList}>{packages.map(p=><Link key={p.id} href={links.pricing} className={styles.priceItem}><div><h3>{p.name}</h3><p>{p.description}</p></div><div className={styles.priceValue}><small>From</small><strong>{formatGBP(p.price)}</strong><ArrowUpRight aria-hidden="true" size={20}/></div></Link>)}</div>
    <p className={styles.priceNote}>Prices depend on agreed scope. Custom software and more complex systems are individually quoted.</p>
  </div></section>;
}

function Process(){
  return <section className={styles.process} id="how-we-work"><div className={styles.wrap}>
    <div className={styles.sectionHead}><div><p className={styles.eyebrow}><span/> How we work</p><h2>From first call<br/>to launch.</h2></div><p className={styles.sectionIntro}>You deal directly with the people designing and building your website. We agree the scope together and keep you involved at every stage.</p></div>
    <div className={styles.processGrid}>{[{title:"Discover & agree",body:"We understand your business, then agree the functionality, scope and timeline."},{title:"Design & develop",body:"We build your website and systems, sharing progress and welcoming your feedback."},{title:"Review & launch",body:"You review and approve the result before we launch and hand over your tools."}].map((x,i)=><div key={x.title}><span className={styles.stepNumber}>{String(i+1).padStart(2,"0")}</span><h3>{x.title}</h3><p>{x.body}</p></div>)}</div>
    <Link className={styles.textLink} href={links.howWeWork}>See our full process <ArrowRight size={18} aria-hidden="true"/></Link>
  </div></section>;
}

function Contact(){
  return <section className={styles.contact}><div className={styles.wrap+" "+styles.contactInner}><div><p className={styles.eyebrow}><span/> Start a project</p><h2>Let's build yours.</h2><p>Tell us what your business needs. We’ll work out the right solution together.</p></div><div className={styles.contactActions}><Button className={styles.acidButton}/><Link href={links.startProject} className={styles.textLink}>Send an enquiry <ArrowRight size={18} aria-hidden="true"/></Link></div></div></section>
}

export function BriggsHome(){
  return <div className={styles.page}><LightSiteHeader/><main><Hero/><Services/><Work/><Pricing/><Process/><Contact/></main><SiteFooter/></div>;
}

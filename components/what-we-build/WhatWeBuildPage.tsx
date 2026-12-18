import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { DiscoveryCallLink } from "@/components/booking/DiscoveryBooking";
import { CapabilitiesPanel } from "@/components/landing/BriggsHome";
import styles from "@/components/landing/BriggsHome.module.css";

const details = [
 {title:"Public-facing websites", description:"A website that reflects your brand, makes your services clear and helps customers take the next step. We design from the business outward, not from a template inward.", items:["Custom design around your brand and audience","Responsive design for desktop, tablet and mobile","Conversion-led structure, performance and accessibility"], href:"/small-business-web-design"},
 {title:"Custom management systems",description:"Your business can update and manage information through a private admin panel built around its own needs, rather than a dashboard full of features it doesn't use.",items:["Content, projects, media and documents","Products, orders, customers and user access","Bookings, enquiries, events and reporting"],href:"/custom-cms-development"},
 {title:"Integrations and automation",description:"Connect your website to the services your business already uses. Depending on the supported integration, we can automate the steps that otherwise take up your time.",items:["Enquiries: create a record, acknowledge the customer and notify your team","Bookings: connect payments, calendars and confirmations","Content: update your website and keep connected information in sync"],href:"/bespoke-software-development"}
] as const;
export function WhatWeBuildPage() {
 return <main className={styles.page}>
  <section className={styles.interiorHero}><div className={styles.wrap}><p className={styles.eyebrow}><span/> What we build</p><h1>Built around how<br/>your business works.</h1><p>We design the public-facing website, the tools behind it and the connections that bring them together. Only what your business actually needs.</p><DiscoveryCallLink className={styles.button}>Book a discovery call <ArrowUpRight aria-hidden="true" size={19}/></DiscoveryCallLink></div></section>
  <section className={styles.services}><div className={styles.wrap}><CapabilitiesPanel/></div></section>
  <section className={styles.process}><div className={styles.wrap}><div className={styles.sectionHead}><div><p className={styles.eyebrow}><span/> Tell us what you need</p><h2>One connected system.</h2></div><p className={styles.sectionIntro}>Explore how each element can work for your particular business.</p></div>
   <div className={styles.detailList}>{details.map((item,index)=><details key={item.title} open={index===0}><summary>{item.title}<span aria-hidden="true">+</span></summary><div><p>{item.description}</p><ul>{item.items.map(x=><li key={x}>{x}</li>)}</ul><Link href={item.href} className={styles.textLink}>Explore the service <ArrowUpRight size={17} aria-hidden="true"/></Link></div></details>)}</div>
  </div></section>
 </main>
}

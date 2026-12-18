import type { Metadata } from "next";
import { LightSiteHeader } from "@/components/landing/LightSiteHeader";
import { DiscoveryCallLink } from "@/components/booking/DiscoveryBooking";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { processSteps } from "@/lib/landing-content";
import styles from "@/components/landing/BriggsHome.module.css";
import { SiteFooter } from "@/components/landing/SiteFooter";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "How We Work",
  description: "From discovery call and project agreement through collaborative design, review and launch. Our target is 14 days or less.",
  path: "/how-we-work",
});

export default function HowWeWorkPage() {
  return (
    <>
      <LightSiteHeader active="how-we-work" compact />
      <main className={styles.page}>
      <section className={styles.interiorHero}><div className={styles.wrap}><p className={styles.eyebrow}><span/> How we work</p><h1>Clear process.<br/>No surprises.</h1><p>From discovery to launch, you deal directly with the people designing and building your website. We agree what’s included and keep you involved throughout, aiming for 14 days or less depending on the project.</p><DiscoveryCallLink className={styles.button}>Book a discovery call <ArrowUpRight size={19} aria-hidden="true"/></DiscoveryCallLink></div></section>
      <section className={styles.process}><div className={styles.wrap}><div className={styles.sectionHead}><div><h2>From first call to launch.</h2></div></div><div className={styles.detailList}>{processSteps.map((step,index)=><details key={step.number} open={index===0}><summary><span className={styles.stepNumber}>{step.number}</span>{step.title}<span aria-hidden="true">+</span></summary><div><p>{step.body}</p><ul>{step.bullets.map(bullet=><li key={bullet}>{bullet}</li>)}</ul></div></details>)}</div></div></section>
      <section className={styles.contact}><div className={styles.wrap+" "+styles.contactInner}><div><h2>Let's build yours.</h2><p>Tell us what your business needs.</p></div><div className={styles.contactActions}><DiscoveryCallLink className={styles.button+" "+styles.acidButton}>Book a discovery call <ArrowUpRight size={19} aria-hidden="true"/></DiscoveryCallLink><Link href="/start-a-project#project-form" className={styles.textLink}>Send an enquiry</Link></div></div></section>
      </main>
      <SiteFooter />
    </>
  );
}

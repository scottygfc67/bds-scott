"use client";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import { ANNUAL_RENEWAL, formatGBP, recommendPackage } from "@/lib/pricing";
import { DISCOVERY_CALL_URL } from "@/lib/site";
import styles from "./SeoLanding.module.css";
export function WebsiteCostCalculator() {
 const [pages,setPages]=useState(8);
 const [booking,setBooking]=useState(false);
 const [ecommerce,setEcommerce]=useState(false);
 const [advanced,setAdvanced]=useState(false);
 const result=recommendPackage({pages,booking,ecommerce,advanced});
 return <div className={styles.calc}>
   <form className={styles.calcForm} onSubmit={e=>e.preventDefault()}>
     <label className={styles.field}>How many website pages do you need?<select value={pages} onChange={e=>setPages(Number(e.target.value))}><option value={1}>1 page</option><option value={5}>2–5 pages</option><option value={8}>6–8 pages</option><option value={9}>More than 8 pages</option></select></label>
     <div><p className={styles.label}>What should your website do?</p>
     <label className={styles.option}><input type="checkbox" checked={booking} onChange={e=>setBooking(e.target.checked)}/><span><strong>Take online bookings</strong><small>Connect an appointment booking provider.</small></span></label>
     <label className={styles.option}><input type="checkbox" checked={ecommerce} onChange={e=>setEcommerce(e.target.checked)}/><span><strong>Sell products online</strong><small>Storefront and checkout integration.</small></span></label>
     <label className={styles.option}><input type="checkbox" checked={advanced} onChange={e=>setAdvanced(e.target.checked)}/><span><strong>Custom business software or workflows</strong><small>Complex integrations, portals or operational dashboards.</small></span></label></div>
     <p className={styles.note}>A standard editable admin panel is part of the business website brief. Combined or more complex requirements are individually quoted.</p>
   </form>
   <div className={styles.calcResult} aria-live="polite" aria-atomic="true"><p className={styles.label}>Recommended package</p><h2>{result?.name ?? "Custom project"}</h2><p className={styles.price}>{result ? formatGBP(result.price) : "Custom quote"}</p><p>{result ? "Indicative one-off development price." : "Your requirements need an individual project scope and quotation."}</p>{result?.id==="business" && <p>First year included: domain, professional business email and SEO maintenance. Annual renewal: {formatGBP(ANNUAL_RENEWAL)} from year two.</p>}<p className={styles.note}>Final scope, applicable taxes, renewal terms and third-party fees confirmed before agreement. This is not a binding quote.</p><a className={styles.button} href={DISCOVERY_CALL_URL} target="_blank" rel="noopener noreferrer">Book a discovery call <ArrowUpRight aria-hidden="true" size={20}/></a><Link className={styles.textLink} href="/start-a-project">Or send a project enquiry</Link><Link className={styles.textLink} href="/pricing">Compare all packages</Link></div>
 </div>;
}

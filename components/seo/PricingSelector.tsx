"use client";
import { ArrowUpRight, Check, CalendarDays, Globe2, ShoppingBag } from "lucide-react";
import { useId, useState } from "react";
import { DiscoveryCallLink } from "@/components/booking/DiscoveryBooking";
import { ANNUAL_RENEWAL, formatGBP, packages, type PackageId } from "@/lib/pricing";
import styles from "./PricingSelector.module.css";

const icons=[Globe2,CalendarDays,ShoppingBag];
export function PricingSelector() {
  const [active,setActive]=useState<PackageId>("business");
  const id=useId();
  return <div className={styles.selector}>
    <div className={styles.options} role="group" aria-label="Choose your website package">{packages.map((p,i)=>{const Icon=icons[i];return <button type="button" key={p.id} onClick={()=>setActive(p.id)} aria-pressed={active===p.id} aria-controls={id+"-"+p.id}><Icon size={20} aria-hidden="true"/><span><strong>{p.name}</strong><small>{formatGBP(p.price)}</small></span><ArrowUpRight size={17} aria-hidden="true"/></button>;})}</div>
    <div className={styles.details}>{packages.map(p=><article key={p.id} id={id+"-"+p.id} hidden={p.id!==active} className={styles.package}>
      <div className={styles.summary}><h2>{p.name}</h2><p>{p.description}</p><strong className={styles.price}>{formatGBP(p.price)}</strong><small>{p.id==="business"?"First year included":"One-off development price"}</small><DiscoveryCallLink className={styles.book}>Book a discovery call <ArrowUpRight size={18} aria-hidden="true"/></DiscoveryCallLink></div>
      <div className={styles.inclusions}><h3>What's included</h3><ul>{p.features.map(feature=><li key={feature}><Check size={18} aria-hidden="true"/>{feature}</li>)}</ul>{p.id==="business"?<p><strong>First year included.</strong> Domain, professional business email and SEO maintenance included. {formatGBP(ANNUAL_RENEWAL)}/year from year two.</p>:<p>Renewals and third-party charges confirmed in your quote.</p>}</div>
    </article>)}</div>
  </div>;
}

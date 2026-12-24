import { ArrowUpRight, Check, CalendarDays, Globe2, ShoppingBag } from "lucide-react";
import { DiscoveryCallLink } from "@/components/booking/DiscoveryBooking";
import { ANNUAL_RENEWAL, formatGBP, packages } from "@/lib/pricing";
import styles from "./PricingSelector.module.css";

const icons=[Globe2,CalendarDays,ShoppingBag];
export function PricingSelector() {
  return <div className={styles.pricingGrid}>{packages.map((p,i)=>{const Icon=icons[i];return <article className={styles.plan} key={p.id}>
    <div className={styles.planIcon}><Icon size={19} aria-hidden="true"/></div>
    <h2>{p.name}</h2><p className={styles.description}>{p.description}</p>
    <strong className={styles.planPrice}>{formatGBP(p.price)}</strong><small>{p.id==="business"?"First year included":"One-off development price"}</small>
    <DiscoveryCallLink className={styles.planButton}>Book a discovery call<ArrowUpRight size={16} aria-hidden="true"/></DiscoveryCallLink>
    <h3>What's included</h3><ul>{p.features.map(feature=><li key={feature}><Check size={15} aria-hidden="true"/>{feature}</li>)}</ul>
    <p className={styles.planNote}>{p.id==="business"?<>Domain, professional business email and SEO maintenance included. {formatGBP(ANNUAL_RENEWAL)}/year from year two.</>:"Renewals and third-party charges confirmed in your quote."}</p>
  </article>;})}</div>;
}

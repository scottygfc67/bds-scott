"use client";
import { useSyncExternalStore } from "react";
import { ANNUAL_RENEWAL, formatGBP, packages } from "@/lib/pricing";
import { DISCOVERY_CALL_URL } from "@/lib/site";
import { WEBSITE_OFFER_END, WEBSITE_OFFER_END_LABEL, offerSecondsRemaining } from "@/lib/website-offer";
import styles from "./SeoLanding.module.css";

const subscribe = (notify: () => void) => {
  const id = window.setInterval(notify, 1000);
  return () => window.clearInterval(id);
};
const snapshot = () => Math.floor(Date.now() / 1000);
const serverSnapshot = () => 0;
function useRemaining() {
  const now = useSyncExternalStore(subscribe, snapshot, serverSnapshot);
  return now === 0 ? 0 : offerSecondsRemaining(now);
}
export function WebsiteOffer() {
  const remaining = useRemaining();
  if (!remaining) return null;
  const units = [
    ["Days", Math.floor(remaining / 86400)],
    ["Hrs", Math.floor(remaining / 3600) % 24],
    ["Mins", Math.floor(remaining / 60) % 60],
    ["Secs", remaining % 60],
  ] as const;
  return <aside className={styles.offerBar} aria-label="Business website first-year offer">
    <div className={styles.offerInner}>
      <div className={styles.offerCopy}>
        <strong>Your first year. On us. <span>Save {formatGBP(ANNUAL_RENEWAL)}.</span></strong>
        <p>Book a discovery call before the deadline and get your standard business website's first-year domain, professional email and SEO maintenance service included when you proceed with the package.</p>
      </div>
      <div className={styles.offerAction}>
        <div className={styles.offerClock} aria-hidden="true">{units.map(([label,value])=><div key={label}><strong>{String(value).padStart(2,"0")}</strong><span>{label}</span></div>)}</div>
        <a href={DISCOVERY_CALL_URL} target="_blank" rel="noopener noreferrer" className={styles.offerButton}>Book a discovery call <span aria-hidden="true">↗</span></a>
      </div>
      <p className={styles.offerTerms}>Book by <time dateTime={WEBSITE_OFFER_END}>{WEBSITE_OFFER_END_LABEL}</time>. Standard business website package only; appointment may take place later. {formatGBP(packages[0].price)} development, {formatGBP(ANNUAL_RENEWAL)}/year from year two. Agreed domain, mailbox and SEO maintenance scope applies; no ranking guarantee. Booking time will be checked against Calendly.</p>
    </div>
  </aside>;
}
export function BusinessRenewal({ price = packages[0].price, compact = false }: {price?:number;compact?:boolean}) {
  const remaining=useRemaining();
  return remaining>0 ? <div className={styles.offerRenewal}><strong>First year included — save {formatGBP(ANNUAL_RENEWAL)}</strong><p>First-year total: {formatGBP(price)} when you qualify. {formatGBP(ANNUAL_RENEWAL)}/year thereafter.</p>{!compact&&<p>Book your discovery call by {WEBSITE_OFFER_END_LABEL} and proceed with the standard package.</p>}</div> : <p>Annual renewal: {formatGBP(ANNUAL_RENEWAL)}. Standard first-year total including annual service: {formatGBP(price+ANNUAL_RENEWAL)}.</p>;
}

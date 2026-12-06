import { ANNUAL_RENEWAL, formatGBP, packages } from "@/lib/pricing";
import { DISCOVERY_CALL_URL } from "@/lib/site";
import styles from "./SeoLanding.module.css";

export function WebsiteOffer() {
  return <aside className={styles.offerBar} aria-label="Business website first-year offer">
    <div className={styles.offerInner}>
      <div className={styles.offerCopy}>
        <strong>Your first year. On us.</strong>
        <p>Book a discovery call today and get your first year's domain, professional business email and SEO maintenance included when you proceed with our standard business website package.</p>
      </div>
      <div className={styles.offerAction}>
        <a href={DISCOVERY_CALL_URL} target="_blank" rel="noopener noreferrer" className={styles.offerButton}>Book a discovery call <span aria-hidden="true">↗</span></a>
      </div>
      <p className={styles.offerTerms}>Standard business website package: {formatGBP(packages[0].price)} development with first-year annual service included; {formatGBP(ANNUAL_RENEWAL)}/year from year two. Agreed domain, mailbox and SEO maintenance scope applies; no ranking guarantee.</p>
    </div>
  </aside>;
}
export function BusinessRenewal({ price = packages[0].price, compact = false }: {price?:number;compact?:boolean}) {
  return <div className={styles.offerRenewal}><strong>First-year annual service included</strong><p>First-year total: {formatGBP(price)} when you book a discovery call and proceed with the standard package. {formatGBP(ANNUAL_RENEWAL)}/year thereafter.</p>{!compact&&<p>Domain, professional email and SEO maintenance, subject to agreed scope.</p>}</div>;
}

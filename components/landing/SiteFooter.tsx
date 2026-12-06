import Link from "next/link";
import { Mail, MapPin } from "lucide-react";
import { links } from "@/lib/landing-content";
import { CONTACT_EMAIL, DISCOVERY_CALL_URL } from "@/lib/site";
import styles from "./LandingPage.module.css";

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerInner}>
        <div className={styles.footerSignoff}>Built in Belfast.<br />Made to work anywhere<span className={styles.blueDot} aria-hidden="true">.</span></div>
        <div className={styles.footerContact}>
          <a href={links.email}><Mail aria-hidden="true" /><span>{CONTACT_EMAIL}</span></a>
          <div><MapPin aria-hidden="true" /><p>Belfast, Northern Ireland<span>Working across UK / Ireland</span></p></div>
        </div>
        <div className={styles.footerWordmark} aria-label="Briggs">BRIGGS<span className={styles.footerDot}>.</span></div>
        <div className={styles.footerBottom}>
          <span>© 2026 Briggs Digital Solutions. All rights reserved.</span>
          <nav aria-label="Footer"><Link href={links.work}>Our Work</Link><i /><a href={DISCOVERY_CALL_URL} target="_blank" rel="noopener noreferrer">Book a Call</a><i /><Link href={links.pricing}>Pricing</Link><i /><Link href="/website-cost-calculator">Website Cost Calculator</Link><i /><Link href={links.privacy}>Privacy</Link><i /><Link href={links.terms}>Terms</Link></nav>
        </div>
      </div>
    </footer>
  );
}

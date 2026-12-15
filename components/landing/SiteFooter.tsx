import { DiscoveryCallLink } from "@/components/booking/DiscoveryBooking";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { links } from "@/lib/landing-content";
import { CONTACT_EMAIL } from "@/lib/site";
import styles from "./LandingPage.module.css";

const footerGroups = [
  { heading: "Explore", links: [
    { label: "Our work", href: links.work },
    { label: "What we build", href: links.whatWeBuild },
    { label: "How we work", href: links.howWeWork },
    { label: "Pricing", href: links.pricing },
  ] },
  { heading: "Resources", links: [
    { label: "Industries", href: "/industries" },
    { label: "Guides & insights", href: "/resources" },
    { label: "Business grants", href: "/business-grants" },
    { label: "Cost calculator", href: "/website-cost-calculator" },
  ] },
] as const;

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerInner}>
        <div className={styles.footerTop}>
          <div className={styles.footerSignoff}>Built in Belfast.<br />Made to work anywhere<span className={styles.blueDot} aria-hidden="true">.</span></div>
          <DiscoveryCallLink className={styles.footerBooking}>Book a discovery call <ArrowUpRight aria-hidden="true" /></DiscoveryCallLink>
        </div>
        <nav className={styles.footerDirectory} aria-label="Explore Briggs Digital Solutions">
          {footerGroups.map(group => (
            <div key={group.heading} className={styles.footerGroup}>
              <h2>{group.heading}</h2>
              <ul>{group.links.map(item => <li key={item.href}><Link href={item.href}>{item.label}</Link></li>)}</ul>
            </div>
          ))}
          <div className={styles.footerGroup+" "+styles.footerContactGroup}>
            <h2>Contact</h2>
            <ul><li><Link href={links.startProject}>Send an enquiry</Link></li><li><a href={links.email}><Mail aria-hidden="true" size={16}/><span>{CONTACT_EMAIL}</span></a></li></ul>
            <p><MapPin aria-hidden="true" size={17}/><span>Belfast, Northern Ireland<br/><small>Working across UK / Ireland</small></span></p>
          </div>
        </nav>
        <div className={styles.footerWordmark} aria-label="Briggs">BRIGGS<span className={styles.footerDot}>.</span></div>
        <div className={styles.footerBottom}>
          <span>© 2026 Briggs Digital Solutions. All rights reserved.</span>
          <nav aria-label="Legal"><Link href={links.privacy}>Privacy</Link><i aria-hidden="true" /><Link href={links.terms}>Terms</Link></nav>
        </div>
      </div>
    </footer>
  );
}

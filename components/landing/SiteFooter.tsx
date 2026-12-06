import { DiscoveryCallLink } from "@/components/booking/DiscoveryBooking";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { links } from "@/lib/landing-content";
import { CONTACT_EMAIL } from "@/lib/site";
import styles from "./LandingPage.module.css";

const footerGroups = [
  { heading: "Services", links: [
    { label: "Small business website design", href: "/small-business-web-design" },
    { label: "Bespoke software development", href: "/bespoke-software-development" },
    { label: "Bespoke CMS development", href: "/custom-cms-development" },
    { label: "Course management software", href: "/solutions/course-management" },
    { label: "E-commerce web design", href: "/ecommerce-web-design" },
  ] },
  { heading: "Industries", links: [
    { label: "Construction", href: "/industries/construction" },
    { label: "Tradesmen", href: "/industries/tradesmen" },
    { label: "Aesthetic clinics", href: "/industries/aesthetics" },
    { label: "Schools & education", href: "/industries/education" },
    { label: "Musicians", href: "/industries/musicians" },
    { label: "Plumbers", href: "/industries/plumbers" },
    { label: "Electricians", href: "/industries/electricians" },
    { label: "Roofers", href: "/industries/roofers" },
    { label: "All industries", href: "/what-we-build#services-and-industries" },
  ] },
  { heading: "Pricing & resources", links: [
    { label: "Website design packages", href: links.pricing },
    { label: "Website cost guide", href: "/guides/website-design-cost" },
    { label: "Website cost calculator", href: "/website-cost-calculator" },
    { label: "Northern Ireland business grants", href: "/business-grants" },
    { label: "Website maintenance costs", href: "/guides/website-maintenance-cost" },
    { label: "E-commerce website costs", href: "/guides/ecommerce-website-cost" },
  ] },
  { heading: "Briggs", links: [
    { label: "What we build", href: links.whatWeBuild },
    { label: "Our work", href: links.work },
    { label: "How we work", href: links.howWeWork },
    { label: "Start a project", href: links.startProject },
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
        <div className={styles.footerContact}>
          <a href={links.email}><Mail aria-hidden="true" /><span>{CONTACT_EMAIL}</span></a>
          <div><MapPin aria-hidden="true" /><p>Belfast, Northern Ireland<span>Working across UK / Ireland</span></p></div>
        </div>
        <nav className={styles.footerDirectory} aria-label="Explore Briggs Digital Solutions">
          {footerGroups.map(group => (
            <div key={group.heading} className={styles.footerGroup}>
              <h2>{group.heading}</h2>
              <ul>{group.links.map(item => <li key={item.href}><Link href={item.href}>{item.label}</Link></li>)}</ul>
            </div>
          ))}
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

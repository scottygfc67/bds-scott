"use client";

import { DiscoveryCallLink } from "@/components/booking/DiscoveryBooking";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import styles from "./LightSiteHeader.module.css";
import { SiteNavigation } from "./SiteNavigation";
import { MobileSiteNavigation } from "./MobileSiteNavigation";

export function LightSiteHeader({ active, compact = false }: { active?: "work" | "what-we-build" | "how-we-work" | "start-a-project"; compact?: boolean }) {
  return (
    <header className={`${styles.header} ${compact ? styles.compact : ""}`}>
      <Link href="/" aria-label="Briggs Digital Solutions — home" className={styles.logoLink}>
        <Image
          src="/briggs-wordmark-light.png"
          alt="Briggs Digital Solutions"
          width={1436}
          height={396}
          sizes="(max-width: 767px) 168px, 255px"
          className={styles.logo}
          priority
        />
      </Link>
      <nav className={styles.desktopNav} aria-label="Primary">
        <SiteNavigation active={active} />
      </nav>
      <DiscoveryCallLink className={styles.headerCta}><span>Book a Call</span><ArrowUpRight aria-hidden="true" /></DiscoveryCallLink>
      <MobileSiteNavigation menuId="site-mobile-menu" active={active} />
    </header>
  );
}

"use client";

import { DiscoveryCallLink } from "@/components/booking/DiscoveryBooking";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import styles from "./LightSiteHeader.module.css";
import { SiteNavigation } from "./SiteNavigation";

export function LightSiteHeader({ active, compact = false }: { active?: "work" | "what-we-build" | "how-we-work" | "pricing" | "start-a-project"; compact?: boolean }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const previousBodyOverflow = document.body.style.overflow;
    const previousRootOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    const close = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", close);
    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousRootOverflow;
      window.removeEventListener("keydown", close);
    };
  }, [open]);

  return (
    <header className={`${styles.header} ${compact ? styles.compact : ""} ${open ? styles.headerOpen : ""}`}>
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
      <button type="button" className={styles.menuButton} aria-expanded={open} aria-controls="site-mobile-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((value) => !value)}>
        {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </button>
      <div id="site-mobile-menu" className={`${styles.mobileMenu} ${open ? styles.mobileMenuOpen : ""}`} aria-hidden={!open}>
        <nav aria-label="Mobile primary">
          <SiteNavigation mobile visible={open} active={active} onNavigate={()=>setOpen(false)} />
          <DiscoveryCallLink tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>Book a Call<ArrowUpRight aria-hidden="true" /></DiscoveryCallLink>
        </nav>
      </div>
    </header>
  );
}

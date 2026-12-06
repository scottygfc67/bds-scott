"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight, Menu, X } from "lucide-react";
import { DISCOVERY_CALL_URL } from "@/lib/site";
import styles from "./LightSiteHeader.module.css";

const navItems = [
  { label: "Work", href: "/work", key: "work" },
  { label: "What We Build", href: "/what-we-build", key: "what-we-build" },
  { label: "How We Work", href: "/how-we-work", key: "how-we-work" },
  { label: "Pricing", href: "/pricing", key: "pricing" },
  { label: "Enquire", href: "/start-a-project", key: "start-a-project" },
] as const;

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
          src="/bdslogo.png"
          alt="Briggs Digital Solutions"
          width={740}
          height={181}
          sizes="(max-width: 767px) 168px, 255px"
          className={styles.logo}
          priority
        />
      </Link>
      <nav className={styles.desktopNav} aria-label="Primary">
        {navItems.map((item) => <Link href={item.href} key={item.href} aria-current={active === item.key ? "page" : undefined}>{item.label}</Link>)}
      </nav>
      <a href={DISCOVERY_CALL_URL} target="_blank" rel="noopener noreferrer" className={styles.headerCta}><span>Book a Call</span><ArrowUpRight aria-hidden="true" /></a>
      <button type="button" className={styles.menuButton} aria-expanded={open} aria-controls="site-mobile-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((value) => !value)}>
        {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </button>
      <div id="site-mobile-menu" className={`${styles.mobileMenu} ${open ? styles.mobileMenuOpen : ""}`} aria-hidden={!open}>
        <nav aria-label="Mobile primary">
          {navItems.map((item, index) => (
            <Link href={item.href} key={item.href} aria-current={active === item.key ? "page" : undefined} tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>
              <span>0{index + 1}</span>{item.label}<ArrowRight aria-hidden="true" />
            </Link>
          ))}
          <a href={DISCOVERY_CALL_URL} target="_blank" rel="noopener noreferrer" tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}><span>{String(navItems.length+1).padStart(2,"0")}</span>Book a Call<ArrowUpRight aria-hidden="true" /></a>
        </nav>
      </div>
    </header>
  );
}

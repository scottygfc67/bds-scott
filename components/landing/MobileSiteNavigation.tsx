"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { DiscoveryCallLink } from "@/components/booking/DiscoveryBooking";
import { SiteNavigation } from "./SiteNavigation";
import styles from "./MobileSiteNavigation.module.css";

export function MobileSiteNavigation({ active, menuId }: { active?: string; menuId: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);

  function closeMenu() {
    dialog.current?.close();
    setOpen(false);
  }

  function openMenu() {
    const element = dialog.current;
    if (!element || element.open) return;
    element.showModal();
    setOpen(true);
    closeButton.current?.focus({ preventScroll: true });
  }

  // Closing at the desktop breakpoint prevents a modal from trapping a resized window.
  useEffect(() => {
    const wide = window.matchMedia("(min-width: 901px)");
    function onResize() {
      if (wide.matches && dialog.current?.open) {
        dialog.current.close();
        setOpen(false);
      }
    }
    wide.addEventListener("change", onResize);
    return () => wide.removeEventListener("change", onResize);
  }, []);

  return (
    <>
      <button type="button" className={styles.menuButton} aria-expanded={open} aria-controls={menuId} aria-label="Open menu" onClick={openMenu}>
        <Menu size={27} strokeWidth={1.6} aria-hidden="true" />
      </button>
      <dialog id={menuId} ref={dialog} className={styles.dialog} data-mobile-navigation aria-label="Navigation menu" onClose={() => setOpen(false)}>
        <div className={styles.shell}>
          <div className={styles.menuHeader}>
            <Link href="/" aria-label="Briggs Digital Solutions — home" className={styles.menuLogo} onClick={closeMenu}>
              <Image src="/briggs-wordmark-light.png" alt="Briggs Digital Solutions" width={1436} height={396} sizes="155px" />
            </Link>
            <button type="button" className={styles.closeButton} ref={closeButton} aria-label="Close menu" onClick={closeMenu}>
              <X size={27} strokeWidth={1.6} aria-hidden="true" />
            </button>
          </div>
          <div className={styles.scrollArea}>
            <nav className={styles.nav} aria-label="Mobile primary">
              <SiteNavigation mobile visible={open} active={active} onNavigate={closeMenu} />
              <DiscoveryCallLink className={styles.booking} tabIndex={open ? 0 : -1} onClick={closeMenu}>Book a Call<ArrowUpRight size={24} strokeWidth={1.8} aria-hidden="true" /></DiscoveryCallLink>
            </nav>
          </div>
        </div>
      </dialog>
    </>
  );
}

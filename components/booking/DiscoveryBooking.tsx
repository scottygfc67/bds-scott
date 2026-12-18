"use client";

import Image from "next/image";
import { ArrowUpRight, CalendarDays, Clock, X } from "lucide-react";
import { createContext, useContext, useRef, useState, type ComponentPropsWithoutRef, type ReactNode } from "react";
import { DISCOVERY_CALL_URL } from "@/lib/site";
import styles from "./DiscoveryBooking.module.css";

type OpenBooking = (trigger: HTMLAnchorElement) => boolean;
const BookingContext = createContext<OpenBooking | null>(null);
const embedUrl = new URL(DISCOVERY_CALL_URL);
embedUrl.searchParams.set("background_color", "f7f7f2");
embedUrl.searchParams.set("text_color", "181818");
embedUrl.searchParams.set("primary_color", "6433c7");

export function DiscoveryBookingProvider({ children }: { children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const previousFocus = useRef<HTMLAnchorElement | null>(null);
  const [open, setOpen] = useState(false);

  function openBooking(trigger: HTMLAnchorElement) {
    const element = dialog.current;
    if (!element || typeof element.showModal !== "function") return false;
    if (element.open) return true;
    previousFocus.current = trigger;
    try {
      element.showModal();
      setOpen(true);
      return true;
    } catch {
      previousFocus.current = null;
      return false;
    }
  }

  function restoreFocus() {
    setOpen(false);
    const trigger = previousFocus.current;
    previousFocus.current = null;
    window.requestAnimationFrame(() => {
      if (trigger?.isConnected && trigger.getClientRects().length && getComputedStyle(trigger).visibility === "visible" && trigger.tabIndex !== -1) {
        trigger.focus({ preventScroll: true });
      } else {
        trigger?.closest("header")?.querySelector<HTMLButtonElement>("button[aria-controls]")?.focus({ preventScroll: true });
      }
    });
  }

  return <BookingContext.Provider value={openBooking}>
    {children}
    <dialog ref={dialog} className={styles.dialog} data-booking-modal aria-labelledby="discovery-booking-heading" onClose={restoreFocus} onClick={event => {
      if (event.target === event.currentTarget) {
        const rect = event.currentTarget.getBoundingClientRect();
        if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) event.currentTarget.close();
      }
    }}>
      <div className={styles.shell}>
        <header className={styles.header}>
          <div className={styles.brand}>
            <Image src="/briggs-wordmark-light.png" width={1436} height={396} sizes="155px" alt="Briggs Digital Solutions" className={styles.logo} />
            <p className={styles.label}><CalendarDays size={14} aria-hidden="true" /> DISCOVERY CALL</p>
            <h2 id="discovery-booking-heading">Let's talk about your project<span>.</span></h2>
            <p className={styles.summary}><Clock size={16} aria-hidden="true" /> 30 minutes · Choose a time that suits you.</p>
          </div>
          <button className={styles.close} type="button" onClick={() => dialog.current?.close()} aria-label="Close booking calendar"><X size={24} aria-hidden="true" /></button>
        </header>
        {open && <div className={styles.calendar}><iframe title="Book your 30-minute Briggs discovery call with Calendly" src={embedUrl.toString()} referrerPolicy="strict-origin-when-cross-origin" /></div>}
        <footer className={styles.footer}>
          <span>Scheduling provided by Calendly. <a href="/privacy" target="_blank" rel="noopener noreferrer">Privacy notice</a></span>
          <a href={DISCOVERY_CALL_URL} target="_blank" rel="noopener noreferrer">Open calendar separately <ArrowUpRight size={15} aria-hidden="true" /></a>
        </footer>
      </div>
    </dialog>
  </BookingContext.Provider>;
}

type DiscoveryCallLinkProps = Omit<ComponentPropsWithoutRef<"a">, "href" | "target" | "rel">;
export function DiscoveryCallLink({ onClick, children, ...props }: DiscoveryCallLinkProps) {
  const openBooking = useContext(BookingContext);
  return <a {...props} href={DISCOVERY_CALL_URL} target="_blank" rel="noopener noreferrer" aria-haspopup="dialog" onClick={event => {
    onClick?.(event);
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (openBooking?.(event.currentTarget)) event.preventDefault();
  }}>{children}</a>;
}

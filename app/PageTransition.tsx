"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import styles from "./loading.module.css";

const MIN_VISIBLE = 320;
const EXIT_MS = 140;
const MAX_WAIT = 8000;

export default function PageTransition() {
  const pathname = usePathname();
  const previousPath = useRef(pathname);
  const pending = useRef<{ started: number; from: string } | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const exitTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [phase, setPhase] = useState<"idle" | "enter" | "exit">("idle");

  useEffect(() => {
    function clearTimers() {
      if (timer.current) clearTimeout(timer.current);
      if (exitTimer.current) clearTimeout(exitTimer.current);
      timer.current = exitTimer.current = null;
    }

    function start() {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      clearTimers();
      pending.current = { started: performance.now(), from: window.location.pathname };
      setPhase("enter");
      timer.current = setTimeout(() => {
        pending.current = null;
        setPhase("idle");
      }, MAX_WAIT);
    }

    function onClick(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target instanceof Element ? event.target.closest("a[href]") : null;
      if (!(link instanceof HTMLAnchorElement) || link.hasAttribute("download") || (link.target && link.target !== "_self")) return;
      const destination = new URL(link.href, window.location.href);
      if (destination.origin !== window.location.origin || destination.pathname === window.location.pathname) return;
      if (destination.protocol !== "http:" && destination.protocol !== "https:") return;
      start();
    }

    function onPopState() {
      if (window.location.pathname !== previousPath.current) start();
    }

    document.addEventListener("click", onClick, true);
    window.addEventListener("popstate", onPopState);
    return () => {
      clearTimers();
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("popstate", onPopState);
    };
  }, []);

  useEffect(() => {
    const changed = previousPath.current !== pathname;
    previousPath.current = pathname;
    if (!changed || !pending.current) return;
    const elapsed = performance.now() - pending.current.started;
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      pending.current = null;
      setPhase("exit");
      exitTimer.current = setTimeout(() => setPhase("idle"), EXIT_MS);
    }, Math.max(0, MIN_VISIBLE - elapsed));
  }, [pathname]);

  if (phase === "idle") return null;
  return <div className={`${styles.loader} ${styles.transition} ${phase === "exit" ? styles.exit : ""}`} role="status" aria-label="Loading page" data-page-transition={phase}><span className={styles.mark} aria-hidden="true"/><span className={styles.track} aria-hidden="true"><i/></span></div>;
}

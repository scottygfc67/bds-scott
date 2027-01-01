"use client";
import { useRef } from "react";
import {
  Store,
  Smartphone,
  FilePenLine,
  Users,
  ClipboardCheck,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";
import { AnimatedBeam } from "./magic/animated-beam";
import b from "./Blocks.module.css";

// Hirael Integrations 05. Keep the direction and meaning visible without animation.
export function Connections({ shop = false }: { shop?: boolean }) {
  const containerRef = useRef<HTMLDivElement>(null),
    a = useRef<HTMLDivElement>(null),
    middle = useRef<HTMLDivElement>(null),
    end = useRef<HTMLDivElement>(null);
  const props = {
    containerRef,
    pathOpacity: 0.65,
    pathColor: "var(--v)",
    gradientStartColor: "var(--v)",
    gradientStopColor: "var(--v)",
    duration: 3,
  };
  return (
    <div className={b.network} ref={containerRef}>
      <div ref={a}>
        {shop ? <Store /> : <FilePenLine />}
        <strong>{shop ? "Shopify" : "Application"}</strong>
      </div>
      {shop ? (
        <aside>
          Stock <ArrowRight />
          <br />
          <ArrowLeft /> Orders
        </aside>
      ) : (
        <div ref={middle}>
          <ClipboardCheck />
          <strong>Approval</strong>
        </div>
      )}
      <div ref={end}>
        {shop ? <Smartphone /> : <Users />}
        <strong>{shop ? "TikTok Shop" : "Register"}</strong>
      </div>
      <AnimatedBeam
        {...props}
        fromRef={a}
        toRef={shop ? end : middle}
        curvature={shop ? 90 : 0}
      />
      <AnimatedBeam
        {...props}
        fromRef={shop ? a : middle}
        toRef={end}
        curvature={shop ? -90 : 0}
        reverse={shop}
      />
    </div>
  );
}

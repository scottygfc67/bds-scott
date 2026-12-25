"use client";

import { useState } from "react";
import { Code, Globe, LayoutDashboard, Pause, Play, ShoppingCart, Workflow } from "lucide-react";
import styles from "./HeroTicker.module.css";

const services = [
  { label: "Bespoke websites", Icon: Globe },
  { label: "Management systems", Icon: LayoutDashboard },
  { label: "Custom software", Icon: Code },
  { label: "Ecommerce", Icon: ShoppingCart },
  { label: "Integrations & automation", Icon: Workflow },
];

function TickerGroup({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <ul className={styles.group} aria-hidden={duplicate || undefined}>
      {services.map(({ label, Icon }) => (
        <li key={label} className={styles.item}>
          <Icon className={styles.serviceIcon} size={18} strokeWidth={2} aria-hidden="true" />
          {label}
        </li>
      ))}
    </ul>
  );
}

export function HeroTicker() {
  const [paused, setPaused] = useState(false);

  return (
    <div className={styles.ticker} data-paused={paused} role="region" aria-label="Briggs services">
      <div className={styles.viewport}>
        <div className={styles.track}>
          <TickerGroup />
          <TickerGroup duplicate />
        </div>
      </div>
      <button
        type="button"
        className={styles.toggle}
        onClick={() => setPaused((value) => !value)}
        aria-label={paused ? "Play services ticker" : "Pause services ticker"}
        title={paused ? "Play ticker" : "Pause ticker"}
      >
        {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
      </button>
    </div>
  );
}

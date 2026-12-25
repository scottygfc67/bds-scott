"use client";

import { useState } from "react";
import { Pause, Play } from "lucide-react";
import styles from "./HeroTicker.module.css";

const services = [
  "Bespoke websites",
  "Management systems",
  "Custom software",
  "Ecommerce",
  "Integrations & automation",
];

function TickerGroup({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <ul className={styles.group} aria-hidden={duplicate || undefined}>
      {services.map((service) => (
        <li key={service} className={styles.item}>
          {service}<span className={styles.separator} aria-hidden="true" />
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

"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, Info, X } from "lucide-react";
import { useId, useRef } from "react";
import styles from "./ServiceInfo.module.css";

const details = {
  Websites: {
    label: "PUBLIC-FACING",
    heading: "Your business, online.",
    description: "The website is the part of your digital presence that customers see and interact with. We design and build it around your brand, your customers and what you want them to do next.",
    features: ["Custom design that reflects your business", "Responsive layouts for mobile, tablet and desktop", "Clear routes to enquiries, bookings or purchases", "A search-friendly foundation and editable content"],
    example: "For example, a trades business could showcase its services and completed jobs, explain its coverage and receive quote enquiries through one website.",
    href: "/small-business-web-design",
  },
  "Management Systems": {
    label: "CUSTOM CMS",
    heading: "Take control behind the scenes.",
    description: "A management system is the private, password-protected area behind a website. It gives you a practical way to manage your content and, where required, business information without editing code.",
    features: ["Edit pages, services, prices and images", "Manage structured information such as courses or events", "Agree staff access and editing permissions", "Build additional admin tools around your workflow"],
    example: "For example, a training provider could update course dates, manage applications and maintain learner records through a bespoke administration system.",
    href: "/custom-cms-development",
  },
  "Digital Systems": {
    label: "INTEGRATIONS & AUTOMATION",
    heading: "Make your tools work together.",
    description: "Digital systems connect the services and information your business uses. Instead of relying on separate manual tasks, we can build integrations and workflows around your actual day-to-day operations.",
    features: ["Connect supported booking and payment providers", "Route enquiries and notifications to the right place", "Integrate authorised third-party APIs and business tools", "Automate agreed repetitive tasks and data handoffs"],
    example: "For example, a booking enquiry could create a record and notify your team automatically, depending on the tools and integrations available.",
    href: "/bespoke-software-development",
  },
} as const;

export function ServiceInfo({ title, triggerClassName }: { title: keyof typeof details; triggerClassName: string }) {
  const detail = details[title];
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const id = useId();

  return <>
    <button ref={trigger} type="button" className={triggerClassName+" "+styles.trigger} aria-label={"Learn more about "+title} aria-haspopup="dialog" aria-controls={id} onClick={() => {
      if (dialog.current && !dialog.current.open) dialog.current.showModal();
    }}><Info aria-hidden="true" strokeWidth={1.7}/></button>
    <dialog id={id} ref={dialog} className={styles.dialog} data-service-info-modal aria-labelledby={id+"-title"} onClose={() => trigger.current?.focus({preventScroll:true})} onClick={event => {
      if(event.target!==event.currentTarget) return;
      const rect=event.currentTarget.getBoundingClientRect();
      if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom) event.currentTarget.close();
    }}>
      <div className={styles.shell}>
        <header className={styles.header}>
          <Image src="/briggs-wordmark-light.png" alt="Briggs Digital Solutions" width={1436} height={396} sizes="145px" className={styles.logo}/>
          <p className={styles.label}>{detail.label}</p>
          <h2 id={id+"-title"}>{title}<span>.</span></h2>
          <button type="button" className={styles.close} aria-label="Close service information" onClick={()=>dialog.current?.close()}><X aria-hidden="true" size={23}/></button>
        </header>
        <div className={styles.body}>
          <h3>{detail.heading}</h3>
          <p>{detail.description}</p>
          <h4>What this can include</h4>
          <ul>{detail.features.map(feature=><li key={feature}><Check aria-hidden="true" size={18}/><span>{feature}</span></li>)}</ul>
          <div className={styles.example}><h4>In practice</h4><p>{detail.example}</p></div>
          <p className={styles.note}>Features and integrations depend on your agreed project scope.</p>
          <Link className={styles.link} href={detail.href} onClick={()=>dialog.current?.close()}>Explore this service <ArrowUpRight aria-hidden="true" size={19}/></Link>
        </div>
      </div>
    </dialog>
  </>;
}

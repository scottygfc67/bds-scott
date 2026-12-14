"use client";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import styles from "./SiteNavigation.module.css";

const groups = [
  { label:"Services", links:[["What we build","/what-we-build"],["Website design","/small-business-web-design"],["E-commerce","/ecommerce-web-design"],["Custom software","/bespoke-software-development"],["How we work","/how-we-work"]] },
  { label:"Industries", links:[["Explore all industries","/industries"],["Trades","/industries/tradesmen"],["Construction","/industries/construction"],["Aesthetic clinics","/industries/aesthetics"]] },
  { label:"Resources", links:[["All guides & resources","/resources"],["Business grants","/business-grants"],["Website cost calculator","/website-cost-calculator"],["Website cost guide","/guides/website-design-cost"]] },
] as const;

export function SiteNavigation({ mobile=false, visible=true, onNavigate, active }: {mobile?:boolean; visible?:boolean; onNavigate?:()=>void; active?:string}) {
  const [expanded,setExpanded]=useState<string|null>(null);
  const root=useRef<HTMLDivElement>(null);
  const trigger=useRef<HTMLButtonElement|null>(null);
  useEffect(()=>{if(!visible)setExpanded(null);},[visible]);
  useEffect(()=>{
    if(!expanded||mobile)return;
    const outside=(event:PointerEvent)=>{if(!root.current?.contains(event.target as Node))setExpanded(null);};
    const escape=(event:KeyboardEvent)=>{if(event.key==="Escape"){setExpanded(null);trigger.current?.focus();}};
    document.addEventListener("pointerdown",outside);document.addEventListener("keydown",escape);
    return ()=>{document.removeEventListener("pointerdown",outside);document.removeEventListener("keydown",escape);};
  },[expanded,mobile]);
  const close=()=>{setExpanded(null);onNavigate?.();};
  const tabIndex=visible?0:-1;
  function direct(label:string,href:string,key:string){return <Link className={styles.direct} href={href} aria-current={active===key?"page":undefined} tabIndex={tabIndex} onClick={close}>{label}{mobile&&<ArrowRight aria-hidden="true"/>}</Link>;}
  return <div ref={root} className={mobile?styles.mobile:styles.desktop} onBlur={event=>{if(!mobile&&!event.currentTarget.contains(event.relatedTarget as Node|null))setExpanded(null);}}>
    {direct("Work","/work","work")}
    {groups.map(group=><div className={styles.group} key={group.label}>
      <button className={styles.trigger} type="button" aria-expanded={expanded===group.label} tabIndex={tabIndex} onClick={event=>{trigger.current=event.currentTarget;setExpanded(old=>old===group.label?null:group.label);}}>{group.label}<ChevronDown aria-hidden="true"/></button>
      {expanded===group.label&&<div className={styles.links}>{group.links.map(([label,href])=><Link href={href} key={href} onClick={close}>{label}<ArrowRight size={15} aria-hidden="true"/></Link>)}</div>}
    </div>)}
    {direct("Pricing","/pricing","pricing")}
    {direct("Enquire","/start-a-project","start-a-project")}
  </div>;
}

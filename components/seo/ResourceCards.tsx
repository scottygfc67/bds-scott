"use client";
import { ArrowUpRight, CalendarDays, FileText, Globe2, Package, PanelsTopLeft, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { guides } from "@/lib/seo-guides";
import styles from "./ResourceCards.module.css";
const entries=[
 {path:"/guides/website-design-cost",heading:"Website design costs",description:"Understand the factors that influence your project budget.",category:"Guides",Icon:FileText},
 {path:"/pricing",heading:"Website design packages",description:"Compare our standard website development packages.",category:"Tools",Icon:PanelsTopLeft},
 {path:"/website-cost-calculator",heading:"Website cost calculator",description:"Estimate a package based on your requirements.",category:"Tools",Icon:Package},
 {...guides[0],category:"Guides",Icon:Globe2},
 {...guides[1],category:"Guides",Icon:ShoppingBag},
 {path:"/business-grants",heading:"Northern Ireland business grants",description:"Explore selected funding schemes, eligibility criteria and illustrative contributions.",category:"Funding",Icon:CalendarDays},
] as const;
const categories=["All","Guides","Tools","Funding"] as const;
export function ResourceCards() {
  const [selected,setSelected]=useState<(typeof categories)[number]>("All");
  return <section className={styles.section}><div className={styles.wrap}>
    <div className={styles.filters} role="group" aria-label="Filter resources">{categories.map(cat=><button key={cat} type="button" aria-pressed={selected===cat} onClick={()=>setSelected(cat)}>{cat}</button>)}</div>
    <div className={styles.grid}>{entries.map(({path,heading,description,category,Icon},i)=><article hidden={selected!=="All"&&selected!==category} className={styles.card} key={path}><Link href={path} className={styles.link}><div className={styles.art} data-variant={i%3}><Icon size={48} strokeWidth={1.1} aria-hidden="true"/><span aria-hidden="true"/></div><div className={styles.body}><span>{category}</span><h2>{heading}<ArrowUpRight size={19} aria-hidden="true"/></h2><p>{description}</p></div></Link></article>)}</div>
  </div></section>;
}

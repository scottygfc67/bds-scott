"use client";
import { ArrowUpRight, CalendarDays, FileText, Globe2, Package, PanelsTopLeft, ShoppingBag } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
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
const images=["/whatwedo_mockup_1.png","/whatwedo_mockup_2.png","/whatwedo_mockup_3(new).png"];
const categories=["All","Guides","Tools","Funding"] as const;
export function ResourceCards() {
  const [selected,setSelected]=useState<(typeof categories)[number]>("All");
  return <section className={styles.section}><div className={styles.wrap}>
    <div className={styles.filters} role="group" aria-label="Filter resources">{categories.map(cat=><button key={cat} type="button" aria-pressed={selected===cat} onClick={()=>setSelected(cat)}>{cat}</button>)}</div>
    <div className={styles.editorialGrid} data-filtered={selected!=="All"}>{entries.map(({path,heading,description,category,Icon},i)=><article hidden={selected!=="All"&&selected!==category} className={styles.editorialCard} data-featured={i<3} key={path}><Link href={path} className={styles.link}><div className={styles.art} data-variant={i%3}>{i<3?<Image src={images[i]} alt="" fill sizes="(max-width: 700px) 90vw, 340px"/>:<Icon size={28} strokeWidth={1.4} aria-hidden="true"/>}</div><div className={styles.body}><span>{category}</span><h2>{heading}<ArrowUpRight size={19} aria-hidden="true"/></h2><p>{description}</p></div></Link></article>)}</div>
  </div></section>;
}

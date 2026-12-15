"use client";
import { useId,useState,type ReactNode } from "react";
import styles from "./SectionPanels.module.css";
type Panel={label:string;content:ReactNode};
export function SectionPanels({items,label,compare=false}:{items:Panel[];label:string;compare?:boolean}){
 const [selected,setSelected]=useState(0);
 const id=useId();
 return <div className={styles.root+(compare?" "+styles.compare:"")}>
   <div className={styles.controls} role="group" aria-label={label}>
    {items.map((item,i)=><button key={item.label} type="button" aria-pressed={selected===i} aria-controls={id+"-"+i} onClick={()=>setSelected(i)}>{item.label}</button>)}
   </div>
   <div className={styles.panels}>{items.map((item,i)=><div key={item.label} id={id+"-"+i} className={styles.panel} data-active={selected===i?"true":"false"}>{item.content}</div>)}</div>
 </div>;
}

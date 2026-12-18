"use client";

import { ArrowRight, CalendarDays, Check, FileText, MessageSquareText, PanelsTopLeft } from "lucide-react";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { useId, useRef, useState } from "react";
import { processSteps } from "@/lib/landing-content";
import styles from "./ProcessTimeline.module.css";

const icons = [MessageSquareText, FileText, PanelsTopLeft, Check, CalendarDays];
const previews = ["Your project brief", "Your agreed plan", "Your website & admin tools", "Your feedback", "Your live website"] as const;

function CompactTimeline() {
  const [active,setActive] = useState(0);
  const spring = useSpring(0,{stiffness:150,damping:27,mass:.6});
  const reduced = useReducedMotion();
  const id = useId();
  function select(index:number) { setActive(index); if(reduced) spring.jump(index/(processSteps.length-1)); else spring.set(index/(processSteps.length-1)); }
  const short = ["Brief","Scope","Build","Review","Launch"];
  const Icon = icons[active];
  return <div className={styles.workflow}>
    <div className={styles.stageRail} role="group" aria-label="Choose a project stage">
      {processSteps.map((step,index)=><article key={step.number} className={styles.stageRow} data-active={active===index}>
        <button type="button" aria-pressed={active===index} aria-controls={id+"-"+index} onClick={()=>select(index)}><span>{step.number}</span><strong>{step.title}</strong><ArrowRight size={18} aria-hidden="true"/></button>
        <div id={id+"-"+index} hidden={active!==index} className={styles.stageBody}><p>{step.body}</p></div>
      </article>)}
    </div>
    <div className={styles.buildStage}>
      <div className={styles.buildProgress} aria-hidden="true">
        <div className={styles.buildLine}><motion.div style={{scaleX:spring}}/></div>
        {short.map((name,index)=><div key={name} className={styles.buildColumn} data-active={active===index} data-reached={index<=active}>
          <div className={styles.blockStack}>{Array.from({length:index+1},(_,piece)=><span key={piece} style={{animationDelay:(index*35+piece*35)+"ms"}}/>)}</div>
          <strong>{name}</strong><span className={styles.buildStatus}>{index<active?<Check size={14}/>:index===active?"In focus":"—"}</span>
        </div>)}
      </div>
      <div className={styles.buildOutput} aria-live="polite"><Icon size={25} aria-hidden="true"/><div><h3>{previews[active]}</h3><ul>{processSteps[active].bullets.map(bullet=><li key={bullet}><Check size={14} aria-hidden="true"/>{bullet}</li>)}</ul></div></div>
      <div className={styles.buildNav}><button type="button" disabled={active===0} onClick={()=>select(active-1)}>Previous</button><button type="button" disabled={active===processSteps.length-1} onClick={()=>select(active+1)}>Next stage <ArrowRight size={16} aria-hidden="true"/></button></div>
    </div>
  </div>;
}

function ScrollTimeline() {
  const ref=useRef<HTMLDivElement>(null);
  const {scrollYProgress}=useScroll({target:ref,offset:["start 0.65","end 0.65"]});
  const progress=useSpring(scrollYProgress,{stiffness:120,damping:28,mass:.7});
  const marker=useTransform(progress,[0,1],["0%","100%"]);
  const reduced=useReducedMotion();
  const one=useMotionValue(1);
  return <div className={styles.scrollTimeline} ref={ref}>
    <div className={styles.verticalRail} aria-hidden="true"><motion.div style={{scaleY:reduced?one:progress}}/>{!reduced&&<motion.span style={{top:marker}}/>}</div>
    {processSteps.map((step,index)=>{const Icon=icons[index];return <article key={step.number} className={styles.scrollStep}>
      <span className={styles.scrollIndex} aria-hidden="true">{step.number}</span>
      <div className={styles.scrollCopy}><span>{step.label}</span><h3>{step.title}</h3><p>{step.body}</p></div>
      <div className={styles.deliverable}><Icon size={24} aria-hidden="true"/><strong>{previews[index]}</strong><ul>{step.bullets.map(bullet=><li key={bullet}><Check size={14} aria-hidden="true"/>{bullet}</li>)}</ul></div>
    </article>;})}
  </div>;
}
export function ProcessTimeline({ compact = false }: { compact?:boolean }) {return compact?<CompactTimeline/>:<ScrollTimeline/>;}

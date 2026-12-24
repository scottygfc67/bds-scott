"use client";

import { ArrowRight, CalendarDays, Check, Database, FileText, Globe2, Mail, MessageSquareText, Package, PanelsTopLeft, ShoppingBag, Users } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import styles from "./InteractiveSystems.module.css";

const flows = {
  enquiry: { label:"Enquiries", action:"Simulate an enquiry", source:"Enquiry form", Icon:MessageSquareText, input:"Customer requests a quote", results:[{name:"Customer record",result:"Enquiry saved",Icon:Users},{name:"Email",result:"Acknowledgement sent",Icon:Mail},{name:"Team notification",result:"Team notified",Icon:MessageSquareText}] },
  booking: { label:"Bookings", action:"Simulate a booking", source:"Online booking", Icon:CalendarDays, input:"Customer selects an appointment", results:[{name:"Calendar",result:"Appointment added",Icon:CalendarDays},{name:"Payment provider",result:"Payment recorded",Icon:ShoppingBag},{name:"Email",result:"Confirmation sent",Icon:Mail}] },
  content: { label:"Content updates", action:"Simulate an update", source:"Your content", Icon:FileText, input:"You publish an updated service", results:[{name:"Public website",result:"Website updated",Icon:Globe2},{name:"Data store",result:"Record updated",Icon:Database},{name:"Product catalogue",result:"Catalogue synced",Icon:Package}] },
} as const;
type Flow = keyof typeof flows;
export function IntegrationPlayground({ initialFlow = "enquiry", embedded = false }: { initialFlow?: Flow; embedded?: boolean } = {}) {
  const [flow,setFlow] = useState<Flow>(initialFlow);
  const [enabled,setEnabled] = useState<boolean[]>([true,true,true]);
  const [phase,setPhase] = useState<"idle"|"sending"|"complete">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const title = useId();
  const current = flows[flow];
  const SourceIcon = current.Icon;
  useEffect(()=>()=>{if(timer.current!==null)clearTimeout(timer.current);},[]);
  function reset(next: Flow) { if(timer.current!==null) clearTimeout(timer.current); setFlow(next); setEnabled([true,true,true]); setPhase("idle"); }
  function run() { if(timer.current!==null) clearTimeout(timer.current);setPhase("sending");timer.current=setTimeout(()=>{setPhase("complete");timer.current=null;},900); }
  function toggle(index: number) { if(timer.current!==null) clearTimeout(timer.current);setPhase("idle");setEnabled(old=>old.map((value,i)=>i===index?!value:value)); }

  const board = <div className={styles.flowBoard+(embedded?"":" "+styles.orbitBoard)} data-phase={phase}>
    <div className={styles.flowTop}><div className={styles.flowTabs} role="group" aria-label="Choose a workflow">{(Object.keys(flows) as Flow[]).map(key=><button key={key} type="button" aria-pressed={key===flow} onClick={()=>reset(key)}>{flows[key].label}</button>)}</div><span className={styles.flowHint}>Choose what connects</span></div>
    <div className={styles.network+(embedded?"":" "+styles.orbitNetwork)}>
      {embedded ? (
<svg className={styles.wires} viewBox="0 0 900 300" preserveAspectRatio="none" aria-hidden="true">
        <path d="M 175 150 H 450" className={styles.wireBase}/>
        <path d="M 175 150 H 450" className={styles.wirePulse} data-enabled="true"/>
        {[75,150,225].map((y,i)=><g key={y}><path d={`M 450 150 H 620 Q 640 150 640 ${y===150?150:y>150?170:130} V ${y} H 740`} className={styles.wireBase}/><path d={`M 450 150 H 620 Q 640 150 640 ${y===150?150:y>150?170:130} V ${y} H 740`} className={styles.wirePulse} data-enabled={enabled[i]}/></g>)}
      </svg>
      ) : (
        <svg className={styles.wires} viewBox="0 0 1000 330" preserveAspectRatio="none" aria-hidden="true">
          <ellipse cx="500" cy="170" rx="342" ry="132" className={styles.orbitRing}/>
          <ellipse cx="500" cy="170" rx="245" ry="99" className={styles.orbitRing}/>
          <path d="M500 57 V160" className={styles.wireBase}/>
          <path d="M500 57 V160" className={styles.wirePulse} data-enabled={enabled.some(Boolean)}/>
          {["M500 162 C500 218 150 188 150 263","M500 162 V263","M500 162 C500 218 850 188 850 263"].map((d,i)=><g key={d}><path d={d} className={styles.wireBase}/><path d={d} className={styles.wirePulse} data-enabled={enabled[i]}/></g>)}
        </svg>
      )}

      <div className={styles.sourceNode}><div className={styles.nodeIcon}><SourceIcon size={22} aria-hidden="true"/></div><strong>{current.source}</strong><span>{current.input}</span></div>
      <div className={styles.hubNode}><div className={styles.hubIcon}><PanelsTopLeft size={29} aria-hidden="true"/></div><strong>Your management system</strong><span>Built for your business</span></div>
      <div className={styles.outputs}>{current.results.map(({name,result,Icon},i)=><button key={name} type="button" aria-pressed={enabled[i]} className={styles.outputNode} data-enabled={enabled[i]} onClick={()=>toggle(i)}><span className={styles.outputIcon}><Icon size={18} aria-hidden="true"/></span><span><strong>{name}</strong><small>{phase==="complete" && enabled[i] ? result : enabled[i] ? "Connected" : "Not connected"}</small></span><span className={styles.outputCheck}>{enabled[i] && <Check size={14} aria-hidden="true"/>}</span></button>)}</div>
    </div>
    <div className={styles.flowBottom}><button type="button" className={styles.runFlow} onClick={run} disabled={!enabled.some(Boolean)||phase==="sending"}>{phase==="sending"?"Running example…":current.action}<ArrowRight size={17} aria-hidden="true"/></button><p role="status">{phase==="complete"?`Example complete · ${enabled.filter(Boolean).length} connected action${enabled.filter(Boolean).length===1?"":"s"} triggered.`:phase==="sending"?"Passing information through your connected system…":"Switch integrations on or off, then run the example."}</p></div>
    <p className={styles.flowFoot}>Illustrative workflow — no real payments, emails or external services are triggered.</p>
  </div>;
  if (embedded) return board;
  return <section className={styles.flowSection} aria-labelledby={title}><div className={styles.wrap}><header className={styles.demoHeading}><div><p className={styles.kicker}>Connected tools</p><h2 id={title}>Everything works together<span>.</span></h2></div><p>Your website can connect to the tools your business uses. Choose the integrations you need and see what happens when a customer takes action.</p></header>{board}</div></section>;
}

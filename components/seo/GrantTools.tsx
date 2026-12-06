"use client";
import { useState } from "react";
import { ArrowUpRight, Calculator, ClipboardCheck } from "lucide-react";
import { grants, potentialSchemes, illustration, type GrantInputs } from "@/lib/business-grants";
const formatGBP = (value:number)=>new Intl.NumberFormat("en-GB",{style:"currency",currency:"GBP",maximumFractionDigits:2}).format(value);
import styles from "./SeoLanding.module.css";
const defaults:GrantInputs={ni:false,age:"unknown",stage:"unknown",barrier:false,ownership:false,bank:false,project:"website",rural:false,mentoring:false,invest:false};
export function GrantTools(){
 const [v,setV]=useState(defaults);
 const [checked,setChecked]=useState(false);
 const [scheme,setScheme]=useState("go-succeed");
 const [cost,setCost]=useState("1000");
 const change=<K extends keyof GrantInputs,>(key:K,value:GrantInputs[K])=>{setV(old=>({...old,[key]:value}));setChecked(false);};
 const matches=potentialSchemes(v);
 const example=illustration(scheme,Number(cost));
 return <section id="funding-tools" className={styles.section+" "+styles.dark}><div className={styles.wrap}>
 <p className={styles.label}>02 / Explore your options</p><h2 className={styles.sectionTitle}>Check your circumstances<span>.</span></h2><p className={styles.intro}>A first-pass guide only. Your answers stay on this page and are not submitted to Briggs or a funder.</p>
 <div className={styles.fundingGrid}>
 <div className={styles.fundingPanel}><h3><ClipboardCheck aria-hidden="true"/> Funding checker</h3>
 <form className={styles.fundingForm} onSubmit={e=>{e.preventDefault();setChecked(true);}}>
 <label className={styles.option}><input type="checkbox" checked={v.ni} onChange={e=>change("ni",e.target.checked)}/> <span>I live in Northern Ireland</span></label>
 <label className={styles.field}>Your age range<select value={v.age} onChange={e=>change("age",e.target.value)}><option value="unknown">Select an age range</option><option value="18-30">18–30</option><option value="other">Other</option></select></label>
 <label className={styles.field}>Business stage<select value={v.stage} onChange={e=>change("stage",e.target.value)}><option value="unknown">Select a stage</option><option value="early">Pre-revenue / under £500 monthly revenue</option><option value="young">Trading less than 2.5 years (and at least £500 monthly revenue)</option><option value="established">Established (2.5 years or more)</option></select></label>
 <label className={styles.field}>Project<select value={v.project} onChange={e=>change("project",e.target.value)}><option value="website">Business website</option><option value="booking">Website with booking</option><option value="ecommerce">E-commerce website</option><option value="software">Custom business software</option></select></label>
 {([["barrier","Financial barriers to investing in the business"],["ownership","I am the sole or majority owner"],["bank","Business bank account in place"],["rural","Trading rural business"],["mentoring","Receiving Go Succeed mentoring"],["invest","Existing Invest NI client"]] as const).map(([key,label])=><label className={styles.option} key={key}><input type="checkbox" checked={v[key]} onChange={e=>change(key,e.target.checked)}/><span>{label}</span></label>)}
 <button className={styles.button} type="submit">Check possible routes <ArrowUpRight size={18} aria-hidden="true"/></button>
 </form>
 {checked&&<div className={styles.fundingResult} role="status"><strong>{matches.length?"Routes worth exploring":"No ongoing route identified from these answers"}</strong>{matches.map(id=>{const g=grants.find(g=>g.id===id)!;return <p key={id}><a className={styles.textLink} href={g.source} target="_blank" rel="noopener noreferrer">{g.name}</a> — check all criteria directly.</p>})}{v.ni&&v.mentoring&&<p>Go Succeed: previous grant round is closed; ask your mentor about future calls.</p>}{v.ni&&v.rural&&v.project==="ecommerce"&&<p>Rural grant: previous round covered transactional websites; applications are closed.</p>}<p>Not an eligibility decision. Residence, sector, ownership, actual trading age, spend and bank-account rules still need checking. Other support may exist.</p></div>}
 </div>
 <div className={styles.fundingPanel}><h3><Calculator aria-hidden="true"/> Contribution calculator</h3><p>See an illustrative upper limit if your whole project cost were eligible. Closed-round examples are historical only.</p>
 <div className={styles.fundingForm}>
 <label className={styles.field}>Scheme<select value={scheme} onChange={e=>setScheme(e.target.value)}><option value="go-succeed">Go Succeed — previous round (50%)</option><option value="rural">Rural grant — previous round (50%)</option><option value="swef-start">SWEF start-up — up to £500</option><option value="swef-business">SWEF business — up to £2,000</option></select></label>
 <label className={styles.field}>Eligible project cost (£)<input type="number" min="1" step="0.01" value={cost} onChange={e=>setCost(e.target.value)}/></label>
 </div>
 {example?<div className={styles.fundingEstimate} aria-live="polite"><span>Illustrative maximum contribution</span><strong>{formatGBP(example.amount)}</strong><span>Remaining project cost</span><strong>{formatGBP(example.contribution)}</strong><small>{scheme==="go-succeed"||scheme==="rural"?"Historical terms only — not an available award.":"Maximum illustration only — awards are assessed individually."}</small></div>:<p role="status">Enter a positive cost within the selected scheme’s published project limits.</p>}
 <p>Actual funding can be lower or zero. VAT treatment, excluded expenses, match funding and reimbursement rules can affect the real amount. Do not commit expenditure before checking the official terms.</p>
 </div></div></div></section>;
}

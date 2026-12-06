"use client";
import { ArrowUpRight, Circle } from "lucide-react";
import { useState } from "react";
import styles from "./SeoLanding.module.css";
const initial = { name: "Your Business", headline: "Good work. Great service.", description: "Tell your customers what makes your business different.", service: "Our main service", price: "£75" };
export function WebsiteAdminDemo({ dark = false }: { dark?: boolean } = {}) {
  const [draft, setDraft] = useState(initial);
  const [published, setPublished] = useState(initial);
  const [status, setStatus] = useState("");
  const dirty = Object.keys(initial).some(key => draft[key as keyof typeof initial] !== published[key as keyof typeof initial]);
  function change(key: keyof typeof initial, value: string) { setDraft(old => ({ ...old, [key]: value })); setStatus(""); }
  return <section className={styles.section+(dark?" "+styles.dark:"")} aria-labelledby="demo-title"><div className={styles.wrap}>
    <p className={styles.label}>Behind the website / interactive demo</p>
    <h2 id="demo-title" className={styles.sectionTitle}>Your website. <br/>Your control<span>.</span></h2>
    <p className={styles.intro}>Edit the sample content in the admin panel, then publish it to see the website update. No code required.</p>
    <div className={styles.demoGrid} style={{marginTop:32}}>
      <div className={styles.demoPanel}>
        <div className={styles.demoBar}><span>01 / ADMIN PANEL</span><span>{dirty ? "Draft changes" : "Up to date"}</span></div>
        <form className={styles.demoForm} onSubmit={e=>{e.preventDefault();setPublished({...draft});setStatus("Changes published to the demo website.");}}>
          <label className={styles.field}>Business name<input required maxLength={40} value={draft.name} onChange={e=>change("name",e.target.value)}/></label>
          <label className={styles.field}>Homepage headline<input required maxLength={72} value={draft.headline} onChange={e=>change("headline",e.target.value)}/></label>
          <label className={styles.field}>Introduction<textarea maxLength={180} value={draft.description} onChange={e=>change("description",e.target.value)}/></label>
          <label className={styles.field}>Featured service<input maxLength={60} value={draft.service} onChange={e=>change("service",e.target.value)}/></label>
          <label className={styles.field}>Displayed price<input maxLength={18} value={draft.price} onChange={e=>change("price",e.target.value)}/></label>
          <div className={styles.actions}><button className={styles.button} type="submit">Publish changes <ArrowUpRight aria-hidden="true" size={20}/></button><button className={styles.reset} type="button" onClick={()=>{setDraft(initial);setPublished(initial);setStatus("Demo reset.");}}>Reset demo</button></div>
          <p role="status" className={styles.note}>{status}</p>
        </form>
      </div>
      <div className={styles.demoPanel} aria-label="Published example website">
        <div className={styles.demoBar}><span>02 / PUBLIC WEBSITE</span><span className={styles.demoStatus}><Circle aria-hidden="true" size={8} fill="currentColor"/> Preview</span></div>
        <div className={styles.preview}><div className={styles.previewBrand}>{published.name}</div><div className={styles.previewHero}><h3>{published.headline}</h3><p>{published.description}</p></div><div className={styles.previewService}><strong>{published.service}</strong><span>{published.price}</span></div></div>
      </div>
    </div>
    <p className={styles.note}>Illustrative, local-only demo. Changes are not stored or sent anywhere. Actual admin features depend on the agreed project scope.</p>
  </div></section>;
}

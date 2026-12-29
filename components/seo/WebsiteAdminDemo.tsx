"use client";

import { ArrowRight, CalendarDays, Check, FileText, Globe2, PanelsTopLeft, ShoppingBag } from "lucide-react";
import { useId, useState } from "react";
import styles from "./InteractiveSystems.module.css";

export type DemoKind = "website" | "booking" | "shop";
const examples = {
  website: { label: "Service business", name: "Northridge Studio", headline: "Better spaces. Better living.", description: "Thoughtful design for the places we call home.", item: "Design consultation", price: "75", enabled: true, action: "Request a quote", inactive: "Enquiries paused", field: "Featured service", control: "Accept enquiries", Icon: FileText },
  booking: { label: "Bookings", name: "Forma Studio", headline: "Make time for yourself.", description: "Personal treatments, designed around you.", item: "Signature treatment", price: "45", enabled: true, action: "Book a treatment", inactive: "Bookings paused", field: "Treatment name", control: "Accept bookings", Icon: CalendarDays },
  shop: { label: "Online shop", name: "Field Supply", headline: "Made for the everyday.", description: "Considered essentials, built to last.", item: "Everyday carry bag", price: "60", enabled: true, action: "Add to basket", inactive: "Out of stock", field: "Product name", control: "Product in stock", Icon: ShoppingBag },
} as const;
type Draft = { name: string; headline: string; description: string; item: string; price: string; enabled: boolean };
function initial(kind: DemoKind): Draft {
  const { name, headline, description, item, price, enabled } = examples[kind];
  return { name, headline, description, item, price, enabled };
}

export function WebsiteAdminDemo({ dark = false, initialKind = "website", neutral = false, studio = false }: { dark?: boolean; initialKind?: DemoKind; neutral?: boolean; studio?: boolean } = {}) {
  const [kind, setKind] = useState<DemoKind>(initialKind);
  const [draft, setDraft] = useState<Draft>(() => initial(initialKind));
  const [published, setPublished] = useState<Draft>(() => initial(initialKind));
  const [mode, setMode] = useState<"preview" | "published">("preview");
  const [mobilePanel, setMobilePanel] = useState<"editor" | "website">("editor");
  const [status, setStatus] = useState("");
  const title = useId();
  const config = examples[kind];
  const dirty = JSON.stringify(draft) !== JSON.stringify(published);
  const shown = mode === "preview" ? draft : published;
  const Icon = config.Icon;
  const price = shown.price === "" ? "Price on enquiry" : new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP", maximumFractionDigits: 2 }).format(Number(shown.price) || 0);
  function change<K extends keyof Draft>(key: K, value: Draft[K]) { setDraft(old => ({ ...old, [key]: value })); setMode("preview"); setStatus(""); }
  function choose(next: DemoKind) { setKind(next); setDraft(initial(next)); setPublished(initial(next)); setMode("preview"); setStatus(""); setMobilePanel("editor"); }

  return <section id="website-admin-demo" className={styles.demoSection + (dark ? " " + styles.demoDark : "") + (neutral ? " " + styles.demoPaper : "") + (studio ? " " + styles.demoStudio : "")} aria-labelledby={title}>
    <div className={styles.wrap}>
      <header className={styles.demoHeading}>
        <div><p className={styles.kicker}>Your management system</p><h2 id={title}>Your website. Your control<span>.</span></h2></div>
        <p>{studio ? "Edit your content and see your customer-facing website update." : "We build the tools behind your website around your business. Try changing something below and watch your customer-facing website respond."}</p>
      </header>
      <div className={styles.exampleSelect} role="group" aria-label="Choose an example business">
        {(Object.keys(examples) as DemoKind[]).map(key => { const ExampleIcon = examples[key].Icon; return <button key={key} type="button" aria-pressed={kind===key} onClick={()=>choose(key)}><ExampleIcon size={17} aria-hidden="true"/>{examples[key].label}</button>; })}
      </div>
      {studio && <div className={styles.mobilePanels} role="group" aria-label="Management demo view">
        <button type="button" aria-pressed={mobilePanel==="editor"} onClick={()=>setMobilePanel("editor")}><PanelsTopLeft size={16} aria-hidden="true"/> Edit website</button>
        <button type="button" aria-pressed={mobilePanel==="website"} onClick={()=>{setMobilePanel("website");setMode("preview");}}><Globe2 size={16} aria-hidden="true"/> Preview website</button>
      </div>}
      <div className={styles.demoStage} data-mobile-panel={studio ? mobilePanel : undefined}>
        <div className={styles.adminWindow}>
          <div className={styles.windowBar}><span><PanelsTopLeft size={16} aria-hidden="true"/> Your admin dashboard</span><span className={styles.state}><i/>{dirty ? "Unpublished" : "Up to date"}</span></div>
          <form className={styles.editor} onSubmit={event=>{event.preventDefault();setPublished({...draft});setMode("published");setStatus("Published to the example website.");if(studio)setMobilePanel("website");}}>
            <div className={styles.editorTitle}><Icon size={20} aria-hidden="true"/><div><strong>Website content</strong><small>Edit the details your customers see.</small></div></div>
            <label>Homepage headline<input value={draft.headline} required maxLength={65} onChange={e=>change("headline",e.target.value)}/></label>
            <div className={styles.editorRow}><label>{config.field}<input value={draft.item} maxLength={40} onChange={e=>change("item",e.target.value)}/></label><label>Price (£)<input type="number" min="0" max="100000" step="0.01" value={draft.price} onChange={e=>change("price",e.target.value)}/></label></div>
            <label className={styles.toggleLabel}><span>{config.control}</span><input type="checkbox" checked={draft.enabled} onChange={e=>change("enabled",e.target.checked)}/><span className={styles.switchTrack} aria-hidden="true"/></label>
            <details className={styles.moreFields}><summary>More content fields</summary><label>Business name<input value={draft.name} maxLength={40} onChange={e=>change("name",e.target.value)}/></label><label>Introduction<input value={draft.description} maxLength={100} onChange={e=>change("description",e.target.value)}/></label></details>
            <div className={styles.editorActions}><button type="submit" className={styles.publish}>Publish changes <ArrowRight size={17} aria-hidden="true"/></button><button type="button" className={styles.reset} onClick={()=>{choose(kind);setStatus("Demo reset.");}}>Reset</button></div>
          </form>
          {studio && <button type="button" className={styles.mobileSummary} onClick={()=>{setMobilePanel("website");setMode("preview");}}><span><small>Live website preview</small><strong>{draft.headline || "Your headline"}</strong></span><ArrowRight size={17} aria-hidden="true"/></button>}
        </div>
        <div className={styles.connector} aria-hidden="true"><span/><div><ArrowRight size={18}/></div><span/></div>
        <div className={styles.websiteWindow}>
          <div className={styles.windowBar}><span><Globe2 size={16} aria-hidden="true"/> Customer-facing website</span><div className={styles.previewSelect} role="group" aria-label="Website view"><button type="button" aria-pressed={mode==="preview"} onClick={()=>setMode("preview")}>Live preview</button><button type="button" aria-pressed={mode==="published"} onClick={()=>setMode("published")}>Published</button></div></div>
          <div className={styles.sampleSite}>
            <div className={styles.sampleNav}><strong>{shown.name || "Your business"}</strong><span>Home&nbsp; &nbsp; {kind==="shop"?"Shop":"Services"}</span></div>
            <div className={styles.sampleHero}><div className={styles.sampleShape} aria-hidden="true"/><div className={styles.sampleCopy}><h3>{shown.headline || "Your headline"}</h3><p>{shown.description}</p></div></div>
            <div className={styles.sampleOffer}><div><span>{kind==="shop"?"Featured product":"Featured service"}</span><strong>{shown.item || "Your offer"}</strong><b>{price}</b></div><span className={styles.sampleButton} data-enabled={shown.enabled}>{shown.enabled ? config.action : config.inactive}{shown.enabled && <ArrowRight size={14} aria-hidden="true"/>}</span></div>
            <div className={styles.sampleFooter}>Example website preview</div>
          </div>
        </div>
      </div>
      <div className={styles.demoBottom}><p role="status" aria-live="polite">{status ? <><Check size={16} aria-hidden="true"/>{status}</> : mode==="preview" ? "Live preview reflects your edits immediately." : dirty ? "Publish your edits to update this view." : "You're viewing the published example."}</p><small>{studio ? "Example only. No data is saved or sent." : "Interactive illustration only. No data is saved or sent. The actual dashboard is built around your agreed requirements."}</small></div>
    </div>
  </section>;
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, RotateCcw } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { caseStudyPath, portfolioProjects, type PortfolioProject } from "@/lib/portfolio";
import { links } from "@/lib/landing-content";
import styles from "./PortfolioShowcase.module.css";

type Demo = {
  title: string;
  section: string;
  nav: string[];
  item: string;
  field: string;
  initial: string;
  options?: string[];
  price?: boolean;
  summary: string;
};

const demos: Record<string, Demo> = {
  lustra: { title: "Treatment management", section: "Treatments", nav: ["Skincare", "Results", "Content"], item: "Skin consultation", field: "Price (£)", initial: "45", price: true, summary: "Website & bespoke management system" },
  arbworx: { title: "Course scheduling", section: "Courses", nav: ["Applications", "Content", "Media"], item: "Example chainsaw course", field: "Course date", initial: "12 Feb", options: ["12 Feb", "19 Feb", "26 Feb"], summary: "Training website & course management" },
  schoolofthought: { title: "Timetable management", section: "Timetable", nav: ["Learning areas", "Services", "News"], item: "Example learning session", field: "Session time", initial: "Mon · 10:00", options: ["Mon · 10:00", "Wed · 11:00", "Fri · 13:00"], summary: "Education website & administration system" },
  dbm: { title: "Gig management", section: "Performances", nav: ["Music", "Content", "Campaigns"], item: "Example live performance", field: "Venue", initial: "Belfast", options: ["Belfast", "Dublin", "Galway"], summary: "Artist website & event management" },
};

const order = ["lustra", "arbworx", "schoolofthought", "dbm"];
const projects = order.map((slug) => portfolioProjects.find((project) => project.slug === slug)).filter((project): project is PortfolioProject => Boolean(project));

function DemoStage({ project, demo }: { project: PortfolioProject; demo: Demo }) {
  const [draft, setDraft] = useState(demo.initial);
  const [published, setPublished] = useState(demo.initial);
  const [revision, setRevision] = useState(0);
  const [path, setPath] = useState("");
  const stageRef = useRef<HTMLDivElement>(null);
  const sourceRef = useRef<HTMLSpanElement>(null);
  const targetRef = useRef<HTMLSpanElement>(null);
  const reduceMotion = useReducedMotion();
  const display = demo.price ? `£${published}` : published;
  const changed = draft !== published;

  useEffect(() => {
    const stage = stageRef.current;
    const source = sourceRef.current;
    const target = targetRef.current;
    if (!stage || !source || !target) return;
    const measure = () => {
      const root = stage.getBoundingClientRect();
      const a = source.getBoundingClientRect();
      const b = target.getBoundingClientRect();
      const x1 = a.left + a.width / 2 - root.left;
      const y1 = a.top + a.height / 2 - root.top;
      const x2 = b.left + b.width / 2 - root.left;
      const y2 = b.top + b.height / 2 - root.top;
      // Connect the facing edges only, so the line cannot cross either card or its status.
      const middle = (x1 + x2) / 2;
      setPath(`M ${x1} ${y1} C ${middle} ${y1}, ${middle} ${y2}, ${x2} ${y2}`);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(stage);
    observer.observe(source);
    observer.observe(target);
    if (source.parentElement) observer.observe(source.parentElement);
    if (target.parentElement) observer.observe(target.parentElement);
    window.addEventListener("resize", measure);
    return () => { observer.disconnect(); window.removeEventListener("resize", measure); };
  }, [published]);

  function publish(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (demo.price && (draft.trim() === "" || !Number.isFinite(Number(draft)) || Number(draft) < 0 || Number(draft) > 9999)) return;
    setPublished(demo.price ? String(Number(draft)) : draft);
    setRevision((value) => value + 1);
  }

  function reset() { setDraft(demo.initial); setPublished(demo.initial); setRevision(0); }

  return (
    <motion.div className={styles.stage} ref={stageRef} initial={reduceMotion ? false : { opacity: 0, y: 7 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduceMotion ? 0 : .35, ease: [0.22, 1, 0.36, 1] }}>
      <div className={styles.devices}>
        <div className={styles.desktop} data-device-frame="desktop">
          <div className={styles.browserBar} aria-hidden="true"><span className={styles.browserDots}><i/><i/><i/></span><span className={styles.address}>{new URL(project.url).hostname.replace(/^www\./, "")}</span><span className={styles.browserEnd}/></div>
          <div className={styles.desktopScreen}><Image src={project.desktopImage} alt={`${project.name} — actual desktop website`} fill sizes="(max-width: 760px) 78vw, (max-width: 1100px) 53vw, 47vw" /></div>
          <div className={styles.publicUpdate}>
            <div className={styles.publicText}><span>Example website update</span><strong>{demo.item}</strong></div>
            <motion.span key={revision} className={styles.publicValue} data-published={revision > 0} initial={reduceMotion || !revision ? false : { scale: .94 }} animate={{ scale: 1 }} transition={{ duration: .25 }}><span>{display}</span></motion.span>
            <span className={styles.targetAnchor} ref={targetRef} aria-hidden="true"/>
          </div>
        </div>
        <div className={styles.phone} data-device-frame="mobile">
          <div className={styles.phoneScreen}><Image src={project.mobileImage} alt={`${project.name} — actual mobile website`} fill sizes="(max-width: 760px) 23vw, 12vw" /></div>
          <div className={styles.phoneUpdate}><span>{demo.item}</span><strong data-published={revision > 0}>{display}</strong></div>
        </div>
      </div>
      <div className={styles.demoSide}>
        <div className={styles.admin}>
          <div className={styles.adminHeader}><strong>{project.name}</strong><span>Admin demo</span></div>
          <div className={styles.adminBody}>
            <div className={styles.adminNav} aria-hidden="true"><strong>{demo.section}</strong>{demo.nav.map((item) => <span key={item}>{item}</span>)}</div>
            <form className={styles.adminForm} onSubmit={publish}>
              <h3>{demo.title}</h3>
              <p>Try an update to the example website.</p>
              <div className={styles.formFields}>
                <div className={styles.itemField}><span>{demo.section === "Treatments" ? "Treatment" : "Item"}</span><strong>{demo.item}</strong></div>
                <label className={styles.inputField}><span>{demo.field}</span>{demo.price ? <input type="number" min="0" max="9999" step="1" required value={draft} onChange={(event) => setDraft(event.target.value)} aria-label={demo.field}/> : <select value={draft} onChange={(event) => setDraft(event.target.value)} aria-label={demo.field}>{demo.options?.map((option) => <option key={option}>{option}</option>)}</select>}</label>
              </div>
              <div className={styles.formActions}><button type="submit" className={styles.publish}>Publish change <ArrowUpRight size={14} aria-hidden="true"/></button><button type="button" className={styles.reset} aria-label="Reset demo" title="Reset demo" onClick={reset} disabled={!revision && !changed}><RotateCcw size={15} aria-hidden="true"/></button></div>
            </form>
          </div>
          <span ref={sourceRef} className={styles.sourceAnchor} data-published={revision > 0} aria-hidden="true"/>
        </div>
        <div className={styles.status} data-published={revision > 0} role="status" aria-live="polite">{revision > 0 ? <><Check size={15} aria-hidden="true"/> Website preview updated</> : <><span className={styles.statusDot}/> Changes appear on both previews</>}</div>
      </div>
      {path && <svg className={styles.connector} aria-hidden="true" width="100%" height="100%"><path d={path} className={styles.connectorBase}/>{revision > 0 && <path key={revision} d={path} pathLength="1" className={styles.connectorPulse}/>}</svg>}
    </motion.div>
  );
}

export function PortfolioShowcase() {
  const [active, setActive] = useState(0);
  const project = projects[active];
  const demo = demos[project.slug];
  function step(delta: number) { setActive((index) => (index + delta + projects.length) % projects.length); }
  return (
    <section id="work" className={styles.section} aria-labelledby="selected-work-heading">
      <div className={styles.inner}>
        <div className={styles.heading}><div><span className={styles.eyebrow}>Selected work</span><h2 id="selected-work-heading">Built for real businesses.</h2></div><Link href={links.work} className={styles.allWork}>View all work <ArrowUpRight size={19} aria-hidden="true"/></Link></div>
        <div className={styles.projectNav} role="group" aria-label="Select a project">{projects.map((entry, index) => <button type="button" key={entry.slug} aria-pressed={active === index} onClick={() => setActive(index)}>{entry.name}</button>)}</div>
        <DemoStage key={project.slug} project={project} demo={demo}/>
        <div className={styles.caption}>
          <div className={styles.projectInfo}><h3>{project.name}</h3><p>{demo.summary}</p></div>
          <div className={styles.projectActions}><a href={project.url} target="_blank" rel="noopener noreferrer" className={styles.liveLink}>Live website <ArrowUpRight size={15} aria-hidden="true"/></a><Link href={caseStudyPath(project)} className={styles.explore}>Explore project <ArrowUpRight size={19} aria-hidden="true"/></Link></div>
          <div className={styles.pagination} aria-label="Project navigation"><button type="button" onClick={() => step(-1)} aria-label="Previous project"><ArrowLeft size={23} aria-hidden="true"/></button><span aria-live="polite">{String(active + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}</span><button type="button" onClick={() => step(1)} aria-label="Next project"><ArrowRight size={23} aria-hidden="true"/></button></div>
        </div>
      </div>
    </section>
  );
}

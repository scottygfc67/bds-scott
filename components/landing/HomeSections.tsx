"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MessagesSquare, ClipboardList, PanelsTopLeft, Rocket, Clock3, Video } from "lucide-react";
import { DISCOVERY_CALL_URL } from "@/lib/site";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll } from "motion/react";
import { portfolioProjects, caseStudyPath } from "@/lib/portfolio";
import s from "./HomeSections.module.css";

const examples = [
  {slug:"arbworx", title:"Built around your work", body:"ArbWorx turns signed applications into course registers.", image:"/work/arbworx-admin-courses.jpg"},
  {slug:"lustra", title:"Changes you control", body:"Lustra updates prices on the website from one dashboard.", image:"/work/lustra-treatments.jpg"},
  {slug:"dbm", title:"Less repeat admin", body:"David schedules a run of gigs at once and can edit any date.", image:"/work/dbm-desktop.jpg"},
];

export function WhyBriggs() {
  return <section className={s.why} aria-labelledby="why-briggs">
    <div className={s.frame}>
      <h2 id="why-briggs">Why Briggs<span>.</span></h2>
      <div className={s.cards}>
        {examples.map(({slug,title,body,image})=>{
          const project=portfolioProjects.find(p=>p.slug===slug);
          if(!project) return null;
          return <Link key={slug} href={caseStudyPath(project)} className={s.card}>
            <div className={s.shot}><Image src={image} width={1440} height={900} alt="" sizes="(max-width:760px) 28vw, 30vw"/></div>
            <div><h3>{title}</h3><p>{body}</p>
              <span>{project.name} <ArrowUpRight size={16} aria-hidden="true"/></span>
            </div>
          </Link>;
        })}
      </div>
    </div>
  </section>;
}

const stages = [
  {id:"discovery", Icon:MessagesSquare, title:"Discovery", copy:"Show us how customers find you, ask questions and place orders. We’ll agree what the website needs to do."},
  {id:"plan", Icon:ClipboardList, title:"Project plan", copy:"We map out the pages, features and milestones. You’ll know the cost and launch date before we start."},
  {id:"design", Icon:PanelsTopLeft, title:"Design & build", copy:"Try the first designs on your phone and desktop. Share feedback directly with the people building your site."},
  {id:"launch", Icon:Rocket, title:"Launch & handover", copy:"We test the site, connect your domain and go live. Then we walk you through everyday updates."},
];

export function ProjectTimeline(){
  const rail = useRef<HTMLOListElement>(null);
  const reduced = useReducedMotion();
  const {scrollYProgress} = useScroll({target:rail,offset:["start 65%","end 65%"]});
  return <section className={s.process} id="how-we-work" aria-labelledby="timeline-heading">
    <div className={s.timeline}>
      <header className={s.timelineIntro}>
        <span><Rocket size={15} aria-hidden="true"/> How we work</span>
        <h2 id="timeline-heading">From first call to launch</h2>
        <p>Here’s when you’ll see the first designs, give feedback and take control of your new website.</p>
      </header>
      <ol className={s.track} ref={rail}>
        {stages.map(({id,Icon,title,copy},index)=><li key={id}>
          {index===0 && <span aria-hidden="true" className={s.line}>
            <motion.span style={{scaleY:reduced?1:scrollYProgress}}/>
          </span>}
          <motion.span className={s.node} aria-hidden="true" initial={reduced?false:{opacity:0,scale:0.8}}
            whileInView={{opacity:1, scale:1}} viewport={{margin:"0px 0px -20% 0px",once:true}}
            transition={{duration:reduced?0:0.35}}>
            <Icon strokeWidth={1.65}/>
          </motion.span>
          <div className={s.copy}><h3>{title}</h3><p>{copy}</p></div>
          <div className={s.photo}><div><Image src={"/process-"+id+".webp"} alt="" fill sizes="(max-width:640px) 72vw, 320px"/></div></div>
        </li>)}
      </ol>
    </div>
  </section>;
}

const calendar = new URL(DISCOVERY_CALL_URL);
calendar.searchParams.set("hide_event_type_details","1");
calendar.searchParams.set("primary_color","6433c7");
calendar.searchParams.set("text_color","181818");

export function BookCall(){
  return <section id="project-form" className={s.booking} aria-labelledby="call-heading">
    <div className={s.frame}>
      <div className={s.host}>
        <div className={s.portrait}><Image src="/scott-briggs.webp" alt="Scott Briggs" fill sizes="(max-width:760px) 144px, 42vw"/></div>
        <div><strong>Scott Briggs</strong><span>Briggs Digital Solutions</span></div>
      </div>
      <div className={s.schedule}>
        <div className={s.intro}>
          <h2 id="call-heading">Book a call<span>.</span></h2>
          <p>Pick a time to talk through your project with Scott.</p>
          <p className={s.compact}>Scott Briggs · 30-minute video call</p>
        </div>
        <div className={s.cardShell}>
          <div className={s.meta}><Clock3 size={16}/> 30 minutes <Video size={18}/> Video call</div>
          <iframe loading="lazy" title="Select a date and time for a discovery call with Scott Briggs" src={calendar.href} referrerPolicy="strict-origin-when-cross-origin"/>
        </div>
        <div className={s.options}>
          <Link href="/start-a-project#project-form">Send an enquiry</Link>
          <a href={DISCOVERY_CALL_URL} target="_blank" rel="noopener noreferrer">Open Calendly <ArrowUpRight size={15}/></a>
        </div>
      </div>
    </div>
  </section>;
}

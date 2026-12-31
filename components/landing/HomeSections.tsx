"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MessagesSquare, ClipboardList, PanelsTopLeft, Rocket, Clock3, Video } from "lucide-react";
import { DISCOVERY_CALL_URL } from "@/lib/site";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll } from "motion/react";
import s from "./HomeSections.module.css";

const reasons = [
  {short: "We build custom software, from bookings to automated workflows.", title: "More than web designers.", body: "We’re software engineers too. From bespoke booking systems to automated workflows, we can build what your business actually needs."},
  {short: "We design for your customers and goals. No recycled templates.", title: "Built from scratch.", body: "Every website is designed and developed around your business, your customers and your goals. No recycled templates."},
  {short: "We’ve run our own online stores, from finding customers to fulfilling orders.", title: "A business owner’s perspective.", body: "We’ve built and run our own ecommerce businesses. We understand the challenges of attracting customers, converting sales and managing orders firsthand."},
  {short: "Add payments, customer portals or automation when you need them.", title: "Built to grow with you.", body: "Start with what you need today. Add online payments, new services, customer portals and automation as your business grows."},
];

const arrows = [
  "M3 6 Q31 6 57 27 M44 26 L58 28 L53 16",
  "M2 8 C26 -8 20 35 56 23 M44 19 L57 23 L49 32",
  "M2 27 C14 -7 25 47 57 8 M45 10 L58 7 L55 20",
  "M3 30 Q39 34 56 4 M44 8 L57 3 L56 17",
];

export function WhyBriggs() {
  const reduced = useReducedMotion();
  return <section className={s.why} id="why-briggs" aria-labelledby="why-title">
    <div className={s.frame}>
      <header>
        <p>Why Briggs<span>.</span></p>
        <h2 id="why-title">Web designers who think like <span>business owners.</span></h2>
      </header>
      <div className={s.benefits}>
        <div className={s.monogram}>
          <Image src="/briggs-monogram-3d.webp" width={1200} height={800} alt="" sizes="(max-width: 760px) 48vw, 38vw"/>
        </div>
        {reasons.map(({title,body,short}, index) => (
          <motion.div key={title} className={s.reason} initial={false}
            whileInView={reduced ? undefined : {y:[10,0], opacity:[0.5,1]}}
            viewport={{once:true}} transition={{duration:0.45,delay:index*0.09}}>
            <h3>{title}</h3>
            <p>{body}</p><p className={s.brief}>{short}</p>
            <svg viewBox="0 0 60 36" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
              <motion.path d={arrows[index]} initial={false}
                whileInView={reduced ? undefined : {pathLength:[0,1]}}
                viewport={{once:true}} transition={{duration:0.55,delay:index*0.09}}/>
            </svg>
          </motion.div>
        ))}
      </div>
      <a className={s.talk} href="#project-form">Talk to Scott <ArrowUpRight size={19} aria-hidden="true" /></a>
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
          <div className={s.photo}><div><Image src={"/process-"+id+".webp"} alt="" fill sizes="(max-width:640px) 78vw, (max-width: 1680px) 34vw, 520px"/></div></div>
        </li>)}
      </ol>
    </div>
  </section>;
}

const calendar = new URL(DISCOVERY_CALL_URL);
calendar.searchParams.set("hide_event_type_details","1");
calendar.searchParams.set("primary_color","6433c7");
calendar.searchParams.set("background_color","f7f7f2");
calendar.searchParams.set("text_color","181818");

export function BookCall(){
  return <section id="project-form" className={s.booking} aria-labelledby="call-heading">
    <div className={s.frame}>
      <div className={s.host}>
        <Image src="/briggs-vertical.svg" width={1000} height={1120} alt="Briggs Digital Solutions" unoptimized />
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

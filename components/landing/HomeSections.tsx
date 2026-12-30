import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CalendarDays, Clock3, Video, MapPin } from "lucide-react";
import { DiscoveryCallLink } from "@/components/booking/DiscoveryBooking";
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
  ["Discovery","Tell us what your customers need and what takes up your time."],
  ["Project plan","We agree the scope, cost and launch date before work starts."],
  ["Design & build","Review a working preview and give feedback directly to the team."],
  ["Launch & handover","We run final checks, go live and show you how to make updates."],
];

export function ProjectTimeline(){
  return <section className={s.process} id="how-we-work" aria-labelledby="timeline-heading">
    <div className={s.frame}>
      <h2 id="timeline-heading">How we work<span>.</span></h2>
      <ol className={s.track}>
        {stages.map(([title,copy],i)=><li key={title}>
          <span className={s.node} aria-hidden="true">0{i+1}</span>
          <div><h3>{title}</h3><p>{copy}</p></div>
        </li>)}
      </ol>
    </div>
  </section>;
}

export function BookCall(){
  return <section id="project-form" className={s.booking} aria-labelledby="call-heading">
    <div className={s.frame}>
      <div className={s.city}>
        <Image src="/hero.png" alt="" fill sizes="(max-width:760px) 95vw, 44vw"/>
        <span><MapPin size={17} aria-hidden="true"/> Belfast, Northern Ireland</span>
      </div>
      <div className={s.schedule}>
        <h2 id="call-heading">Book a call<span>.</span></h2>
        <p>Talk through your idea with Scott Briggs and work out what to build first.</p>
        <div className={s.event}>
          <CalendarDays aria-hidden="true"/>
          <div><h3>Discovery call</h3>
            <div className={s.meta}><Clock3 size={16}/> 30 minutes <Video size={17}/> Video call</div>
          </div>
        </div>
        <DiscoveryCallLink className={s.book}>Choose a time <ArrowUpRight/></DiscoveryCallLink>
        <Link className={s.enquire} href="/start-a-project#project-form">Send an enquiry instead <ArrowUpRight size={17}/></Link>
      </div>
    </div>
  </section>;
}

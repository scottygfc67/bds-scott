"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ShoppingBag, Play } from "lucide-react";
import { featuredProject, otherProjects, caseStudyPath } from "@/lib/portfolio";
import { offers } from "@/lib/offers";
import s from "./Studio.module.css";

const projects = [featuredProject,...otherProjects];
const captions:Record<string,string> = {
  lustra:"Clinic website & treatment management",
  arbworx:"Training website & course applications",
  schoolofthought:"Education website & school management",
  dbm:"Artist website & gig management",
};

export function SelectedWork(){
  const [active,setActive] = useState(0);
  return <section id="work" className={s.paper} aria-labelledby="work-title">
    <div className={s.inner}>
      <div className={s.heading}>
        <h2 id="work-title">Selected work<span>.</span></h2>
        <Link href="/work">View all work <ArrowUpRight size={19}/></Link>
      </div>
      <div className={s.gallery}>
        {projects.map((p,i)=><article key={p.slug} data-open={active===i} className={s.panel}
          onPointerEnter={e=>{if(e.pointerType==="mouse")setActive(i)}}
          onFocus={()=>setActive(i)}>
          <Image src={p.desktopImage} alt="" fill sizes="(max-width:760px) 100vw, 62vw"/>
          <button type="button" aria-expanded={active===i} aria-controls={"detail-"+p.slug}
            onClick={()=>setActive(i)} aria-label={"Preview "+p.name}>
            <span>{p.name}</span>
          </button>
          <Link id={"detail-"+p.slug} href={caseStudyPath(p)} tabIndex={active===i?0:-1}
            aria-hidden={active!==i} aria-label={"Explore "+p.name+" case study"}>
            <div><h3>{p.name}</h3><p>{captions[p.slug]??p.headline}</p></div>
            <ArrowUpRight aria-hidden="true"/>
          </Link>
        </article>)}
      </div>
    </div>
  </section>
}

export function ServiceArt({index}:{index:number}){
  return <div className={s.art} data-art={index} aria-hidden="true">
    {index===0?<Image src={featuredProject.desktopImage} width={1440} height={900} alt="" sizes="40vw"/>:
    index===1?<Image src="/briggs-wordmark-light.png" alt="" width={1436} height={396} sizes="30vw"/>:
    <div className={s.shop}>
      <div className={s.product}>B<span>.</span></div>
      {index===3&&<Play fill="white" className={s.play}/>}
      <div><ShoppingBag size={17}/>{index===2?"Add to bag":"Shop now"}</div>
    </div>}
  </div>
}

export function StudioServices(){
  const [active,setActive]=useState(0);
  return <section id="what-we-build" className={s.dark} aria-labelledby="service-title">
    <div className={s.inner}>
      <div className={s.heading}><h2 id="service-title">What we do<span>.</span></h2>
        <Link href="/what-we-build">All services <ArrowUpRight size={19}/></Link>
      </div>
      <div className={s.services}>
        <div className={s.preview} aria-hidden="true">
          {offers.map((o,i)=><div data-current={active===i} key={o.href}><ServiceArt index={i}/></div>)}
        </div>
        <div>{offers.map((o,i)=><Link key={o.href} href={o.href} className={s.row}
          data-current={active===i} onFocus={()=>setActive(i)}
          onPointerEnter={e=>{if(e.pointerType==="mouse")setActive(i)}}>
          <div><h3>{o.name}</h3><p>{o.detail}</p></div><ArrowUpRight aria-hidden="true"/>
        </Link>)}</div>
      </div>
    </div>
  </section>
}

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { LightSiteHeader } from "./LightSiteHeader";
import { SiteFooter } from "./SiteFooter";
import { ServiceArt } from "./Studio";
import { offers } from "@/lib/offers";
import s from "./Studio.module.css";

export function ServicePage({index,intro,items}:{index:1|3;intro:string;items:[string,string][]}){
  return <><LightSiteHeader compact/><main className={s.story}>
    <div className={s.inner}>
      <div className={s.split}>
        <div><Link href="/#what-we-build">All services</Link>
          <h1>{offers[index].name}<span>.</span></h1><p>{intro}</p>
          <Link href="/start-a-project#project-form">Discuss your project <ArrowUpRight/></Link>
        </div>
        <ServiceArt index={index}/>
      </div>
      <section className={s.steps}>
        <h2>What we can deliver<span>.</span></h2>
        {items.map(([name,body])=><div key={name} className={s.row}><div><h3>{name}</h3><p>{body}</p></div></div>)}
        <Link href="/start-a-project#project-form">Start a project <ArrowUpRight/></Link>
      </section>
    </div>
  </main><SiteFooter/></>
}

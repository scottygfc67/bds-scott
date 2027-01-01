import { Example } from "./Example";
import Link from "next/link";
import { ArrowUpRight, ArrowRight, Plus, ChevronRight } from "lucide-react";
import { LightSiteHeader } from "../landing/LightSiteHeader";
import { SiteFooter } from "../landing/SiteFooter";
import { BookCall } from "../landing/HomeSections";
import { Safari } from "../services/magic/safari";
import { seoPage, seoPages } from "@/lib/seo-pages";
import {
  createPageMetadata,
  absoluteUrl,
  SITE_ORIGIN,
  SITE_NAME,
} from "@/lib/seo";
import { sectors, groups, type Sector } from "./sectors";
import { Scene } from "./Scene";
import s from "./Industry.module.css";
const special: Partial<Record<Sector, string>> = {
  dentists: "Dental website design",
  accountants: "Web design for accountants",
};
const get = (id: Sector) => seoPage("/industries/" + id);
function title(id: Sector) {
  return special[id] ?? get(id).heading;
}
export function sectorMeta(id: Sector) {
  const { path, description } = get(id);
  return createPageMetadata({
    path,
    title: special[id] ?? get(id).title,
    description,
  });
}
const other: Record<string, string> = {
  "/business-grants": "Small business grants",
  "/what-we-build": "All services",
  "/tiktok-shop": "TikTok Shop setup",
  "/branding": "Branding",
};
const examples: Partial<Record<Sector, string>> = {
  education:
    "School of Thought NI manages its learning areas, timetable and services through a dedicated dashboard.",
  musicians:
    "David Browne Murray can publish gig dates, share releases and collect mailing list sign-ups from one site.",
  aesthetics:
    "Lustra Beauty Clinic keeps treatment information and prices up to date through its own dashboard.",
  construction:
    "ArbWorx NI is an arboriculture training provider. Its application and course records show how an enquiry can move from a public website into a private workspace.",
  tradesmen:
    "ArbWorx NI runs training for the arboriculture sector. Its site connects course applications with a private register for staff.",
  "beauty-salons":
    "Lustra Beauty Clinic manages its treatment menu and prices in one place. The same approach works for a salon’s service list.",
};
// Three visible stages, inspired by Hirael Process 03. No interaction required.
function Pathway({ id }: { id: Sector }) {
  const [, , , , , , , heading, ...steps] = sectors[id];
  return (
    <section className={s.dark}>
      <div className={s.wrap}>
        <small>How the website works</small>
        <h2>{heading}</h2>
        <ol className={s.path}>
          {steps.map((item, i) => {
            const [t, d] = item.split("|");
            return (
              <li key={t}>
                <div>
                  <b>0{i + 1}</b>
                  {i < 2 && <ArrowRight />}
                </div>
                <h3>{t}</h3>
                <p>{d}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
export function Industry({ id }: { id: Sector }) {
  const page = get(id),
    name = sectors[id][0],
    sample = examples[id],
    project = page.proof[0],
    url = absoluteUrl(page.path);
  const links = page.related.filter((h) => h !== "/start-a-project");
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: title(id),
        url,
        description: page.description,
        provider: {
          "@type": "Organization",
          name: SITE_NAME,
          url: SITE_ORIGIN,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          ["Home", SITE_ORIGIN],
          ["Industries", absoluteUrl("/industries")],
          [name, url],
        ].map(([name, item], i) => ({
          "@type": "ListItem",
          name,
          item,
          position: i + 1,
        })),
      },
    ],
  };
  return (
    <>
      <LightSiteHeader compact />
      <main className={s.main}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
          }}
        />
        <section className={s.wrap + " " + s.split + " " + s.hero}>
          <div>
            <small>
              <Link href="/industries">Industries</Link>
              <ChevronRight />
              {name}
            </small>
            <h1>
              {title(id)}
              <em>.</em>
            </h1>
            <p>{page.intro}</p>
            <div className={s.actions}>
              <a href="#project-form">
                Book a call <ArrowUpRight />
              </a>
              <Link href="/start-a-project#project-form">
                Enquire <ArrowUpRight />
              </Link>
            </div>
          </div>
          <Scene id={id} />
        </section>
        <Pathway id={id} />
        <section className={s.wrap + " " + s.split + " " + s.features}>
          <div>
            <small>Website features</small>
            <h2>
              {page.whyTitle}
              <em>.</em>
            </h2>
            <p>{page.why[0]}</p>
          </div>
          <div className={s.rows}>
            {page.features.map(([heading, body], i) => (
              <details key={heading} name="features" open={i === 0}>
                <summary>
                  {heading}
                  <Plus />
                </summary>
                <p>{body}</p>
              </details>
            ))}
          </div>
        </section>
        <Example id={id} />
        {sample && project && (
          <section className={s.case}>
            <div className={s.wrap + " " + s.split}>
              <Safari
                imageSrc={project.image}
                aria-label={project.alt}
                url={project.name}
                mode="simple"
              />
              <div>
                <small>Selected work</small>
                <h2>{project.name}</h2>
                <p>{sample}</p>
                <Link href={"/work/" + project.slug}>
                  View project <ArrowUpRight />
                </Link>
              </div>
            </div>
          </section>
        )}
        <section className={s.plan}>
          <div className={s.wrap + " " + s.split}>
            <div>
              <small>Planning your project</small>
              <h2>
                {page.approachTitle}
                <em>.</em>
              </h2>
            </div>
            <div>
              {page.approach.map((t) => (
                <p key={t}>{t}</p>
              ))}
              <nav aria-label="Related topics">
                {links.map((h) => (
                  <Link key={h} href={h}>
                    {seoPages.find((x) => x.path === h)?.heading ??
                      other[h] ??
                      "All services"}{" "}
                    <ArrowUpRight />
                  </Link>
                ))}
              </nav>
            </div>
          </div>
        </section>
        <section className={s.wrap + " " + s.split + " " + s.faq}>
          <div>
            <small>{name}</small>
            <h2>
              Common questions<em>.</em>
            </h2>
            <Link href="/start-a-project#project-form">
              Ask Scott a question <ArrowUpRight />
            </Link>
          </div>
          <div className={s.rows}>
            {page.faq.map(([q, a]) => (
              <details key={q} name="questions">
                <summary>
                  {q}
                  <Plus />
                </summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>
        <BookCall />
      </main>
      <SiteFooter />
    </>
  );
}
export function Industries() {
  return (
    <>
      <LightSiteHeader compact />
      <main className={s.main}>
        <section className={s.wrap + " " + s.index}>
          <small>Industries</small>
          <h1>
            Web design by industry<em>.</em>
          </h1>
          <p>
            Find your sector to see how customers could book, enquire or buy
            from your business.
          </p>
        </section>
        {groups.map(([label, ids], i) => (
          <section key={label} className={i % 2 ? s.plan : s.plain}>
            <div className={s.wrap + " " + s.split + " " + s.directory}>
              <div>
                <h2>
                  {label}
                  <em>.</em>
                </h2>
                {ids.map((k) => (
                  <Link key={k} href={get(k).path}>
                    {sectors[k][0]}
                    <ArrowUpRight />
                  </Link>
                ))}
              </div>
              <div className={s.preview}>
                {ids.map((k) => (
                  <div key={k}>
                    <Scene id={k} />
                  </div>
                ))}
              </div>
            </div>
          </section>
        ))}
        <BookCall />
      </main>
      <SiteFooter />
    </>
  );
}

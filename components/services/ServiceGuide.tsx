import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowRight, CalendarDays } from "lucide-react";
import { Blocks } from "./Blocks";
import { BookCall } from "../landing/HomeSections";
import { LightSiteHeader } from "../landing/LightSiteHeader";
import { SiteFooter } from "../landing/SiteFooter";
import { guides, type ServiceKey } from "@/lib/serviceGuides";
import {
  absoluteUrl,
  createPageMetadata,
  SITE_NAME,
  SITE_ORIGIN,
} from "@/lib/seo";
import { offers } from "@/lib/offers";
import s from "./Guide.module.css";

export function guideMetadata(key: ServiceKey) {
  const { title, path, intro } = guides[key];
  const searchTitles: Partial<Record<ServiceKey, string>> = {
    shop: "Ecommerce Web Design Belfast & Shopify",
    branding: "Branding Agency Belfast | Logo Design",
    training: "Training Course Booking Systems",
    hub: "Web Design Services Belfast, Branding & Software",
    tiktok: "TikTok Shop Setup & Shopify Integration UK",
    software: "Bespoke Software Development UK",
  };
  return createPageMetadata({
    title: searchTitles[key] ?? title,
    path,
    description: intro,
  });
}
function picture(src: string, alt: string) {
  return (
    <Image
      src={src}
      alt={alt}
      width={1200}
      height={800}
      sizes="(max-width:760px) 90vw, 44vw"
    />
  );
}
const projects = [
  ["lustra", "Lustra Beauty Clinic", "lustra-beauty-clinic"],
  ["arbworx", "ArbWorx NI", "arbworx-ni"],
  ["schoolofthought", "School of Thought NI", "school-of-thought-ni"],
];
const screens = [
  ["Treatments", "lustra-admin-treatments"],
  ["Products", "lustra-admin-products"],
  ["Website", "lustra-treatments"],
];
// Shadcnblocks Hero 195. Native radio controls keep all previews usable without JS.
function Dashboard() {
  return (
    <fieldset className={s.tabs}>
      <legend>Lustra Beauty Clinic</legend>
      {screens.map(([label, file], i) => (
        <div key={file}>
          <input
            aria-label={label}
            name="screen"
            type="radio"
            id={file}
            defaultChecked={i === 0}
          />
          <label htmlFor={file}>{label}</label>
          {picture("/work/" + file + ".jpg", "Lustra Beauty Clinic · " + label)}
        </div>
      ))}
    </fieldset>
  );
}
// Calendar 24, with example availability rather than a live booking control.
function Schedule() {
  return (
    <div className={s.schedule}>
      <small>Sample timetable</small>
      <strong>
        <CalendarDays /> 8–12 March 2027
      </strong>
      <div className={s.week}>
        {["Mon", "Tue", "Wed", "Thu", "Fri"].map((d, i) => (
          <span key={d}>
            {d}
            <b>{i + 8}</b>
          </span>
        ))}
      </div>
      {[
        "09:00|First aid|3 places",
        "11:00|Manual handling|Full",
        "14:30|Working at height|5 places",
      ].map((row) => {
        const [time, name, status] = row.split("|");
        return (
          <div className={s.slot} key={time}>
            {time}
            <b>{name}</b>
            <span>{status}</span>
          </div>
        );
      })}
    </div>
  );
}
function HeroArt({ id }: { id: ServiceKey }) {
  if (id === "training") return <Schedule />;
  if (id === "cms") return <Dashboard />;
  if (id === "software")
    return (
      <figure className={s.window}>
        <figcaption>ArbWorx NI · Course dashboard</figcaption>
        {picture(
          "/work/arbworx-admin-courses.jpg",
          "Course management screen built for ArbWorx NI",
        )}
      </figure>
    );
  if (id === "web")
    return (
      <div className={s.strip}>
        {projects.map(([file, name, slug]) => (
          <Link key={file} href={"/work/" + slug}>
            {picture("/work/" + file + "-desktop.jpg", name + " website")}
          </Link>
        ))}
      </div>
    );
  if (id === "hub") return null;
  return (
    <figure className={s.poster}>
      {id === "branding" && <b aria-hidden="true">BRIGGS</b>}
      {picture(
        "/service-" + (id === "shop" ? "ecommerce" : id) + ".webp",
        id === "branding"
          ? "Briggs identity book and colour swatches"
          : id === "shop"
            ? "Headphones and shopping basket concept"
            : "Shoppable product on a phone",
      )}
      <figcaption>
        {id === "branding" ? "Our own identity" : "Store concept"}
      </figcaption>
    </figure>
  );
}
function Directory() {
  return (
    <section id="services-and-industries" className={s.directory}>
      {offers.map(({ name, detail, href }, i) => (
        <Link key={href} href={href}>
          {picture(
            "/service-" +
              ["web", "branding", "ecommerce", "tiktok"][i] +
              ".webp",
            "",
          )}
          <h2>
            {name} <ArrowUpRight />
          </h2>
          <p>{detail}</p>
        </Link>
      ))}
    </section>
  );
}
export function ServiceGuide({ id }: { id: ServiceKey }) {
  const g = guides[id],
    hub = id === "hub";
  return (
    <>
      <LightSiteHeader compact active={hub ? "what-we-build" : undefined} />
      <main className={s.main} data-page={id}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                ["Home", SITE_ORIGIN],
                ["Services", absoluteUrl("/what-we-build")],
                ...(hub ? [] : [[g.name, absoluteUrl(g.path)]]),
              ].map(([name, item], i) => ({
                "@type": "ListItem",
                name,
                item,
                position: i + 1,
              })),
            }),
          }}
        />
        {!hub && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "Service",
                name: g.title,
                url: absoluteUrl(g.path),
                description: g.intro,
                provider: {
                  "@type": "Organization",
                  name: SITE_NAME,
                  url: SITE_ORIGIN,
                },
              }).replace(/</g, "\\u003c"),
            }}
          />
        )}
        <section className={s.frame + " " + s.hero}>
          <div>
            {hub ? (
              <small>Briggs Digital Solutions</small>
            ) : (
              <div className={s.back}>
                <Link href="/what-we-build">All services</Link>{" "}
                <span className={s.current}>
                  <ArrowRight /> {g.name}
                </span>
              </div>
            )}
            <h1>
              {g.title}
              <em>.</em>
            </h1>
            <p>{g.intro}</p>
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: JSON.stringify({
                  "@context": "https://schema.org",
                  "@type": "BreadcrumbList",
                  itemListElement: [
                    ["Home", SITE_ORIGIN],
                    ["Services", absoluteUrl("/what-we-build")],
                    ...(hub ? [] : [[g.name, absoluteUrl(g.path)]]),
                  ].map(([name, item], i) => ({
                    "@type": "ListItem",
                    name,
                    item,
                    position: i + 1,
                  })),
                }),
              }}
            />
            {!hub && (
              <div className={s.actions}>
                <a href="#project-form">
                  Book a call <ArrowUpRight />
                </a>
                <Link href="/start-a-project#project-form">
                  Enquire <ArrowUpRight />
                </Link>
              </div>
            )}
          </div>
          {hub ? <Directory /> : <HeroArt id={id} />}
        </section>
        <Blocks id={id} />
        <BookCall />
      </main>
      <SiteFooter />
    </>
  );
}

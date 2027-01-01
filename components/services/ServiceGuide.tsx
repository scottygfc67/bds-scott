import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  ArrowRight,
  Plus,
  FilePenLine,
  ClipboardCheck,
  Users,
  ShoppingBag,
  PackageCheck,
  Truck,
  Store,
  Smartphone,
  Palette,
  Monitor,
  Layers,
  CreditCard,
  CalendarDays,
} from "lucide-react";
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
  return createPageMetadata({ title, path, description: intro });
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
const cases = {
  web: [
    "Lustra Beauty Clinic",
    "From treatment to enquiry",
    "A visitor can browse by treatment, check the price and message the clinic. The team can update the same information in their dashboard.",
    "lustra-treatments",
    "lustra-beauty-clinic",
  ],
  cms: [
    "Lustra Beauty Clinic",
    "Edit a price once",
    "The clinic manages treatments and prices in its dashboard. Customers see those details in the treatment list on the public site.",
    "lustra-treatments",
    "lustra-beauty-clinic",
  ],
  training: [
    "ArbWorx NI",
    "From signed form to register",
    "ArbWorx uses signed applications to prepare course registers. Staff can manage each course without copying learner details into another list.",
    "arbworx-admin-courses",
    "arbworx-ni",
  ],
  software: [
    "ArbWorx NI",
    "One record for each learner",
    "A signed application supplies the details for the course register. The training team can manage the course from its own dashboard.",
    "arbworx-desktop",
    "arbworx-ni",
  ],
};
const flows = {
  shop: {
    nodes: [ShoppingBag, CreditCard, PackageCheck, Truck],
    labels: ["Basket", "Payment", "Stock", "Dispatch"],
    heading: "One pair of headphones. One order.",
    body: "In this example, a shopper buys one pair for £89. The order arrives in the packing queue and available stock drops from eight to seven. Dispatch triggers the tracking email.",
  },
  tiktok: {
    nodes: [Store, Smartphone],
    labels: ["Shopify", "TikTok Shop"],
    heading: "Two shops, one stock count.",
    body: "With a compatible connector, product details and availability travel from Shopify to TikTok Shop. Orders come back to your team for fulfilment. We test the path with one SKU first.",
  },
  software: {
    nodes: [FilePenLine, ClipboardCheck, Users],
    labels: ["Application", "Approval", "Register"],
    heading: "Follow one application.",
    body: "A learner submits their details. A coordinator checks the form. Once approved, the learner appears on the register for the chosen course.",
  },
};
function Flow({ id }: { id: keyof typeof flows }) {
  const { nodes, labels, heading, body } = flows[id];
  return (
    <section className={s.frame + " " + s.flow}>
      <small>Example workflow</small>
      <h2>{heading}</h2>
      <div className={s.beam}>
        {nodes.map((Icon, i) => (
          <div key={labels[i]}>
            <span>
              <Icon />
            </span>
            {labels[i]}
          </div>
        ))}
        {id === "tiktok" && (
          <aside>
            Products &amp; stock →<br />← Orders
          </aside>
        )}
      </div>
      <p>{body}</p>
    </section>
  );
}
function Evidence({ id }: { id: ServiceKey }) {
  if (id === "shop" || id === "tiktok") return <Flow id={id} />;
  if (id === "branding")
    return (
      <section className={s.frame + " " + s.identity}>
        <div>
          <small>Inside the Briggs identity</small>
          <h2>One mark, at every size.</h2>
          <p>
            Our full wordmark sits across a website header. The compact B still
            reads when the space shrinks to a browser tab.
          </p>
        </div>
        <div className={s.board}>
          {picture("/briggs-wordmark-light.png", "Briggs horizontal wordmark")}
          {picture("/briggs-monogram-3d.webp", "Purple interlocking B")}
          <div>
            {["#181818", "#F7F7F2", "#6433C7", "#C6F24E"].map((c) => (
              <i key={c} style={{ backgroundColor: c }} title={c} />
            ))}
          </div>
        </div>
      </section>
    );
  if (id === "hub") return null;
  const [name, heading, body, file, slug] = cases[id];
  return (
    <>
      <section className={s.frame + " " + s.case}>
        <div className={s.pair}>
          {(id === "cms" || id === "web") &&
            picture(
              "/work/" +
                (id === "cms" ? "lustra-admin-treatments" : "lustra-mobile") +
                ".jpg",
              id === "cms" ? "Treatment editor" : "Mobile website",
            )}
          {picture("/work/" + file + ".jpg", name + " · " + heading)}
        </div>
        <div>
          <small>{name}</small>
          <h2>
            {heading}
            <em>.</em>
          </h2>
          <p>{body}</p>
          <Link href={"/work/" + slug}>
            Explore {name} <ArrowUpRight />
          </Link>
        </div>
      </section>
      {id === "software" && <Flow id="software" />}
    </>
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
const systems = [
  ["software", Layers, "Connect forms, decisions and day-to-day work."],
  ["cms", Monitor, "Give staff control of content and prices."],
  ["training", CalendarDays, "Manage course dates, learners and registers."],
] as const;
function Details({ id }: { id: ServiceKey }) {
  const hub = id === "hub",
    g = guides[id];
  return (
    <section className={s.dark}>
      <div className={s.frame}>
        <small>{hub ? "Business systems" : "What we build"}</small>
        <h2>{hub ? "Behind the website." : g.question}</h2>
        <div className={s.columns}>
          {hub
            ? systems.map(([key, Icon, desc]) => (
                <Link key={key} href={guides[key].path}>
                  <Icon />
                  <h3>
                    {guides[key].name} <ArrowUpRight />
                  </h3>
                  <p>{desc}</p>
                </Link>
              ))
            : g.features.map(([title, body], i) => {
                const Icon = ({
                  branding: [Palette, Layers, FilePenLine],
                  shop: [ShoppingBag, CreditCard, Truck],
                  tiktok: [Store, Smartphone, PackageCheck],
                }[id as "branding" | "shop" | "tiktok"] ?? [
                  Monitor,
                  ClipboardCheck,
                  Layers,
                ])[i];
                return (
                  <article key={title}>
                    <Icon />
                    <h3>{title}</h3>
                    <p>{body}</p>
                  </article>
                );
              })}
        </div>
      </div>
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
              <Link className={s.back} href="/what-we-build">
                All services <ArrowRight /> {g.name}
              </Link>
            )}
            <h1>
              {g.title}
              <em>.</em>
            </h1>
            <p>{g.intro}</p>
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
        <Details id={id} />
        <Evidence id={id} />
        <section className={s.frame + " " + s.faq}>
          <div>
            <small>{g.name}</small>
            <h2>
              Questions<em>?</em>
            </h2>
            <Link href="/start-a-project#project-form">
              Ask about {g.name.toLowerCase()} <ArrowUpRight />
            </Link>
          </div>
          <div>
            {g.faq.map(([q, a]) => (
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
        <nav aria-label="Explore further" className={s.dark}>
          <div className={s.frame + " " + s.links}>
            {hub ? (
              <>
                <Link href="/industries">
                  Industries <ArrowUpRight />
                </Link>
                <Link href="/resources">
                  Resources <ArrowUpRight />
                </Link>
                <Link href="/work">
                  Selected work <ArrowUpRight />
                </Link>
              </>
            ) : (
              g.related.map((k) => {
                const other = guides[k as ServiceKey];
                return (
                  <Link key={k} href={other.path}>
                    {other.name} <ArrowUpRight />
                  </Link>
                );
              })
            )}
          </div>
        </nav>
        <BookCall />
      </main>
      <SiteFooter />
    </>
  );
}

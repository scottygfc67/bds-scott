import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  ArrowRight,
  Plus,
  Check,
  Package,
  FileText,
  Truck,
  Users,
  LayoutDashboard,
  CalendarDays,
  FolderOpen,
  MessageCircle,
  Layers,
  ShoppingBag,
  Globe,
  ScanLine,
} from "lucide-react";
import { guides, type ServiceKey } from "@/lib/serviceGuides";
import { Connections } from "./Connections";
import { Safari } from "./magic/safari";
import { BentoGrid } from "./magic/bento-grid";
import b from "./Blocks.module.css";

type DetailKey = Exclude<ServiceKey, "hub">;
function art(file: string, alt = "") {
  return (
    <Image
      src={"/" + file}
      width={1080}
      height={1080}
      sizes="(max-width:760px) 88vw, 40vw"
      alt={alt}
    />
  );
}
const systemLinks = [
  [
    "software",
    "Bespoke software",
    "Connect the work between an enquiry and a completed job.",
    "work/arbworx-admin-courses.jpg",
  ],
  [
    "cms",
    "Custom CMS",
    "Publish services, prices and availability from one place.",
    "work/lustra-admin-treatments.jpg",
  ],
  [
    "training",
    "Course management",
    "Take bookings and prepare attendance registers.",
    "work/schoolofthought-admin-timetable.jpg",
  ],
] as const;
// Services 21: every row is a real link, with an adjacent focus / hover preview.
function Systems() {
  return (
    <section className={b.dark}>
      <div className={b.wrap}>
        <small>Business systems</small>
        <h2>Behind the website.</h2>
        <div className={b.systems}>
          {systemLinks.map(([id, title, desc, file]) => (
            <Link key={id} href={guides[id].path}>
              <div>
                <h3>
                  {title} <ArrowUpRight />
                </h3>
                <p>{desc}</p>
              </div>
              {art(file)}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
function Kit() {
  return (
    <section className={b.dark}>
      <div className={b.wrap}>
        <small>Brand identity design · The Briggs brand</small>
        <h2>Inside your brand kit.</h2>
        <BentoGrid className={b.kit}>
          {guides.branding.features.map(([title, desc], i) => (
            <article key={title}>
              <div>
                {i === 0 ? (
                  <>
                    {art(
                      "briggs-wordmark-light.png",
                      "Briggs Digital Solutions",
                    )}
                    {art("briggs-monogram-3d.webp", "Compact Briggs mark")}
                  </>
                ) : i === 1 ? (
                  <>
                    <strong>Aa</strong>
                    <div className={b.swatches}>
                      {["#6433C7", "#C6F24E", "#181818", "#F7F7F2"].map((c) => (
                        <i key={c} title={c} style={{ background: c }} />
                      ))}
                    </div>
                  </>
                ) : (
                  <>
                    <FolderOpen />
                    <span>
                      Briggs / Identity
                      <br />
                      SVG　 PDF　 PNG
                    </span>
                  </>
                )}
              </div>
              <h3>{title}</h3>
              <p>{desc}</p>
            </article>
          ))}
        </BentoGrid>
      </div>
    </section>
  );
}
// Shadcnblocks Timeline 4 and Feature 60, with service-specific artwork.
const visual = {
  web: [
    "process-design.webp",
    "Mobile-first website design",
    "From search to enquiry.",
  ],
  training: [
    "work/arbworx-admin-courses.jpg",
    "Course administration",
    "One course, from booking to attendance.",
  ],
  software: [
    "process-plan.webp",
    "Workflow design",
    "Start with a task you repeat.",
  ],
  tiktok: [
    "service-ecommerce.webp",
    "Selling on TikTok Shop",
    "Get your products ready to sell.",
  ],
  cms: [
    "work/schoolofthought-admin-timetable.jpg",
    "Content management",
    "Give your team the right controls.",
  ],
  shop: [
    "process-launch.webp",
    "Shopify website design",
    "Design the whole order.",
  ],
} as const;
function Deliverables({ id }: { id: keyof typeof visual }) {
  const [file, label, heading] = visual[id];
  const timeline = id === "training" || id === "tiktok";
  return (
    <section className={b.dark}>
      <div
        className={
          b.wrap + " " + b.split + " " + (timeline ? b.timeline : b.feature)
        }
      >
        <div className={b.head}>
          <small>{label}</small>
          <h2>{heading}</h2>
        </div>
        <div className={b.canvas}>
          {art(
            file,
            id === "training"
              ? "ArbWorx NI course dashboard"
              : id === "cms"
                ? "School of Thought NI timetable editor"
                : "",
          )}
        </div>
        <div className={b.steps}>
          {guides[id].features.map(([title, body], i) => {
            const Icon = ({
              shop: [ShoppingBag, ScanLine, Truck],
              web: [Globe, Layers, MessageCircle],
              cms: [FileText, Check, LayoutDashboard],
              software: [FileText, Users, Check],
            }[id as "shop" | "web" | "cms" | "software"] ?? [
              CalendarDays,
              FileText,
              Users,
            ])[i];
            return (
              <article key={title}>
                <span>
                  <Icon />
                </span>
                <div>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
function Store() {
  return (
    <section className={b.wrap + " " + b.split}>
      <div>
        <small>Example order · Headphones</small>
        <h2>After the customer pays.</h2>
        <p>
          A successful checkout is the start of your team’s work. We test what
          happens to stock, who gets the order and when the customer receives
          tracking details.
        </p>
      </div>
      <div className={b.receipt}>
        <div>
          <Package /> Order #1042 <b>Paid</b>
        </div>
        <div>
          Wireless headphones × 1 <strong>£89.00</strong>
        </div>
        <div>
          Available stock{" "}
          <strong>
            8 <ArrowRight /> 7
          </strong>
        </div>
        <div>
          Fulfilment <strong>Ready to pack</strong>
        </div>
        <div>
          <Truck /> Next step · Dispatch and send tracking
        </div>
      </div>
    </section>
  );
}
function Routing({ id }: { id: "software" | "tiktok" }) {
  const shop = id === "tiktok";
  return (
    <section className={b.wrap + " " + b.split}>
      <div>
        <small>
          {shop ? "Shopify and TikTok Shop integration" : "Example workflow"}
        </small>
        <h2>
          {shop
            ? "Two shops, one stock count."
            : "One application, entered once."}
        </h2>
        <p>
          {shop
            ? "With a compatible connector, Shopify sends stock levels to TikTok Shop. When someone buys from a video, the order comes back to Shopify for packing. We test a sale, a cancellation and a return before rollout."
            : "A learner submits a form. A coordinator checks it. Approval adds the learner to the right register, ready for the instructor."}
        </p>
      </div>
      <Connections shop={shop} />
    </section>
  );
}
function Publishing() {
  return (
    <section className={b.wrap}>
      <small>Lustra Beauty Clinic · Custom CMS development</small>
      <h2>One edit, both sides of the website.</h2>
      <div className={b.publish}>
        {[
          [
            "Treatment dashboard",
            "lustra-admin-treatments",
            "Staff can edit the name and price of each treatment.",
          ],
          [
            "Public treatment list",
            "lustra-treatments",
            "Visitors see the published price when they browse the clinic’s services.",
          ],
        ].map(([title, file, desc]) => (
          <figure key={file}>
            {art("work/" + file + ".jpg", title)}
            <figcaption>
              <h3>{title}</h3>
              <p>{desc}</p>
            </figcaption>
          </figure>
        ))}
        <ArrowRight />
      </div>
      <Link className={b.text} href="/work/lustra-beauty-clinic">
        Explore Lustra Beauty Clinic <ArrowUpRight />
      </Link>
    </section>
  );
}
const proof = {
  web: [
    "Lustra Beauty Clinic",
    "lustra-beauty-clinic",
    "lustrabeautyclinic.com",
    "lustra-treatments",
    "A shorter route to an enquiry.",
    "Visitors can compare treatments and prices before messaging the clinic. Staff update the same list from their own dashboard.",
  ],
  training: [
    "ArbWorx NI",
    "arbworx-ni",
    "arbworxni.com",
    "arbworx-desktop",
    "Signed forms become a register.",
    "ArbWorx NI uses the information learners submit to prepare course registers. Staff can check who is attending without typing every name a second time.",
  ],
  software: [
    "ArbWorx NI",
    "arbworx-ni",
    "arbworxni.com",
    "arbworx-desktop",
    "From the website to the training team.",
    "Learners start on the public course website. Behind it, staff manage course dates and use signed applications to prepare registers in the dashboard.",
  ],
  hub: [
    "School of Thought NI",
    "school-of-thought-ni",
    "schoolofthoughtni.com",
    "schoolofthought-desktop",
    "Timetables that staff can manage.",
    "The public website and timetable editor work together. Staff manage learning areas and services as well as the weekly timetable.",
  ],
} as const;
function Project({ id }: { id: keyof typeof proof }) {
  const [name, slug, url, file, title, desc] = proof[id];
  return (
    <section className={id === "software" ? b.violet : undefined}>
      <div className={b.wrap + " " + b.split}>
        <div className={b.browser}>
          <Safari
            mode="simple"
            url={url}
            aria-label={name + " project preview"}
            imageSrc={"/work/" + file + ".jpg"}
          />
          {id === "web" &&
            art(
              "work/lustra-mobile.jpg",
              "Mobile version of the clinic website",
            )}
        </div>
        <div>
          <small>Selected work · {name}</small>
          <h2>{title}</h2>
          <p>{desc}</p>
          <Link className={b.text} href={"/work/" + slug}>
            Explore {name} <ArrowUpRight />
          </Link>
        </div>
      </div>
    </section>
  );
}
function BrandUse() {
  return (
    <section className={b.wrap + " " + b.split}>
      <div>
        <small>Logo design in Belfast</small>
        <h2>Will it work at 16 pixels?</h2>
        <p>
          Our full wordmark fits a website header. In a browser tab, we use the
          interlocking B. We test your identity in the places customers will
          actually see it before signing off the artwork.
        </p>
      </div>
      <div className={b.scale}>
        <div>
          {art("briggs-wordmark-light.png", "Horizontal Briggs wordmark")}
        </div>
        {[64, 32, 16].map((w) => (
          <figure key={w}>
            <Image
              src="/favicon.png"
              unoptimized
              width={w}
              height={w}
              alt="Briggs favicon"
            />
            <figcaption>{w}px</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
const titles = {
  web: "Website design",
  shop: "Shopify",
  tiktok: "TikTok Shop",
  training: "Course booking",
  software: "Software development",
  cms: "Website editing",
  branding: "Branding",
  hub: "Getting started",
};
// FAQ 32 with a dedicated contact panel.
function Questions({ id }: { id: ServiceKey }) {
  return (
    <section className={b.wrap + " " + b.questions}>
      <div>
        <small>{titles[id]}</small>
        <h2>Common questions.</h2>
        {guides[id].faq.map(([q, a]) => (
          <details key={q} name="questions">
            <summary>
              {q}
              <Plus />
            </summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
      <aside>
        {art("process-discovery.webp")}
        <div>
          <h3>Ask Scott</h3>
          <p>{briefs[id]}</p>
          <Link className={b.text} href="/start-a-project#project-form">
            Send an enquiry <ArrowUpRight />
          </Link>
        </div>
      </aside>
    </section>
  );
}
const briefs = {
  web: "Send your current website and the action you want visitors to take.",
  shop: "Share your catalogue size and how you deliver orders.",
  tiktok: "Tell us where you sell and how you track stock.",
  training: "Walk us through how you book a group today.",
  software: "Tell us which task costs your team the most time.",
  cms: "Tell us what you need to change on your site each week.",
  branding: "Show us where you plan to use your logo.",
  hub: "Tell us what you want to change in your business.",
};
const next: { [K in DetailKey]: string } = {
  web: "service-web.webp",
  shop: "service-ecommerce.webp",
  tiktok: "service-tiktok.webp",
  training: "work/arbworx-desktop.jpg",
  software: "process-plan.webp",
  cms: "work/lustra-admin-treatments.jpg",
  branding: "service-branding.webp",
};
function Related({ id }: { id: ServiceKey }) {
  const links =
    id === "hub"
      ? [
          ["/industries", "Industries", "work/arbworx-desktop.jpg"],
          ["/resources", "Resources", "process-plan.webp"],
          ["/work", "Selected work", "work/lustra-desktop.jpg"],
        ]
      : guides[id].related.map((k) => {
          const key = k as DetailKey;
          return [guides[key].path, guides[key].name, next[key]];
        });
  return (
    <nav aria-label="Explore further" className={b.dark}>
      <div className={b.wrap + " " + b.more}>
        <h2>{id === "hub" ? "Explore Briggs." : "Related services."}</h2>
        <div>
          {links.map(([path, title, file]) => (
            <Link href={path} key={path}>
              {art(file)}
              {title}
              <ArrowUpRight />
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
export function Blocks({ id }: { id: ServiceKey }) {
  return (
    <>
      {id === "hub" ? (
        <Systems />
      ) : id === "branding" ? (
        <Kit />
      ) : (
        <Deliverables id={id} />
      )}
      {id === "shop" ? (
        <Store />
      ) : id === "cms" ? (
        <Publishing />
      ) : id === "branding" ? (
        <BrandUse />
      ) : id === "tiktok" || id === "software" ? (
        <Routing id={id} />
      ) : null}
      {(id === "web" ||
        id === "software" ||
        id === "training" ||
        id === "hub") && <Project id={id} />}
      <Questions id={id} />
      <Related id={id} />
    </>
  );
}

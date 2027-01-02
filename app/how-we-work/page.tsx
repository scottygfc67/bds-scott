import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  MousePointer2,
  Plus,
  Smartphone,
  Inbox,
  SlidersHorizontal,
} from "lucide-react";
import { LightSiteHeader } from "@/components/landing/LightSiteHeader";
import { ProjectTimeline, BookCall } from "@/components/landing/HomeSections";
import { SiteFooter } from "@/components/landing/SiteFooter";
import { absoluteUrl, createPageMetadata } from "@/lib/seo";
import s from "./process.module.css";

const path = "/how-we-work";
const title = "Our Web Design Process | How We Work";
const description =
  "See how our Belfast team plans, designs and launches your website. Find out what to prepare, how to review your preview and what happens at handover.";
export const metadata = createPageMetadata({ title, description, path });

const review = [
  [
    Smartphone,
    "Find a service",
    "Open the preview on your phone. Can a new customer find the right service, see where you work and take the next step?",
  ],
  [
    Inbox,
    "Send an enquiry",
    "Try a test booking or enquiry. Check the message your customer sees and make sure the details reach the right person.",
  ],
  [
    SlidersHorizontal,
    "Make an update",
    "If your site includes an admin area, try changing a price or adding a product. Tell us where you’d like a shortcut.",
  ],
] as const;

const questions = [
  [
    "How long does it take to build a website?",
    "We aim to launch in 14 days or less, depending on the project. A large product catalogue or a custom booking system can take longer. We agree a realistic date with you before work starts.",
  ],
  [
    "What should I bring to the first call?",
    "Bring your current website if you have one and an example of a typical customer enquiry. If you’re starting from scratch, just tell us what you sell and how you’d like customers to get in touch.",
  ],
  [
    "Do I need my copy and photos ready?",
    "You can start with rough notes, a logo and any photos you already have. We’ll map out what each page needs and agree who will supply the missing pieces and when.",
  ],
  [
    "What if I want to change the design?",
    "Share the page, the part you’d change and why. We’ll refine the preview together. If you’d like to add a feature outside the project agreement, we’ll discuss the cost and timing before building it.",
  ],
  [
    "Can my existing website stay live?",
    "We build the new site at a separate preview address. You can keep using your current site while you review the replacement. Once you approve it, we coordinate the switch to your domain.",
  ],
  [
    "What happens after launch?",
    "We walk you through the tasks you’ll do most often, such as editing services or managing bookings. If you’d prefer us to handle ongoing updates, we can discuss what you need during the call.",
  ],
];

const breadcrumbs = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
    {
      "@type": "ListItem",
      position: 2,
      name: "How we work",
      item: absoluteUrl(path),
    },
  ],
};

export default function HowWeWorkPage() {
  return (
    <>
      <LightSiteHeader active="how-we-work" compact />
      <main>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }}
        />
        <section className={s.hero}>
          <div>
            <nav aria-label="Breadcrumb">
              <Link href="/">Home</Link> /{" "}
              <span aria-current="page">How we work</span>
            </nav>
            <h1>
              Our web design <span>process.</span>
            </h1>
            <p>
              Tell us how you win a customer today. Our Belfast team will build
              a website around that journey, with a working preview you can try
              before it goes live.
            </p>
            <div className={s.actions}>
              <a href="#project-form">
                Book a call <ArrowUpRight size={19} aria-hidden />
              </a>
              <a href="#how-we-work">
                See the steps <ArrowDown size={18} aria-hidden />
              </a>
            </div>
          </div>
          <div className={s.art} aria-hidden="true">
            <Image
              src="/service-web.webp"
              alt=""
              fill
              preload
              sizes="(max-width: 760px) 90vw, (max-width: 1480px) 40vw, 560px"
            />
            <span>
              <MousePointer2 fill="currentColor" size={32} />
              Design review
            </span>
          </div>
        </section>
        <ProjectTimeline />
        <section className={s.review}>
          <div className={s.inner}>
            <h2>
              Before you sign off<span>.</span>
            </h2>
            <p>
              When your preview arrives, try these three tasks. We’ll work
              through your feedback together before launch.
            </p>
            <div className={s.tasks}>
              {review.map(([Icon, label, copy]) => (
                <div key={label}>
                  <Icon size={30} strokeWidth={1.6} aria-hidden />
                  <div>
                    <h3>{label}</h3>
                    <p>{copy}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className={s.faq}>
          <div>
            <h2>
              Planning your <span>website?</span>
            </h2>
            <p>
              Ask Scott about your project or see what we’ve built for other
              businesses.
            </p>
            <div className={s.links}>
              <Link href="/start-a-project#project-form">
                Send an enquiry <ArrowUpRight size={18} aria-hidden />
              </Link>
              <Link href="/work">
                View our work <ArrowUpRight size={18} aria-hidden />
              </Link>
            </div>
          </div>
          <div>
            {questions.map(([q, a]) => (
              <details key={q} name="project-questions">
                <summary>
                  {q}
                  <Plus aria-hidden size={22} />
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

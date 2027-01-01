import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  ShoppingBag,
  Headphones,
  Search,
  FileText,
  ImageIcon,
  CodeXml,
  CalendarDays,
  Users,
  Globe,
  PackageCheck,
  ClipboardList,
  CheckCircle2,
  PenLine,
  LayoutDashboard,
  Truck,
  LockKeyhole,
  Mail,
  Boxes,
} from "lucide-react";
import { Iphone } from "./magic/iphone";
import { guides, type ServiceKey } from "@/lib/serviceGuides";
import b from "./Blocks.module.css";
import j from "./Journey.module.css";

type Step = [
  string,
  string,
  ServiceKey | "/industries" | "/work" | "/resources" | null,
  string?,
];
const plans: Record<ServiceKey, [string, Step, Step, Step]> = {
  shop: [
    "Getting ready to launch on Shopify.",
    [
      "Prepare your catalogue",
      "Match product codes to variants and photos. If you’re moving an existing store, redirect old product links.",
      "branding",
      "Product branding",
    ],
    [
      "Test every sales channel",
      "Put a sample order through each connected shop. Check the same item comes off the stock count once.",
      "tiktok",
      "TikTok Shop integration",
    ],
    [
      "Hand over fulfilment",
      "Pack a test order, send tracking and process a refund. We can connect the tools your warehouse already uses.",
      "software",
      "Custom integrations",
    ],
  ],
  web: [
    "What happens before launch?",
    [
      "Map the pages",
      "Match each service to a customer question and decide which pages to keep when you move.",
      "branding",
      "Brand identity",
    ],
    [
      "Test the journey",
      "Try the site on a phone. Check the form reaches the right inbox and customers know what happens next.",
      "shop",
      "Selling online",
    ],
    [
      "Hand over the keys",
      "Publish a real update together, then check redirects, indexing settings and the sitemap.",
      "cms",
      "Website editing",
    ],
  ],
  branding: [
    "Where will your identity appear first?",
    [
      "Start with the essentials",
      "Bring the signs, packaging or profiles your customers already recognise. Decide what should stay.",
      null,
    ],
    [
      "Test it on screen",
      "Review the logo in the navigation and as a small mobile icon alongside real headlines.",
      "web",
      "Website design",
    ],
    [
      "Prepare the artwork",
      "Share the right files with suppliers and see how the colours work across a full product collection.",
      "shop",
      "Online store design",
    ],
  ],
  cms: [
    "Who gets to publish?",
    [
      "Editor",
      "Team members can prepare a draft and change the fields they use day to day.",
      "web",
      "Website design",
    ],
    [
      "Reviewer",
      "A manager checks the preview and either publishes it or returns the draft with feedback.",
      null,
    ],
    [
      "Administrator",
      "Choose who can edit each section and when an update should reach another business system.",
      "software",
      "Connected software",
    ],
  ],
  software: [
    "How we scope your first release.",
    [
      "Trace a real task",
      "Bring one recent job and the forms or emails behind it. We map who does what, including exceptions.",
      "training",
      "Course booking example",
    ],
    [
      "Try a prototype",
      "Test the main task with the staff who will use it. Decide which screens need editing and approval controls.",
      "cms",
      "Content controls",
    ],
    [
      "Roll out in stages",
      "Start with one team. Check access, imports and the handoff between the public site and internal tools.",
      "web",
      "Customer-facing websites",
    ],
  ],
  training: [
    "Before the next course runs.",
    [
      "Confirm the booking",
      "Check who pays, who attends and whether an employer can replace a learner.",
      "software",
      "Booking workflows",
    ],
    [
      "Check the paperwork",
      "Flag incomplete forms before the instructor needs the register. Keep course information current.",
      "cms",
      "Editing course details",
    ],
    [
      "Record attendance",
      "Give the instructor a list for that date and agree what happens to absences and rescheduled places.",
      null,
    ],
  ],
  tiktok: [
    "Before your first shoppable video.",
    [
      "Prepare the listing",
      "Review the first product image at phone size and make sure the colour matches the video.",
      "branding",
      "Product identity",
    ],
    [
      "Check the connection",
      "Match the product to the right variant in your store and confirm which stock location supplies it.",
      "shop",
      "Shopify stores",
    ],
    [
      "Test the return",
      "Trace a cancellation and a refund. Check who receives the notification and whether the unit goes back into stock.",
      null,
    ],
  ],
  hub: [
    "Find the right starting point.",
    [
      "Explore your sector",
      "See the features that matter to customers in your line of work.",
      "/industries",
      "Browse industries",
    ],
    [
      "See a finished build",
      "Look at real projects and see what the business can manage behind the scenes.",
      "/work",
      "Selected work",
    ],
    [
      "Plan your brief",
      "Use our guides to work out what you need before you speak to a developer.",
      "/resources",
      "Browse resources",
    ],
  ],
};
// Shadcnblocks Timeline 1 layout. Contextual links stay with the decision they support.
export function Plan({ id }: { id: ServiceKey }) {
  const [heading, ...steps] = plans[id];
  return (
    <section className={j.wash}>
      <div className={b.wrap + " " + j.plan}>
        <small>{id === "hub" ? "Explore Briggs" : guides[id].name}</small>
        <h2>{heading}</h2>
        <ol>
          {steps.map(([title, body, key, label], i) => (
            <li key={title}>
              <span aria-hidden="true">0{i + 1}</span>
              <div>
                <h3>{title}</h3>
                <p>{body}</p>
                {key && (
                  <Link
                    className={b.text}
                    href={
                      key === "/work" ||
                      key === "/resources" ||
                      key === "/industries"
                        ? key
                        : guides[key].path
                    }
                  >
                    {label} <ArrowUpRight />
                  </Link>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Checkout({ video }: { video: boolean }) {
  return (
    <div className={j.device} aria-hidden="true">
      <Iphone>
        <div className={j.screen}>
          <div>
            <ShoppingBag /> {video ? "Shop · Product details" : "Checkout"}
          </div>
          <div className={j.product}>
            <Headphones strokeWidth={1.25} />
          </div>
          <strong>Wireless headphones</strong>
          <div>
            Black · 1 pair <b>£89.00</b>
          </div>
          <div>
            {video ? "Product code" : "Standard delivery"}{" "}
            <b>{video ? "HP-BLK" : "Free"}</b>
          </div>
          <div>
            {video ? "Available" : "Total"}{" "}
            <b>{video ? "8 pairs" : "£89.00"}</b>
          </div>
          <div className={j.paid}>
            {video ? <ShoppingBag /> : <Check />}
            {video ? "Product linked" : "Order #1042 confirmed"}
          </div>
        </div>
      </Iphone>
    </div>
  );
}
const examples = {
  shop: [
    "Mobile checkout",
    "One pair. One clear total.",
    "Your customer picks the black headphones. Before paying, they can see the delivery cost and the final total. The confirmation gives them an order number to quote if they need help.",
  ],
  tiktok: [
    "Product matching",
    "The colour in the video matters.",
    "A shopper taps the black headphones in a video. Matching the product code to the black variant means the right pair appears in the basket, even if you also sell them in white.",
  ],
  web: [
    "Local search",
    "Start with the question they type.",
    "Someone looking for a facial in Armagh wants to compare treatments, see prices and contact the clinic. A dedicated treatment page can answer all three in one visit.",
  ],
  training: [
    "Group bookings",
    "One employer, six learners.",
    "The organiser reserves six places and receives one invoice. Each learner gets a separate form. The coordinator can see exactly who still needs a reminder.",
  ],
  cms: [
    "Content structure",
    "What can your team change?",
    "A treatment is a name, price and description. Giving each detail its own field lets staff update a price without touching the design or searching through multiple pages.",
  ],
  software: [
    "Process review",
    "Where does work get repeated?",
    "Take a course application. When staff copy a name from email into a spreadsheet and then onto a register, every correction has to happen in three places.",
  ],
  branding: [
    "Artwork handover",
    "Which file goes where?",
    "Your designer, printer and social media team need different formats. We organise the approved artwork by use so nobody has to guess which logo to send.",
  ],
} as const;
const records = {
  shop: [
    [Headphones, "Wireless headphones", "Black"],
    [Truck, "Standard delivery", "Free"],
    [CheckCircle2, "Order #1042", "£89.00"],
  ],
  tiktok: [
    [Headphones, "Black headphones", "HP-BLK"],
    [Boxes, "Shopify stock", "8 pairs"],
    [ShoppingBag, "TikTok Shop", "Matched"],
  ],
  training: [
    [Users, "Places reserved", "6 of 6"],
    [ClipboardList, "Forms signed", "5 of 6"],
    [Mail, "Reminder needed", "1 learner"],
  ],
  cms: [
    [PenLine, "Treatment", "Skin consultation"],
    [FileText, "Price", "£45"],
    [Globe, "Website", "Published"],
  ],
  software: [
    [Mail, "Application email", "Received"],
    [FileText, "Booking sheet", "Re-enter details"],
    [CalendarDays, "Course register", "Re-enter details"],
  ],
  branding: [
    [CodeXml, "Website logo", "SVG"],
    [ImageIcon, "Social profiles", "PNG"],
    [FileText, "Print artwork", "PDF"],
  ],
} as const;
const labels = {
  shop: "Order summary",
  tiktok: "Catalogue match",
  training: "First aid · 9 March",
  cms: "Treatment editor",
  software: "Manual process",
  branding: "Identity files",
};
function Sample({ id }: { id: keyof typeof examples }) {
  if (id === "web")
    return (
      <div className={j.search}>
        <div>
          <Search /> facial treatments Armagh
        </div>
        <span>
          <Globe /> Lustra Beauty Clinic
        </span>
        <strong>Facials and skin treatments in Armagh</strong>
        <p>
          Explore treatments, check prices and contact the clinic about your
          appointment.
        </p>
      </div>
    );
  const Icon = {
    shop: ShoppingBag,
    tiktok: Boxes,
    training: CalendarDays,
    cms: LayoutDashboard,
    software: ClipboardList,
    branding: PackageCheck,
  }[id];
  return (
    <div className={j.sample}>
      <div>
        <Icon />
        {labels[id]}
      </div>
      {records[id].map(([Symbol, label, value]) => (
        <div key={label}>
          <Symbol />
          {label}
          <b>{value}</b>
        </div>
      ))}
    </div>
  );
}
export function Example({ id }: { id: keyof typeof examples }) {
  const [label, title, desc] = examples[id],
    phone = id === "shop" || id === "tiktok";
  return (
    <section
      data-kind={id}
      className={b.wrap + " " + b.split + " " + j.example}
    >
      <div>
        <small>{label} · Example</small>
        <h2>{title}</h2>
        <p>{desc}</p>
      </div>
      <div className={j.stage + " " + (phone ? j.commerce : "")}>
        {phone && <Checkout video={id === "tiktok"} />}
        <Sample id={id} />
      </div>
    </section>
  );
}

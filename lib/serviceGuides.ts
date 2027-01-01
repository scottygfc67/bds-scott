type Guide = {
  path: `/${string}`;
  title: string;
  name: string;
  intro: string;
  question: string;
  features: [string, string][];
  faq: [string, string][];
  related: string[];
};
export const guides = {
  web: {
    path: "/small-business-web-design",
    name: "Web design & development",
    title: "Small business web design in Belfast",
    intro:
      "We build bespoke websites for small businesses in Northern Ireland and across the UK. Give visitors a clear route from their first question to an enquiry or booking.",
    question: "What do your customers need to know?",
    features: [
      [
        "What you do",
        "Give each service a page with examples, who it suits and where you work. We map the pages to the searches your customers make.",
      ],
      [
        "Why choose you",
        "Show the finished work alongside the problem you solved. We design mobile layouts around your own photos and customer stories.",
      ],
      [
        "How to get started",
        "Let people send a brief, request a quote or book an appointment from the page where they made their decision.",
      ],
    ],
    faq: [
      [
        "Can I update the site myself?",
        "Yes. Tell us which prices, services or projects change often. We can build editing controls for those areas and walk you through your first update.",
      ],
      [
        "Can I keep my domain and email?",
        "Usually, yes. We check who manages your domain, record the existing email settings and plan the website switch separately.",
      ],
      [
        "What happens to my old links?",
        "For a redesign we review the existing URLs, keep useful addresses and redirect moved pages to their closest match. We check the links after launch.",
      ],
    ],
    related: ["branding", "cms", "shop"],
  },
  branding: {
    path: "/branding",
    name: "Branding",
    title: "Branding agency in Belfast",
    intro:
      "We design logos and visual identities that work on a shop sign, a phone screen and everything in between. Our brand identity design services include the files and guidance to use them.",
    question: "What’s in your brand kit?",
    features: [
      [
        "Logo suite",
        "A full wordmark for your website, a compact symbol for social profiles and light and dark versions for different backgrounds.",
      ],
      [
        "Colour and type",
        "A palette with exact colour values, type choices and examples showing how to combine them in print and online.",
      ],
      [
        "Brand guidelines",
        "A guide your team can share with a printer or designer, covering minimum sizes, spacing and which file to use where.",
      ],
    ],
    faq: [
      [
        "Which logo files will I receive?",
        "We agree the formats up front. A typical handover includes SVG for the web, transparent PNGs for everyday use and vector PDF artwork for print.",
      ],
      [
        "Can you refresh an existing logo?",
        "Yes. We’ll look at what people already recognise and test changes at small sizes before replacing anything.",
      ],
      [
        "Can you design the website too?",
        "Yes. We can test the identity on a homepage and a mobile screen while the brand is still in development.",
      ],
    ],
    related: ["web", "shop"],
  },
  shop: {
    path: "/ecommerce-web-design",
    name: "Ecommerce",
    title: "Ecommerce web design in Belfast",
    intro:
      "We design Shopify stores for UK and Irish businesses. We plan the product page, checkout and the steps your team takes to get each order out the door.",
    question: "What happens after checkout?",
    features: [
      [
        "Product catalogue",
        "We group products by how people shop. Sizes, colours and stock levels follow the exact variant a customer chooses.",
      ],
      [
        "Payments and delivery",
        "We configure payment methods, delivery zones and collection options, then test a sample order on mobile.",
      ],
      [
        "Order management",
        "We walk your team through packing, dispatch and returns. If you sell on TikTok Shop, we can check whether your stock can sync.",
      ],
    ],
    faq: [
      [
        "Can you migrate my existing catalogue?",
        "We check a sample export for product images, variants and SKUs before importing the rest. We also map old product links to the new store.",
      ],
      [
        "Who handles stock and refunds?",
        "Your team keeps control in Shopify. We configure access and show you how to adjust quantities, issue a refund and decide whether to restock an item.",
      ],
      [
        "Can customers collect locally?",
        "Yes, where your store setup supports it. We can configure pickup locations, preparation times and collection instructions.",
      ],
    ],
    related: ["tiktok", "branding", "software"],
  },
  tiktok: {
    path: "/tiktok-shop",
    name: "TikTok Shop",
    title: "TikTok Shop setup for UK sellers",
    intro:
      "Get your products ready to sell from a video. We help with seller onboarding, product listings and Shopify integration, then check how orders reach your team.",
    question: "Ready for your first order?",
    features: [
      [
        "Seller setup",
        "We help you prepare your account details, warehouse address and returns settings. TikTok reviews your application.",
      ],
      [
        "Shoppable listings",
        "We match product photos, categories, sizes and colours to the right variants so viewers can buy what they see.",
      ],
      [
        "Store connection",
        "We test stock changes and order routing with a sample product before connecting the wider catalogue.",
      ],
    ],
    faq: [
      [
        "What do I need for verification?",
        "Requirements depend on your seller type. We review the current list in Seller Centre with you. You submit identity and business documents directly to TikTok.",
      ],
      [
        "Will my Shopify stock sync?",
        "That depends on your connector, inventory locations and SKU setup. We check which system owns the stock count and test changes in both stores.",
      ],
      [
        "Can you help with setup only?",
        "Yes. We can hand over the verified setup, product listing process and fulfilment checks for your team to manage.",
      ],
    ],
    related: ["shop", "branding"],
  },
  software: {
    path: "/bespoke-software-development",
    name: "Bespoke software",
    title: "Bespoke software development for UK businesses",
    intro:
      "If your team copies the same details from a form into a spreadsheet and then into an email, we can build one system to handle that work.",
    question: "Where does the work slow down?",
    features: [
      [
        "Capture details once",
        "We map the fields your team needs and check them at the point of entry, while the person filling in the form can still correct them.",
      ],
      [
        "Route decisions",
        "Give staff a queue of requests, the supporting information and a clear way to approve or return each one.",
      ],
      [
        "Use the result",
        "An approved record can populate a register, trigger a confirmation or pass to an existing system through its API.",
      ],
    ],
    faq: [
      [
        "Can you connect our existing software?",
        "We check API access, export formats and licence restrictions first. Where a live connection is unavailable, a scheduled file import may be enough.",
      ],
      [
        "How do you scope a build?",
        "Bring one example of a task your team repeats. We trace the steps, agree the exceptions and identify the smallest useful workflow to build first.",
      ],
      [
        "Can permissions differ by role?",
        "Yes. We agree who can view, change, approve and export records, then test those actions with each role.",
      ],
    ],
    related: ["training", "cms", "web"],
  },
  cms: {
    path: "/custom-cms-development",
    name: "Custom CMS",
    title: "Custom CMS development",
    intro:
      "Change a treatment price, add a class or publish a new service from your own dashboard. We build editing tools around the updates your team makes most often.",
    question: "What should your team control?",
    features: [
      [
        "Everyday updates",
        "Edit structured fields for names, prices and availability. Your website handles the layout across desktop and mobile.",
      ],
      [
        "Review before publishing",
        "We can add draft previews and approval steps for changes that need a second pair of eyes.",
      ],
      [
        "Shared information",
        "Keep details like opening hours in one place so an edit can update every page that uses them.",
      ],
    ],
    faq: [
      [
        "Can different staff edit different sections?",
        "Yes. For example, reception can manage appointments while a manager controls prices and publishes new services.",
      ],
      [
        "Can I preview changes?",
        "We can include a private preview so editors can check a page before publishing it. We agree which types of content need this during planning.",
      ],
      [
        "How will we learn to use it?",
        "We plan handover around actual tasks, such as adding a service, changing an image and checking the result on a phone.",
      ],
    ],
    related: ["web", "software"],
  },
  training: {
    path: "/solutions/course-management",
    name: "Course management",
    title: "A training course booking system built for you",
    intro:
      "We build bespoke booking systems for training providers. Manage dates, signed forms and attendance together, from the first company enquiry to the final register.",
    question: "How does a booking become a register?",
    features: [
      [
        "Set the dates",
        "Publish public courses with available places or reserve a private session for one employer.",
      ],
      [
        "Collect learner details",
        "Let an organiser reserve several places and send each learner a separate form to complete and sign.",
      ],
      [
        "Prepare the register",
        "Check missing details before the course and give instructors an attendance list drawn from confirmed bookings.",
      ],
    ],
    faq: [
      [
        "Can a company book several learners?",
        "Yes. We can separate the paying company from individual attendees so the organiser can confirm names later.",
      ],
      [
        "Can learners sign forms online?",
        "Yes. We can collect signatures against a specific form version and show staff which applications are incomplete.",
      ],
      [
        "What if someone cancels?",
        "We agree when to release the place, who gets notified and whether a replacement learner needs to submit a new form.",
      ],
    ],
    related: ["software", "cms"],
  },
  hub: {
    path: "/what-we-build",
    name: "Our services",
    title: "Web design, branding and software services in Belfast",
    intro:
      "Start with the part of your business you want to improve. We work with businesses across Northern Ireland, the UK and Ireland.",
    question: "Which service fits your project?",
    features: [],
    faq: [
      [
        "Where should I start?",
        "If you need more enquiries, start with web design. If staff spend hours handling each enquiry, show us that process on a call.",
      ],
      [
        "Can you combine branding and web design?",
        "Yes. We can plan the identity and website together, then apply the same colours, type and logo files across your store and social channels.",
      ],
    ],
    related: [],
  },
} satisfies Record<string, Guide>;
export type ServiceKey = keyof typeof guides;

// Semrush UK keyword mapping and page briefs: docs/seo/KEYWORD_PAGE_MAPPING.csv.
import { phaseTwoPages } from "./seo-phase-two";
export type SeoPage = { path: `/${string}`; title:string; description:string; label:string; heading:string; intro:string; cta:string; whyTitle:string; why:string[]; features:[string,string][]; proof:{name:string;slug:string;image:string;alt:string;description:string}[]; approachTitle:string; approach:string[]; faq:[string,string][]; related:string[]; demo?:boolean };
export const seoPages: SeoPage[] = [
  {
    "path": "/industries/construction",
    "title": "Construction Website Design",
    "description": "Custom construction website design for contractors and building companies. Showcase completed projects, explain your capabilities and capture commercial enquiries.",
    "label": "Industries / Construction",
    "heading": "Construction website design",
    "intro": "Give clients, developers and procurement teams a clear view of what you build, where you work and why your company is the right choice. Bespoke websites for construction businesses across the UK and Ireland.",
    "cta": "Discuss your construction website",
    "whyTitle": "A website that demonstrates what you can deliver",
    "why": [
      "A construction website has a different job from a general trades website. It needs to communicate capability, project experience and the types of contracts you want to win before a prospect gets in touch.",
      "We structure your website around your actual sectors, services, completed work and enquiry process. Project pages can distinguish the scope of work, location, specialist skills and photographs without inventing accreditations or client endorsements."
    ],
    "features": [
      [
        "Project portfolios",
        "Organise completed projects by sector or service, with photographs, scope and relevant project information."
      ],
      [
        "Capabilities and sectors",
        "Make it easy to understand your commercial, residential or specialist construction offering."
      ],
      [
        "Commercial enquiries",
        "Route prospective clients to an appropriate enquiry form with project type, location and requirements."
      ],
      [
        "Editable project content",
        "Keep project pages, services and team information current using an agreed admin interface."
      ],
      [
        "Credentials and procurement",
        "Display genuine accreditations, insurance information or tender contacts where appropriate."
      ]
    ],
    "proof": [
      {
        "name": "ArbWorx NI",
        "slug": "arbworx-ni",
        "image": "/work/arbworx-desktop.jpg",
        "alt": "ArbWorx NI training website",
        "description": "Adjacent trade-sector experience: a custom arboriculture training website with course scheduling, signed applications and learner administration. It demonstrates how Briggs connects specialist industry content with the workflows behind it."
      }
    ],
    "approachTitle": "From project gallery to business system",
    "approach": [
      "Start with the work you want to win: larger commercial contracts, specialist subcontracting or private developments. We can agree the information a visitor needs before they make an enquiry.",
      "If your business needs private project records, document workflows or team dashboards, we can scope those separately from the public website. A portfolio site does not need an oversized management platform."
    ],
    "faq": [
      [
        "What should a construction company website include?",
        "A clear capabilities overview, relevant sectors, completed projects, contact routes and verified business credentials. The structure depends on your audience and services."
      ],
      [
        "Can we update completed projects ourselves?",
        "Yes, we can include project editing and image management in the agreed admin scope."
      ],
      [
        "Can you build a system for managing construction enquiries?",
        "We can design enquiry workflows and custom management tools. Advanced operational features are individually quoted."
      ]
    ],
    "related": [
      "/industries/tradesmen",
      "/bespoke-software-development",
      "/pricing"
    ]
  },
  {
    "path": "/industries/tradesmen",
    "title": "Web Design for Tradesmen & Trade Businesses",
    "description": "Custom web design for tradesmen across the UK and Ireland. Present your services, show completed work and help local customers request a quote.",
    "label": "Industries / Trades",
    "heading": "Web design for tradesmen",
    "intro": "A professional website that makes it easy for customers to find out what you do, see your work and request a quote. Built for independent tradespeople and small trade businesses.",
    "cta": "Discuss your trade website",
    "whyTitle": "Turn local interest into real enquiries",
    "why": [
      "When someone needs a tradesperson, they want to know whether you offer the right service, cover their area and can be trusted to do the work. Your website should answer those questions without forcing a customer to dig through pages.",
      "We build around the way you actually take on jobs: phone calls, written enquiries, photo uploads or a request for an estimate. Local service information should reflect the places you really serve, rather than dozens of duplicated town pages."
    ],
    "features": [
      [
        "Clear service pages",
        "Explain the work you offer and the jobs you want to take on, in plain language."
      ],
      [
        "Service areas",
        "Help customers understand your genuine coverage area."
      ],
      [
        "Before and after galleries",
        "Publish examples of your own completed work with useful descriptions."
      ],
      [
        "Quote enquiries",
        "Make it simple to contact you with the job details you need."
      ],
      [
        "Your own content controls",
        "Update services, photographs and business information without routine developer involvement."
      ]
    ],
    "proof": [
      {
        "name": "ArbWorx NI",
        "slug": "arbworx-ni",
        "image": "/work/arbworx-desktop.jpg",
        "alt": "ArbWorx NI arboriculture training website",
        "description": "Our work with an arboriculture training provider shows experience with trade-related audiences and practical workflows, from training course information to applications and administration. ArbWorx is a training provider rather than a domestic trade contractor."
      }
    ],
    "approachTitle": "Keep the website useful on the job",
    "approach": [
      "A small trade website can begin with a homepage, service pages, examples of work and a quote form. You don't need unnecessary functionality just to launch.",
      "If you need appointment booking, a customer portal or a job management tool, we can discuss an integration or a separate custom system."
    ],
    "faq": [
      [
        "Do you build websites for plumbers, electricians and builders?",
        "We can scope websites for these trades, with content and enquiry flows tailored to the services you actually provide."
      ],
      [
        "Will I rank first on Google in my town?",
        "No position can be guaranteed. We can build crawlable, relevant pages and support local search visibility, while rankings also depend on competition, reputation and other factors."
      ],
      [
        "How much does a tradesman website cost?",
        "Our standard website package is £495 with the first year of domain, professional email and SEO maintenance included, then £120/year from year two, subject to agreed scope. See our pricing page for the current package details."
      ]
    ],
    "related": [
      "/industries/construction",
      "/industries/plumbers",
      "/industries/electricians",
      "/industries/roofers",
      "/small-business-web-design",
      "/pricing"
    ]
  },
  {
    "path": "/bespoke-software-development",
    "title": "Bespoke Software Development UK",
    "description": "Bespoke software development from Briggs Digital Solutions in Belfast. Custom business applications, management systems, portals and integrations built around your workflows.",
    "label": "Services / Software",
    "heading": "Bespoke software development",
    "intro": "When off-the-shelf software doesn't fit how your business works, build around your actual requirements. We develop web applications, protected management systems and connected workflows from Belfast for businesses across the UK and Ireland.",
    "cta": "Discuss your software project",
    "whyTitle": "Build around the workflow, not the software",
    "why": [
      "Bespoke software is developed for a specific organisation or process rather than forcing every team to use the same features. It can be a good fit when work is spread across spreadsheets, repeated manual tasks or systems that don't share information.",
      "We begin with the existing workflow, the users involved, the information that needs to be stored and the decisions the system must support. We then agree what to automate, what to integrate and what should remain a manual decision."
    ],
    "features": [
      [
        "Operational dashboards",
        "Bring the records, actions and status information your team needs into a protected workspace."
      ],
      [
        "Custom content management",
        "Manage structured website content, services, catalogues or schedules without exposing unnecessary controls."
      ],
      [
        "Portals and permissions",
        "Define user roles, access boundaries and workflows around the people who use the system."
      ],
      [
        "Integrations",
        "Connect appropriate payment, email, booking or other service providers where the project requires it."
      ],
      [
        "Data and process design",
        "Agree data models, validation, workflow states and exports before building operational features."
      ]
    ],
    "proof": [
      {
        "name": "ArbWorx NI",
        "slug": "arbworx-ni",
        "image": "/work/arbworx-desktop.jpg",
        "alt": "ArbWorx NI course management website",
        "description": "Course catalogue, session scheduling, signed applications, capacity-controlled confirmations and learner records."
      },
      {
        "name": "School of Thought NI",
        "slug": "school-of-thought-ni",
        "image": "/work/schoolofthought-desktop.jpg",
        "alt": "School of Thought NI education website",
        "description": "A public education website connected to protected administration for learning content, timetables, communications and payment workflows."
      }
    ],
    "approachTitle": "Scope the system before writing code",
    "approach": [
      "Discovery establishes what the business needs, how users interact with it and which existing systems should stay. We agree features, responsibilities, integration boundaries and acceptance criteria before development.",
      "Software is custom quoted. Security, access control, ongoing hosting, maintenance, support and data handling need to be defined for the specific system rather than treated as one universal package."
    ],
    "faq": [
      [
        "What is bespoke software development?",
        "It is the design and development of software for a specific set of business requirements, which can include workflows, dashboards, integrations and data management."
      ],
      [
        "Can bespoke software replace spreadsheets?",
        "It can when the spreadsheet workflow is understood and the requirements are appropriate. Existing records, permissions and migration requirements must be assessed."
      ],
      [
        "How much does bespoke software cost?",
        "It depends on complexity, integrations, data migration and operational requirements. We provide a project-specific quotation."
      ]
    ],
    "related": [
      "/solutions/course-management",
      "/custom-cms-development",
      "/what-we-build"
    ]
  },
  {
    "path": "/small-business-web-design",
    "title": "Small Business Website Design UK",
    "description": "Custom small business website design from Briggs. Up to eight pages and an editable admin panel in our standard package, with booking and e-commerce options.",
    "label": "Services / Websites",
    "heading": "Small business website design",
    "intro": "A website that feels like your business, not somebody else's template. We design and develop websites for small businesses across Northern Ireland, the UK and Ireland, with the option to manage your own content.",
    "cta": "Discuss your business website",
    "whyTitle": "Make your business clear, credible and easy to contact",
    "why": [
      "Your website needs to explain what you offer, who you serve and how customers can take the next step. We start with your customer journey and business priorities before deciding the page structure or visual design.",
      "The standard Briggs website brief is up to eight pages with an editable admin panel. Booking, e-commerce and more complex business workflows can be scoped separately so that you pay for what your project actually needs."
    ],
    "features": [
      [
        "Custom design",
        "A visual identity and page hierarchy shaped around your business rather than a preselected theme."
      ],
      [
        "Clear website structure",
        "Service information, about content, work examples and contact routes tailored to what customers need."
      ],
      [
        "Mobile-first experience",
        "Layouts designed for phone, tablet and desktop visitors."
      ],
      [
        "Editable content",
        "An admin interface for the agreed content types, such as ordinary text and images."
      ],
      [
        "Search foundations",
        "Descriptive metadata, crawlable content and meaningful internal links; no guaranteed ranking claims."
      ]
    ],
    "proof": [
      {
        "name": "Lustra Beauty Clinic",
        "slug": "lustra-beauty-clinic",
        "image": "/work/lustra-desktop.jpg",
        "alt": "Lustra Beauty Clinic website",
        "description": "A custom clinic website with editable treatments, prices and approved results photography."
      },
      {
        "name": "David Browne Murray",
        "slug": "david-browne-murray",
        "image": "/work/dbm-desktop.jpg",
        "alt": "David Browne Murray musician website",
        "description": "A distinctive artist website supported by an administration system for gigs, releases and audience communications."
      }
    ],
    "approachTitle": "Start with a website. Add what your business needs.",
    "approach": [
      "A brochure website may be enough for a business that takes enquiries by phone or email. Appointment-led businesses may need a booking provider; retailers may need an online store.",
      "Use the pricing page to compare our packages or the website cost calculator to identify an indicative fit. More than eight pages or advanced systems are custom quoted."
    ],
    "faq": [
      [
        "How much does a small business website cost?",
        "The standard Briggs package is £495, with up to eight pages, an editable admin panel and first-year domain, professional email and SEO maintenance included. Annual renewal is £120 from year two. The agreed scope and other charges are confirmed in your quote."
      ],
      [
        "Do you work with businesses outside Belfast?",
        "Yes. Briggs is based in Belfast and can deliver projects remotely across the UK and Ireland."
      ],
      [
        "Can I edit the website after launch?",
        "Yes, within the agreed content management scope. Try the sample admin demonstration below to see the concept."
      ]
    ],
    "related": [
      "/pricing",
      "/website-cost-calculator",
      "/industries/tradesmen",
      "/business-grants",
      "/industries/startups",
      "/ecommerce-web-design"
    ],
    "demo": true
  },
  {
    "path": "/industries/aesthetics",
    "title": "Aesthetic Clinic Website Design",
    "description": "Custom aesthetic clinic website design with treatment pages, editable pricing, results galleries and booking integrations. Explore our Lustra Beauty Clinic project.",
    "label": "Industries / Aesthetics",
    "heading": "Aesthetic clinic website design",
    "intro": "Help prospective clients understand your treatments and take the next step with confidence. We design websites and content systems around the way clinics communicate, organise their services and receive enquiries.",
    "cta": "Discuss your clinic website",
    "whyTitle": "A website that reflects the standard of your clinic",
    "why": [
      "An aesthetics website should make treatment information easy to find, present prices or consultation requirements clearly and give visitors an appropriate route to contact or book with the clinic.",
      "The clinic also needs a manageable way to keep its offering up to date. Treatments, skincare collections, reviews and photographs should be organised rather than scattered across hardcoded pages."
    ],
    "features": [
      [
        "Treatment directory",
        "Structure treatment categories and individual services around the clinic's actual offering."
      ],
      [
        "Editable guide prices",
        "Update agreed pricing information from an admin workspace."
      ],
      [
        "Results galleries",
        "Support deliberate review and publication of appropriate, consented photographs."
      ],
      [
        "Booking routes",
        "Connect an external appointment provider or scope a suitable booking integration."
      ],
      [
        "Clinic content",
        "Present practitioners, policies and skincare information with clear ownership and review responsibilities."
      ]
    ],
    "proof": [
      {
        "name": "Lustra Beauty Clinic",
        "slug": "lustra-beauty-clinic",
        "image": "/work/lustra-desktop.jpg",
        "alt": "Lustra Beauty Clinic custom aesthetics website",
        "description": "Our Armagh clinic project includes treatment and pricing management, skincare content, controlled publication of results photographs and external booking routes."
      }
    ],
    "approachTitle": "Keep sensitive content under your control",
    "approach": [
      "A clinic website is not automatically a clinical records system. Patient records, medical data and consultation workflows require separate security and privacy assessment.",
      "We agree which content can be managed through the website, which photographs can be published and how booking or enquiry data should be handled. The clinic remains responsible for accurate treatment information, consent and applicable advertising requirements."
    ],
    "faq": [
      [
        "Can we edit treatment prices ourselves?",
        "Yes, if included in the agreed management scope. Lustra demonstrates this functionality."
      ],
      [
        "Can you connect our existing booking provider?",
        "We can assess integration options or provide a suitable external booking route. Provider fees and access requirements are confirmed separately."
      ],
      [
        "Can we publish before and after photographs?",
        "We can build controlled galleries; the clinic must ensure appropriate consent, privacy and compliance with applicable rules before publishing."
      ]
    ],
    "related": [
      "/small-business-web-design",
      "/custom-cms-development",
      "/industries/beauty-salons",
      "/industries/dentists",
      "/pricing"
    ]
  },
  {
    "path": "/industries/education",
    "title": "School & Education Website Design",
    "description": "Custom school and education website design for learning providers, with accessible content, timetables, parent information and bespoke administration.",
    "label": "Industries / Education",
    "heading": "School website design",
    "intro": "Help families, learners and education professionals find clear information and contact the right people. Build a website around your school or learning organisation, with practical controls for the staff who maintain it.",
    "cta": "Discuss your education website",
    "whyTitle": "Useful information for the people who need it",
    "why": [
      "School and education websites serve several audiences. Families need clear services and contacts, learners need relevant information, and professionals may need a different enquiry route.",
      "We organise content around those audiences and the tasks staff perform, rather than putting every update into a single generic news feed."
    ],
    "features": [
      [
        "Learning and service pages",
        "Organise programmes, learning areas and services so families can find relevant information."
      ],
      [
        "Timetables and updates",
        "Publish current session information, notices and news."
      ],
      [
        "Staff editing workflows",
        "Agree who can manage content and how updates are reviewed."
      ],
      [
        "Parent and professional enquiries",
        "Provide distinct contact routes where appropriate."
      ],
      [
        "Communications and integrations",
        "Scope consent-based updates, payments or other workflows separately."
      ]
    ],
    "proof": [
      {
        "name": "School of Thought NI",
        "slug": "school-of-thought-ni",
        "image": "/work/schoolofthought-desktop.jpg",
        "alt": "School of Thought NI learning support website",
        "description": "A learning support website in Strabane with a bespoke administration workspace, timetables, service content, consent-based communications and payment-management workflows."
      }
    ],
    "approachTitle": "Design for clarity and responsibility",
    "approach": [
      "Accessibility and clear navigation should inform the design from the beginning. We agree the content owners, publication requirements and any accessibility or statutory requirements applicable to your organisation.",
      "Safeguarding, pupil records and sensitive educational data require distinct assessment. A public website should not become an unplanned student records system."
    ],
    "faq": [
      [
        "Can staff update the school website?",
        "We can include protected editing tools for agreed content and staff roles."
      ],
      [
        "Can a school website include timetables?",
        "Yes, as structured informational content or a more advanced workflow if required."
      ],
      [
        "Can you build a website for a private learning provider?",
        "Yes, our School of Thought NI project demonstrates experience with a personalised learning support organisation."
      ]
    ],
    "related": [
      "/solutions/course-management",
      "/bespoke-software-development",
      "/custom-cms-development"
    ]
  },
  {
    "path": "/solutions/course-management",
    "title": "Bespoke Course Management Software",
    "description": "Custom course management software for training providers, from course listings and applications to scheduling, learner records and administration.",
    "label": "Solutions / Training",
    "heading": "Course management software",
    "intro": "Connect the public course catalogue to the administration behind it. We build bespoke course management systems for training providers that need their own processes, rather than another generic subscription product.",
    "cta": "Discuss your training system",
    "whyTitle": "From published course to confirmed learner",
    "why": [
      "Training organisations may need to publish dates, manage applications, check capacity and prepare records for delivery. When those tasks live in disconnected spreadsheets and email inboxes, the workflow can become difficult to maintain.",
      "A bespoke system can connect these steps around the provider's actual rules. Applications, confirmed places, attendance and payment status should be distinct where the business requires it."
    ],
    "features": [
      [
        "Course catalogue",
        "Organise courses, categories, entry requirements and public information."
      ],
      [
        "Sessions and capacity",
        "Manage upcoming dates and the number of confirmed learners."
      ],
      [
        "Applications",
        "Collect required information and route submissions through the agreed review process."
      ],
      [
        "Learner administration",
        "Keep appropriate course and learner records within agreed permissions and retention rules."
      ],
      [
        "Records and exports",
        "Produce useful registers or exports around the organisation's operational requirements."
      ]
    ],
    "proof": [
      {
        "name": "ArbWorx NI",
        "slug": "arbworx-ni",
        "image": "/work/arbworx-desktop.jpg",
        "alt": "ArbWorx NI course catalogue and training system",
        "description": "A bespoke arboriculture training platform for published courses, signed applications, capacity-controlled confirmations and course records. Its invoicing and payment collection remain independent of the website."
      }
    ],
    "approachTitle": "A system around your training operation",
    "approach": [
      "Course management software is different from a learning management system that delivers lessons and assessments. Our focus here is the administration of courses, schedules, applicants and records; online learning delivery would need separate scoping.",
      "We define user roles, data collection, application states, record retention and integrations with the training provider before development."
    ],
    "faq": [
      [
        "Is this a ready-made course management product?",
        "No. Briggs builds a custom system to an agreed brief and quotation."
      ],
      [
        "Can you manage course bookings and applications?",
        "Yes, subject to scope. Applications and confirmed places can be separate stages, as demonstrated by ArbWorx."
      ],
      [
        "Can the system take payments?",
        "Payment integration can be assessed as part of the project. ArbWorx's implemented workflow keeps payment collection independent."
      ]
    ],
    "related": [
      "/bespoke-software-development",
      "/industries/education",
      "/custom-cms-development"
    ]
  },
  {
    "path": "/custom-cms-development",
    "title": "Bespoke CMS & Custom CMS Development",
    "description": "Bespoke CMS development for businesses that need structured content, custom editing workflows and protected administration built around their website.",
    "label": "Services / Content management",
    "heading": "Bespoke CMS development",
    "intro": "Give your team control of the website content they actually need to manage. We build custom content management systems around your services, records and editorial workflow.",
    "cta": "Discuss your content management system",
    "whyTitle": "Not every business needs the same dashboard",
    "why": [
      "A content management system (CMS) lets people update a website without directly editing code. A bespoke CMS can provide structured controls for a particular business, such as treatments and prices, course schedules or gig listings.",
      "A standard website editor is often enough for ordinary pages. More complex editorial workflows, publishing controls and permissions need to be scoped around the organisation rather than included automatically in a basic website package."
    ],
    "features": [
      [
        "Structured content",
        "Define content types that reflect your actual website and business."
      ],
      [
        "Editing controls",
        "Provide clear forms for the text, images and records staff need to manage."
      ],
      [
        "Publication workflows",
        "Separate drafts and published content when appropriate."
      ],
      [
        "Access and roles",
        "Agree the users who can edit, review or publish content."
      ],
      [
        "Connected public experience",
        "Render approved content on the website from the agreed data model."
      ]
    ],
    "proof": [
      {
        "name": "Lustra Beauty Clinic",
        "slug": "lustra-beauty-clinic",
        "image": "/work/lustra-desktop.jpg",
        "alt": "Lustra clinic website",
        "description": "Structured treatment information, pricing, skincare and controlled results publishing."
      },
      {
        "name": "David Browne Murray",
        "slug": "david-browne-murray",
        "image": "/work/dbm-desktop.jpg",
        "alt": "David Browne Murray artist website",
        "description": "Artist content, recurring performances, releases and publishing workflows."
      }
    ],
    "approachTitle": "Try the concept yourself",
    "approach": [
      "The interactive example illustrates the distinction between draft content and what visitors actually see. A real CMS needs authentication, persistent data, appropriate validation and access controls; the demonstration is not a deployed CMS.",
      "We agree the editing scope and ongoing responsibilities before building the system. More advanced content and business management workflows are custom quoted."
    ],
    "faq": [
      [
        "What is a bespoke CMS?",
        "A content management system designed for a particular website or organisation's content types and editing needs."
      ],
      [
        "Is a bespoke CMS always better than an existing platform?",
        "No. An established platform may fit standard requirements. Custom development is useful when the workflows or controls justify it."
      ],
      [
        "Can I manage prices, services and images?",
        "Yes, where those content types are included in the agreed system scope."
      ]
    ],
    "related": [
      "/bespoke-software-development",
      "/small-business-web-design",
      "/pricing"
    ],
    "demo": true
  },
  {
    "path": "/industries/musicians",
    "title": "Websites for Musicians & Artists",
    "description": "Custom websites for musicians and independent artists, with gig listings, music releases, booking enquiries and fan communication options.",
    "label": "Industries / Music",
    "heading": "Websites for musicians",
    "intro": "A home for your music that you control. Bring performances, releases, media and booking enquiries together in a website built around your career as an independent artist.",
    "cta": "Discuss your artist website",
    "whyTitle": "Your own home beyond social media",
    "why": [
      "An artist website gives fans and industry contacts a stable place to find music, dates, media and booking information. Streaming links and social profiles can complement it rather than replace it.",
      "We design the public experience around the artist's identity and can agree the editing workflow needed to keep performances and releases up to date."
    ],
    "features": [
      [
        "Gig listings",
        "Publish upcoming shows, venues and ticket or entry information."
      ],
      [
        "Music releases",
        "Present releases and links to streaming or purchase platforms."
      ],
      [
        "Artist media",
        "Manage biography, videos and selected photographs."
      ],
      [
        "Booking enquiries",
        "Give promoters and event organisers a direct contact route."
      ],
      [
        "Fan communication",
        "Scope consent-based mailing list and publishing workflows when needed."
      ]
    ],
    "proof": [
      {
        "name": "David Browne Murray",
        "slug": "david-browne-murray",
        "image": "/work/dbm-desktop.jpg",
        "alt": "David Browne Murray musician website",
        "description": "A custom artist platform with recurring gigs, venue records, release import drafts, booking enquiries and direct-to-fan email marketing."
      }
    ],
    "approachTitle": "A website that keeps up with your performances",
    "approach": [
      "A basic artist site may simply need a biography, media, releases and a contact route. A busy performer may need recurring event rules, date exceptions and a more structured administration system.",
      "Advanced gig management and email marketing are separate scope decisions; we won't imply every standard website includes the full artist platform."
    ],
    "faq": [
      [
        "Can musicians update their own gig dates?",
        "Yes, if gig management is part of the agreed system."
      ],
      [
        "Can you connect Spotify and other music platforms?",
        "We can provide platform links and assess appropriate integrations. Import and publishing workflows are custom scoped."
      ],
      [
        "Can fans join an email list?",
        "A consent-based mailing list integration can be included where appropriate."
      ]
    ],
    "related": [
      "/custom-cms-development",
      "/small-business-web-design",
      "/pricing"
    ]
  },
  ...phaseTwoPages
];
export function seoPage(path:string): SeoPage { const page=seoPages.find(p=>p.path===path); if(!page) throw new Error("Unknown SEO page: "+path); return page; }

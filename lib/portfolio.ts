/** Portfolio order is deliberate. First project = homepage feature. All claims and URLs are verified. */
export const portfolioProjects = [
  {
    slug: "lustra",
    name: "Lustra Beauty Clinic",
    titleLines: ["Lustra", "Beauty Clinic"],
    category: "Beauty & aesthetics / Armagh",
    headline: "Clinic website + treatment catalogue",
    description: "An elegant clinic website bringing treatments, guide prices, results and clear enquiry routes together in one place.",
    url: "https://www.lustrabeautyclinic.com/",
    year: "2026",
    desktopImage: "/work/lustra-desktop.jpg",
    secondaryImage: "/work/lustra-treatments.jpg",
    mobileImage: "/work/lustra-mobile.jpg",
    features: [
      { icon: "globe", title: "Custom Website", detail: "Clinic branding" },
      { icon: "file", title: "Treatments", detail: "Services & prices" },
      { icon: "chart", title: "Results Gallery", detail: "Real clinic work" },
      { icon: "mail", title: "Enquiries", detail: "Direct contact" },
      { icon: "calendar", title: "Find the Clinic", detail: "Contact & directions" },
    ],
  },
  {
    slug: "arbworx",
    name: "ArbWorx NI",
    titleLines: ["ArbWorx", "NI"],
    category: "Arboriculture training / Northern Ireland",
    headline: "Training website + course information",
    description: "A practical training website with course details, upcoming dates and direct routes for individual and team enquiries.",
    url: "https://www.arbworxni.com/",
    year: "2026",
    desktopImage: "/work/arbworx-desktop.jpg",
    mobileImage: "/work/arbworx-mobile.jpg",
  },
  {
    slug: "dbm",
    name: "David Browne Murray",
    titleLines: ["David Browne", "Murray"],
    category: "Music / Ireland",
    headline: "Musician website + digital platform",
    description: "An artist website designed around music, gigs, releases, booking enquiries and fan connections.",
    url: "https://dbm-website-ebon.vercel.app/",
    year: "2026",
    desktopImage: "/dbm_desktop_hero.png",
    mobileImage: "/dbm_mobile_mockup.png",
  },
] as const;

export const featuredProject = portfolioProjects[0];
export const otherProjects = portfolioProjects.slice(1);

import type { MetadataRoute } from "next";
import { portfolioProjects, caseStudyPath } from "@/lib/portfolio";
import { seoPages } from "@/lib/seo-pages";
import { guides } from "@/lib/seo-guides";
import { absoluteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: absoluteUrl("/"), changeFrequency: "monthly", priority: 1 },
    { url: absoluteUrl("/work"), changeFrequency: "monthly", priority: 0.9 },
    ...portfolioProjects.map(project => ({ url: absoluteUrl(caseStudyPath(project)), changeFrequency: "monthly" as const, priority: 0.8 })),
    { url: absoluteUrl("/industries"), changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/resources"), changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/what-we-build"), changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/how-we-work"), changeFrequency: "monthly", priority: 0.7 },
    { url: absoluteUrl("/pricing"), changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/website-cost-calculator"), changeFrequency: "monthly", priority: 0.8 },
    ...seoPages.map(page => ({ url: absoluteUrl(page.path), changeFrequency: "monthly" as const, priority: 0.8 })),
    { url: absoluteUrl("/guides/website-design-cost"), changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/business-grants"), changeFrequency: "weekly", priority: 0.8 },
    ...guides.map(guide=>({url:absoluteUrl(guide.path),changeFrequency:"monthly" as const,priority:0.8})),
    { url: absoluteUrl("/start-a-project"), changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/privacy"), changeFrequency: "yearly", priority: 0.2 },
    { url: absoluteUrl("/terms"), changeFrequency: "yearly", priority: 0.2 },
  ];
}

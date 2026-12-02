import portfolio from "./portfolio.json";

export type PortfolioAdminScreen = {
  id: string;
  label: string;
  path: string;
  output: string;
  published: boolean;
  redactSelectors?: string[];
};

export type PortfolioProject = (typeof portfolio.projects)[number];

/** The JSON file is also consumed directly by the Playwright scripts. */
export const portfolioProjects = portfolio.projects;
export const featuredProject = portfolioProjects.find((project) => project.slug === portfolio.featuredProject) ?? portfolioProjects[0];
export const otherProjects = portfolioProjects.filter((project) => project.slug !== featuredProject.slug);

export function publishedAdminScreens(project: PortfolioProject): PortfolioAdminScreen[] {
  if (!("adminCapture" in project) || !project.adminCapture) return [];
  return project.adminCapture.screens.filter((screen) => screen.published) as PortfolioAdminScreen[];
}

export function caseStudyPath(project: PortfolioProject): `/work/${string}` { return `/work/${project.caseSlug}`; }

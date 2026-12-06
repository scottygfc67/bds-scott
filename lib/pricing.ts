// Owner's working commercial brief, 2026-12-06. Shared by pricing and calculator.
export const ANNUAL_RENEWAL = 120;
export const MAX_STANDARD_PAGES = 8;
export const packages = [
  { id: "business", number: "01", name: "Business website", price: 495, description: "A professional online presence you can manage yourself.", features: ["Up to 8 website pages", "Editable admin panel", "Responsive custom design"], href: "/start-a-project" },
  { id: "booking", number: "02", name: "Website + booking", price: 750, description: "For businesses that need an online appointment journey.", features: ["Business website", "Booking provider integration", "Customer booking journey"], href: "/start-a-project" },
  { id: "ecommerce", number: "03", name: "E-commerce website", price: 1000, description: "A storefront designed around your products and customers.", features: ["Online storefront", "Product management", "Checkout integration"], href: "/start-a-project" },
] as const;
export type PackageId = (typeof packages)[number]["id"];
export const formatGBP = (value: number) => new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP", maximumFractionDigits: 0 }).format(value);
export function recommendPackage(input: { pages: number; booking: boolean; ecommerce: boolean; advanced: boolean }) {
  if (input.advanced || input.pages > MAX_STANDARD_PAGES || (input.booking && input.ecommerce)) return null;
  return packages.find(p => p.id === (input.ecommerce ? "ecommerce" : input.booking ? "booking" : "business"))!;
}

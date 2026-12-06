// Proposed genuine campaign: review the date and commercial terms before publishing.
// One fixed deadline across all pricing pages; never reset on refresh or a new visitor.
export const WEBSITE_OFFER_END = "2026-12-13T23:59:00Z";
export const WEBSITE_OFFER_END_LABEL = "13 December 2026 at 11:59pm UK time";
export function offerSecondsRemaining(nowSeconds: number) {
  return Math.max(0, Math.floor(Date.parse(WEBSITE_OFFER_END) / 1000) - nowSeconds);
}

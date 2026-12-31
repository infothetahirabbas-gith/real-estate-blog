// Local photography for the platform. Files live in public/images and are
// documented with provenance in docs/image-sources.md. No hotlinks.

export interface SiteImage {
  src: string;
  alt: string;
}

export const heroImage: SiteImage = { src: "/images/hero.webp", alt: "A modern luxury home with warm interior light at dusk, surrounded by lawn and trees" };

export const countryImages: Record<string, SiteImage> = {
  usa: { src: "/images/country-usa.webp", alt: "The Chicago skyline rising over the Chicago River in the United States" },
  uk: { src: "/images/country-uk.webp", alt: "Tower Bridge and the Shard over the River Thames in London, United Kingdom" },
  canada: { src: "/images/country-canada.webp", alt: "The CN Tower rising above the Toronto skyline in Canada" },
  australia: { src: "/images/country-australia.webp", alt: "Sydney Opera House on the harbour with the city skyline behind, Australia" },
};

export const categoryImages: Record<string, SiteImage> = {
  buying: { src: "/images/category-buying.webp", alt: "A buyer receiving the keys to a newly purchased home" },
  selling: { src: "/images/category-selling.webp", alt: "A sold sign standing in front of a house" },
  renting: { src: "/images/category-renting.webp", alt: "A residential apartment building with balconies" },
  investing: { src: "/images/category-investing.webp", alt: "An aerial view of a city and its housing at sunset, representing property investment" },
  mortgages: { src: "/images/category-mortgages.webp", alt: "A borrower signing mortgage documents at a table" },
  "property-management": { src: "/images/category-property-management.webp", alt: "A maintenance worker on ropes cleaning and inspecting a building facade" },
  "commercial-real-estate": { src: "/images/category-commercial-real-estate.webp", alt: "A modern glass commercial office building" },
  "residential-real-estate": { src: "/images/category-residential-real-estate.webp", alt: "An aerial view of suburban family homes, lawns and streets" },
  "market-insights": { src: "/images/category-market-insights.webp", alt: "An aerial view of the Tulsa skyline and surrounding neighbourhoods" },
  "property-law": { src: "/images/category-property-law.webp", alt: "Property legal documents being reviewed and signed" },
  "property-taxes": { src: "/images/category-property-taxes.webp", alt: "Tax documents and a calculator used for property taxes" },
  "home-improvement": { src: "/images/category-home-improvement.webp", alt: "Hands painting a wall with rollers during a home renovation" },
  "home-design": { src: "/images/category-home-design.webp", alt: "A modern living room with considered interior design" },
  "real-estate-technology": { src: "/images/category-real-estate-technology.webp", alt: "Buyers wearing virtual reality headsets on a guided home tour" },
  "real-estate-careers": { src: "/images/category-real-estate-careers.webp", alt: "A real estate agent showing a home to clients" },
  "luxury-real-estate": { src: "/images/category-luxury-real-estate.webp", alt: "A luxury home with a swimming pool" },
  "property-development": { src: "/images/category-property-development.webp", alt: "New housing under construction with cranes on site" },
  "vacation-rentals": { src: "/images/category-vacation-rentals.webp", alt: "A small cabin on a forest lake, representing a vacation rental" },
  "property-insurance": { src: "/images/category-property-insurance.webp", alt: "Hands carefully holding a small wooden model house, representing home insurance" },
  news: { src: "/images/category-news.webp", alt: "A stack of newspapers carrying the latest property news" },
};

export const guideImages: SiteImage[] = [
  { src: "/images/guide-01.webp", alt: "A detached family house with a front garden" },
  { src: "/images/guide-02.webp", alt: "A bright modern kitchen interior" },
  { src: "/images/guide-03.webp", alt: "An apartment balcony overlooking a city skyline at night" },
  { src: "/images/guide-04.webp", alt: "A house shaped keyring and key above rolled banknotes" },
  { src: "/images/guide-05.webp", alt: "A calm bedroom interior in natural light" },
  { src: "/images/guide-06.webp", alt: "A row of townhouses along a street" },
  { src: "/images/guide-07.webp", alt: "A modern bathroom interior" },
  { src: "/images/guide-08.webp", alt: "An aerial view of houses in a suburban neighbourhood" },
  { src: "/images/guide-09.webp", alt: "A stone patio with outdoor seating and a fire pit beside a home" },
  { src: "/images/guide-10.webp", alt: "City apartment buildings lit up at dusk" },
  { src: "/images/guide-11.webp", alt: "A handshake sealing a property agreement" },
  { src: "/images/guide-12.webp", alt: "A cottage in a countryside landscape" },
];

export const sectionImages: Record<string, SiteImage> = {
  calculators: { src: "/images/section-calculators.webp", alt: "A calculator beside printed mortgage figures and a laptop" },
  glossary: { src: "/images/section-glossary.webp", alt: "An open dictionary with reading glasses resting on the page" },
  research: { src: "/images/section-research.webp", alt: "A laptop, phone and printed charts used for property research" },
  newsletter: { src: "/images/section-newsletter.webp", alt: "A metal mailbox for receiving letters and newsletters" },
};

/** The image that belongs to an article: its own thumbnail first, then its
    category image. Never a positional guide-pool image, which mismatched
    related-guide thumbnails to unrelated topics. */
export function articleImageFor(a: { image?: SiteImage; categorySlug: string }): SiteImage {
  return a.image ?? categoryImages[a.categorySlug] ?? heroImage;
}

/** Pick a guide image by index, wrapping safely for any integer. */
export function guideImageForIndex(index: number): SiteImage {
  const count = guideImages.length;
  const safe = Number.isFinite(index) ? Math.trunc(index) : 0;
  return guideImages[((safe % count) + count) % count];
}

// Single source of truth for branding. Tahir will supply the final brand name;
// renaming the publication is this one edit (plus domain and social handles).
export const brand = {
  name: "Property Atlas",
  isWorkingName: false,
  tagline: "Global real estate knowledge, explained clearly",
  description:
    "A premium international real estate publication covering buying, selling, renting, investing, mortgages, property management, market insights and home design across the United States, United Kingdom, Canada and Australia.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://real-estate-blog-global.vercel.app",
  email: "",
  social: [] as { label: string; href: string }[],
};

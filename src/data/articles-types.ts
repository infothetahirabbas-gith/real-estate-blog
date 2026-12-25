export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface Article {
  slug: string;
  title: string;
  categorySlug: string;
  subcategory: string;
  country: string;
  excerpt: string;
  readingMinutes: number;
  publishedAt: string;
  updatedAt: string;
  featured?: boolean;
  sections: ArticleSection[];
  checklist: string[];
  sources: { label: string; url: string }[];
}


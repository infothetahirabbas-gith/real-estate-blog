export interface ArticleSubsection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: { headers: string[]; rows: string[][] };
  subsections?: ArticleSubsection[];
}

export interface ArticleFaq { question: string; answer: string }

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
  seoTitle?: string;
  metaDescription?: string;
  quickAnswer?: string;
  image?: { src: string; alt: string };
  faqs?: ArticleFaq[];
  internalLinks?: { label: string; href: string }[];
  sections: ArticleSection[];
  checklist: string[];
  sources: { label: string; url: string }[];
}


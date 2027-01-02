import type { Article } from "./articles-types";
import { articlesPart1 } from "./articles-part1";
import { articlesPart2 } from "./articles-part2";
import { articles20261230 } from "./articles-2026-12-30";
import { articles20261231 } from "./articles-2026-12-31";
import { articles20270101 } from "./articles-2027-01-01";
import { articles20270102 } from "./articles-2027-01-02";

export type { Article, ArticleSection, ArticleFaq } from "./articles-types";
export const articles: Article[] = [...articles20270102, ...articles20270101, ...articles20261231, ...articles20261230, ...articlesPart1, ...articlesPart2];

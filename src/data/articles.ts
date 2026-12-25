import type { Article } from "./articles-types";
import { articlesPart1 } from "./articles-part1";
import { articlesPart2 } from "./articles-part2";

export type { Article, ArticleSection } from "./articles-types";
export const articles: Article[] = [...articlesPart1, ...articlesPart2];

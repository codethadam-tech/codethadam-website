/**
 * CodeThadam Insights / Technology Blog
 *
 * Add verified articles here with real publication dates and authors.
 * Never add fabricated articles or placeholder dates.
 *
 * Article shape:
 * {
 *   slug: string,
 *   title: string,
 *   category: string,
 *   publishedAt: string (ISO YYYY-MM-DD),
 *   author: string,
 *   readTime: string,
 *   excerpt: string,
 *   content: string[],
 *   tags: string[],
 * }
 */
export const articles = [];

export function getArticleBySlug(slug) {
  return articles.find((a) => a.slug === slug);
}

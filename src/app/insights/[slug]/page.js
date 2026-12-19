import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { articles, getArticleBySlug } from "@/data/insights";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import { createMetadata, getArticleJsonLd } from "@/lib/seo";

export async function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};

  return createMetadata({
    title: article.title,
    description: article.excerpt,
    path: `/insights/${article.slug}`,
    type: "article",
  });
}

export default async function ArticleDetailPage({ params }) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const related = articles
    .filter((a) => a.slug !== article.slug && a.category === article.category)
    .slice(0, 2);

  const jsonLd = getArticleJsonLd({
    title: article.title,
    description: article.excerpt,
    path: `/insights/${article.slug}`,
    datePublished: article.publishedAt,
    author: article.author,
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <article className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <Breadcrumbs
            items={[
              { label: "Insights", href: "/insights" },
              { label: article.title },
            ]}
          />
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[#525866]">
            <span className="text-[#A64821]">{article.category}</span>
            <span>&bull;</span>
            <time dateTime={article.publishedAt}>{article.publishedAt}</time>
            {article.readTime && (
              <>
                <span>&bull;</span>
                <span>{article.readTime}</span>
              </>
            )}
          </div>
          <h1 className="mt-4 text-3xl font-extrabold text-[#1E2128] sm:text-4xl">
            {article.title}
          </h1>
          {article.author && (
            <p className="mt-3 text-sm font-medium text-[#525866]">
              By {article.author}
            </p>
          )}

          <div className="mt-10 space-y-5 text-base leading-relaxed text-[#1E2128]">
            {article.content.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          {related.length > 0 && (
            <div className="mt-14 border-t border-[#E4E2DC] pt-10">
              <h2 className="text-xl font-bold text-[#1E2128]">
                Related Articles
              </h2>
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {related.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/insights/${item.slug}`}
                    className="rounded-xl border border-[#E4E2DC] bg-[#FAF9F7] p-5 hover:border-[#CCC9C0]"
                  >
                    <p className="font-mono text-xs text-[#A64821]">
                      {item.category}
                    </p>
                    <h3 className="mt-2 font-bold text-[#1E2128]">
                      {item.title}
                    </h3>
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div className="mt-10">
            <Link
              href="/insights"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#A64821] hover:underline"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to Insights
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}

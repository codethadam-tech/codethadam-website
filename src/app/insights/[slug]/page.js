import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { articles, getArticleBySlug } from "@/data/insights";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import CTASection from "@/components/shared/CTASection";
import ShareButtons from "@/components/insights/ShareButtons";
import TableOfContents from "@/components/insights/TableOfContents";
import { createMetadata, getArticleJsonLd, siteConfig } from "@/lib/seo";

function slugifyHeading(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

export async function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};

  const baseMeta = createMetadata({
    title: article.seoTitle || article.title,
    description: article.metaDescription || article.excerpt,
    path: `/insights/${article.slug}`,
    type: "article",
    image: article.coverImage || siteConfig.ogImage,
    imageAlt: article.coverAlt || article.title,
  });

  return {
    ...baseMeta,
    openGraph: {
      ...baseMeta.openGraph,
      publishedTime: article.publishedAt,
      ...(article.updatedAt ? { modifiedTime: article.updatedAt } : {}),
      authors: article.author ? [article.author] : undefined,
    },
  };
}

export default async function ArticleDetailPage({ params }) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const articleUrl = `${siteConfig.url}/insights/${article.slug}`;
  const related = articles
    .filter((a) => a.slug !== article.slug)
    .slice(0, 3);

  const tocItems = [
    ...article.sections.map((section) => ({
      id: slugifyHeading(section.heading),
      label: section.heading,
    })),
    ...(article.conclusion?.length > 0
      ? [{ id: "conclusion", label: "Conclusion" }]
      : []),
  ];

  const jsonLd = getArticleJsonLd({
    title: article.title,
    description: article.metaDescription || article.excerpt,
    path: `/insights/${article.slug}`,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt || article.publishedAt,
    author: article.author,
    image: article.coverImage,
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article className="border-b border-[#E4E2DC] bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="max-w-3xl">
            <Breadcrumbs
              items={[
                { label: "Insights", href: "/insights" },
                { label: article.title },
              ]}
            />

            <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[#525866]">
              <span className="rounded-full border border-[#F2CFC0] bg-[#FDF3EF] px-3 py-0.5 font-medium text-[#A64821]">
                {article.category}
              </span>
              <time dateTime={article.publishedAt}>{article.publishedAt}</time>
              {article.updatedAt && (
                <>
                  <span aria-hidden="true">&bull;</span>
                  <span>
                    Updated{" "}
                    <time dateTime={article.updatedAt}>{article.updatedAt}</time>
                  </span>
                </>
              )}
              {article.readTime && (
                <>
                  <span aria-hidden="true">&bull;</span>
                  <span>{article.readTime}</span>
                </>
              )}
            </div>

            <h1 className="mt-4 text-3xl font-extrabold leading-tight text-[#1E2128] sm:text-4xl lg:text-[2.65rem]">
              {article.title}
            </h1>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
            {article.author && (
              <p className="text-sm font-medium text-[#525866]">
                By <span className="text-[#1E2128]">{article.author}</span>
              </p>
            )}
            <ShareButtons url={articleUrl} title={article.title} />
          </div>

          {article.coverImage && (
            <div className="mt-8 overflow-hidden rounded-2xl border border-[#E4E2DC] bg-[#F3F1ED]">
              <Image
                src={article.coverImage}
                alt={article.coverAlt || article.title}
                width={1200}
                height={630}
                priority
                sizes="(max-width: 1024px) 100vw, 1152px"
                className="aspect-[1200/630] w-full object-cover"
              />
            </div>
          )}

          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <TableOfContents items={tocItems} variant="mobile" />

              {/* Introduction */}
              <div className="space-y-4 border-b border-[#E4E2DC] pb-8 text-base leading-relaxed text-[#525866] sm:text-lg">
                {article.introduction.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              {/* Main H2 / H3 Sections */}
              <div className="mt-8 space-y-10">
                {article.sections.map((section) => {
                  const sectionId = slugifyHeading(section.heading);
                  return (
                    <section key={section.heading}>
                      <h2
                        id={sectionId}
                        className="scroll-mt-24 text-2xl font-bold text-[#1E2128]"
                      >
                        {section.heading}
                      </h2>
                      <div className="mt-3 space-y-4 text-base leading-relaxed text-[#525866]">
                        {section.paragraphs.map((p, idx) => (
                          <p key={idx}>{p}</p>
                        ))}
                      </div>
                      {section.subsections?.map((sub) => (
                        <div
                          key={sub.subheading}
                          className="mt-4 rounded-xl border border-[#E4E2DC] bg-[#FAF9F7] p-5"
                        >
                          <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#A64821]">
                            {sub.subheading}
                          </h3>
                          <p className="mt-2 text-sm leading-relaxed text-[#1E2128] sm:text-base">
                            {sub.text}
                          </p>
                        </div>
                      ))}
                    </section>
                  );
                })}
              </div>

              {/* Conclusion */}
              {article.conclusion?.length > 0 && (
                <section className="mt-10 rounded-xl border border-[#E4E2DC] bg-[#FAF9F7] p-6 sm:p-8">
                  <h2
                    id="conclusion"
                    className="scroll-mt-24 text-xl font-bold text-[#1E2128]"
                  >
                    Conclusion
                  </h2>
                  <div className="mt-3 space-y-3 text-base leading-relaxed text-[#525866]">
                    {article.conclusion.map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))}
                  </div>
                </section>
              )}

              {/* Internal Links to CodeThadam Services & Contact */}
              {article.relatedLinks?.length > 0 && (
                <div className="mt-10 border-t border-[#E4E2DC] pt-8">
                  <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-[#A64821]">
                    Explore Related Services
                  </h2>
                  <div className="mt-4 flex flex-wrap gap-3">
                    {article.relatedLinks.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#E4E2DC] bg-[#FAF9F7] px-4 py-2 text-sm font-semibold text-[#1E2128] transition-colors hover:border-[#C1592E] hover:text-[#A64821]"
                      >
                        {link.label}
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Related Published Articles (2-3, never drafts) */}
              {related.length > 0 && (
                <div className="mt-12 border-t border-[#E4E2DC] pt-10">
                  <h2 className="text-xl font-bold text-[#1E2128]">
                    Related Articles
                  </h2>
                  <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {related.map((item) => (
                      <Link
                        key={item.slug}
                        href={`/insights/${item.slug}`}
                        className="group overflow-hidden rounded-xl border border-[#E4E2DC] bg-[#FAF9F7] transition-colors hover:border-[#CCC9C0] hover:bg-white"
                      >
                        {item.coverImage && (
                          <Image
                            src={item.coverImage}
                            alt={item.coverAlt || item.title}
                            width={1200}
                            height={630}
                            sizes="(max-width: 640px) 100vw, 360px"
                            className="aspect-[1200/630] w-full border-b border-[#E4E2DC] object-cover"
                          />
                        )}
                        <div className="p-5">
                          <p className="font-mono text-xs text-[#A64821]">
                            {item.category}
                          </p>
                          <h3 className="mt-2 font-bold text-[#1E2128] group-hover:text-[#A64821]">
                            {item.title}
                          </h3>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-10">
                <Link
                  href="/insights"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#A64821] hover:underline underline-offset-4"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  Back to Insights
                </Link>
              </div>
            </div>

            {/* Desktop Sticky TOC Column */}
            <div className="hidden lg:col-span-4 lg:block">
              <TableOfContents items={tocItems} variant="desktop" />
            </div>
          </div>
        </div>
      </article>

      <CTASection
        title="Considering custom software for your business?"
        description="Tell us about your operational workflow and we will share practical next steps."
      />
    </>
  );
}

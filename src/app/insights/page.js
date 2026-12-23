import Link from "next/link";
import Image from "next/image";
import { ArrowRight, BookOpen } from "lucide-react";
import { articles } from "@/data/insights";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import CTASection from "@/components/shared/CTASection";
import ShareButtons from "@/components/insights/ShareButtons";
import { createMetadata, siteConfig } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Insights & Engineering Notes",
  description:
    "Practical articles on custom software, automation, web engineering, and digital product development from CodeThadam.",
  path: "/insights",
  noIndex: articles.length === 0,
});

export default function InsightsPage() {
  return (
    <>
      <section className="border-b border-[#E4E2DC] bg-[#FAF9F7] py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Breadcrumbs items={[{ label: "Insights" }]} />
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-[#A64821]">
            Insights
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-extrabold text-[#1E2128] sm:text-5xl">
            Engineering notes and practical software perspectives.
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-[#525866]">
            Thoughtful writing on custom software, business automation, web
            performance, and building solutions for real-world problems.
          </p>
        </div>
      </section>

      <section className="border-b border-[#E4E2DC] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          {articles.length > 0 ? (
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {articles.map((article) => {
                const articleHref = `/insights/${article.slug}`;
                const articleUrl = `${siteConfig.url}${articleHref}`;
                return (
                  <article
                    key={article.slug}
                    className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#E4E2DC] bg-[#FAF9F7] transition-all hover:border-[#CCC9C0] hover:bg-white hover:shadow-sm"
                  >
                    {article.coverImage && (
                      <div className="relative overflow-hidden border-b border-[#E4E2DC] bg-[#F3F1ED]">
                        <Link href={articleHref} className="block">
                          <Image
                            src={article.coverImage}
                            alt={article.coverAlt || article.title}
                            width={1200}
                            height={630}
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            className="aspect-[1200/630] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                          />
                        </Link>
                        <div className="absolute right-3 top-3 z-10">
                          <ShareButtons
                            url={articleUrl}
                            title={article.title}
                            variant="icon"
                          />
                        </div>
                      </div>
                    )}

                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-[#525866]">
                          <span className="rounded-full border border-[#F2CFC0] bg-[#FDF3EF] px-2.5 py-0.5 font-medium text-[#A64821]">
                            {article.category}
                          </span>
                          <time dateTime={article.publishedAt}>
                            {article.publishedAt}
                          </time>
                        </div>
                        <h2 className="mt-4 text-xl font-bold text-[#1E2128] transition-colors group-hover:text-[#A64821]">
                          <Link href={articleHref}>{article.title}</Link>
                        </h2>
                        <p className="mt-3 text-sm leading-relaxed text-[#525866]">
                          {article.excerpt}
                        </p>
                      </div>

                      <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#E4E2DC] pt-4 text-sm">
                        <span className="font-mono text-xs text-[#717784]">
                          {article.readTime}
                        </span>
                        <Link
                          href={articleHref}
                          className="inline-flex items-center gap-1.5 font-semibold text-[#1E2128] hover:text-[#A64821]"
                        >
                          Read Article
                          <ArrowRight
                            className="h-4 w-4 transition-transform group-hover:translate-x-1"
                            aria-hidden="true"
                          />
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="rounded-2xl border border-[#E4E2DC] bg-[#FAF9F7] p-8 sm:p-12">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#F2CFC0] bg-[#FDF3EF] text-[#C1592E]">
                <BookOpen className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="mt-6 text-2xl font-bold text-[#1E2128]">
                Editorial Publication Launching Soon
              </h2>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#525866]">
                We publish technical articles only when they are thoroughly
                written and verified from real engineering work. Check back soon
                for deep dives on Next.js architecture, backend reliability, and
                custom software design.
              </p>
              <div className="mt-7">
                <Link
                  href="/services"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#1E2128] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#2E333E]"
                >
                  Explore Our Services
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      <CTASection />
    </>
  );
}

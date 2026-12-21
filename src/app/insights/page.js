import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { articles } from "@/data/insights";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import CTASection from "@/components/shared/CTASection";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Insights & Engineering Notes",
  description:
    "Technical articles, software architecture notes, and product engineering insights from CodeThadam.",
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
            Thoughtful writing on software architecture, web performance, custom
            systems, and digital product delivery.
          </p>
        </div>
      </section>

      <section className="border-b border-[#E4E2DC] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          {articles.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {articles.map((article) => (
                <Link
                  key={article.slug}
                  href={`/insights/${article.slug}`}
                  className="group flex h-full flex-col justify-between rounded-xl border border-[#E4E2DC] bg-[#FAF9F7] p-6 transition-all hover:border-[#CCC9C0] hover:bg-white"
                >
                  <div>
                    <div className="flex items-center justify-between font-mono text-xs text-[#525866]">
                      <span className="text-[#A64821]">{article.category}</span>
                      <time dateTime={article.publishedAt}>
                        {article.publishedAt}
                      </time>
                    </div>
                    <h2 className="mt-3 text-xl font-bold text-[#1E2128] group-hover:text-[#A64821]">
                      {article.title}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#525866]">
                      {article.excerpt}
                    </p>
                  </div>
                  <div className="mt-5 flex items-center gap-1.5 text-sm font-semibold text-[#1E2128] group-hover:text-[#A64821]">
                    Read article
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </div>
                </Link>
              ))}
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

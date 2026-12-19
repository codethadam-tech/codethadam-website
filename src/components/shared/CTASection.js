import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CTASection({
  eyebrow = "Start a Conversation",
  title = "Have a software product or system in mind?",
  description = "Share your requirements, timeline, and goals. We will respond with clear next steps and an honest engineering perspective.",
  primaryLabel = "Start a Project",
  primaryHref = "/contact",
  secondaryLabel = "Explore Our Work",
  secondaryHref = "/work",
}) {
  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="relative overflow-hidden rounded-2xl border border-[#323743] bg-[#1E2128] px-6 py-12 text-white sm:px-12 sm:py-16">
          <div className="relative z-10 max-w-2xl">
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-[#E07A4F]">
              {eyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#CBD0DA] sm:text-lg">
              {description}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href={primaryHref}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-[#C1592E] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#A64821]"
              >
                {primaryLabel}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href={secondaryHref}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-lg border border-[#323743] bg-[#262A33] px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-[#E07A4F]"
              >
                {secondaryLabel}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

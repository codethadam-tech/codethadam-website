import { projects } from "@/data/projects";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import WorkFilterGrid from "@/components/work/WorkFilterGrid";
import CTASection from "@/components/shared/CTASection";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Our Work & Case Studies",
  description:
    "Explore software systems, client solutions, and independent engineering builds developed by CodeThadam.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
      <section className="border-b border-[#E4E2DC] bg-[#FAF9F7] py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Breadcrumbs items={[{ label: "Our Work" }]} />
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-[#A64821]">
            Portfolio &amp; Case Studies
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-extrabold text-[#1E2128] sm:text-5xl">
            Software built to solve real operational problems.
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-[#525866]">
            We separate client solutions from independently developed
            engineering builds so you can evaluate our work with complete
            transparency.
          </p>
        </div>
      </section>

      <section className="border-b border-[#E4E2DC] bg-[#FAF9F7] py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <WorkFilterGrid projects={projects} />
        </div>
      </section>

      <CTASection />
    </>
  );
}

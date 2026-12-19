import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { getFeaturedProjects } from "@/data/projects";
import SectionHeader from "@/components/shared/SectionHeader";
import Reveal from "@/components/shared/Reveal";

export default function FeaturedProjects() {
  const featured = getFeaturedProjects();

  return (
    <section className="border-b border-[#E4E2DC] bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeader
            eyebrow="03 / Selected Work"
            title="Systems engineered for clarity and scale."
            description="A look at client solutions and independent software builds developed by CodeThadam."
          />
          <Link
            href="/work"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#A64821] hover:underline underline-offset-4 shrink-0"
          >
            View all projects
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {featured.map((project, idx) => (
            <Reveal key={project.slug} delay={idx * 0.06}>
              <Link
                href={`/work/${project.slug}`}
                className="group flex h-full flex-col justify-between rounded-xl border border-[#E4E2DC] bg-[#FAF9F7] p-6 transition-all hover:border-[#CCC9C0] hover:bg-white hover:shadow-sm sm:p-8"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs uppercase tracking-wider text-[#525866]">
                      {project.category}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium ${
                        project.engagementType === "Client Solution"
                          ? "border border-[#F2CFC0] bg-[#FDF3EF] text-[#A64821]"
                          : "border border-[#E4E2DC] bg-[#F3F1ED] text-[#1E2128]"
                      }`}
                    >
                      {project.engagementType}
                    </span>
                  </div>

                  <h3 className="mt-4 text-2xl font-bold text-[#1E2128] group-hover:text-[#A64821] transition-colors">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#525866] sm:text-base">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-6">
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[#E4E2DC] bg-white px-2.5 py-1 font-mono text-xs text-[#525866]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="mt-5 flex items-center gap-1.5 text-sm font-semibold text-[#1E2128] group-hover:text-[#A64821]">
                    Read case study
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

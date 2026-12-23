import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, ExternalLink } from "lucide-react";
import { projects, getProjectBySlug } from "@/data/projects";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import ProjectPlaceholder from "@/components/shared/ProjectPlaceholder";
import CTASection from "@/components/shared/CTASection";
import { createMetadata } from "@/lib/seo";

export async function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  return createMetadata({
    title: `${project.title} — Case Study`,
    description: project.summary,
    path: `/work/${project.slug}`,
  });
}

export default async function ProjectDetailPage({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <>
      <section className="border-b border-[#E4E2DC] bg-[#FAF9F7] py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Breadcrumbs
            items={[
              { label: "Our Work", href: "/work" },
              { label: project.title },
            ]}
          />

          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs uppercase tracking-wider text-[#525866]">
              {project.category}
            </span>
            <span
              className={`rounded-full px-3 py-0.5 font-mono text-xs font-medium ${
                project.engagementType === "Client Solution"
                  ? "border border-[#F2CFC0] bg-[#FDF3EF] text-[#A64821]"
                  : "border border-[#E4E2DC] bg-[#F3F1ED] text-[#1E2128]"
              }`}
            >
              {project.engagementType}
            </span>
          </div>

          <h1 className="mt-4 max-w-3xl text-4xl font-extrabold text-[#1E2128] sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-[#525866]">
            {project.introduction}
          </p>

          {project.liveUrl && (
            <div className="mt-7">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#1E2128] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#2E333E]"
              >
                Visit Live Website
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          )}
        </div>
      </section>

      <section className="border-b border-[#E4E2DC] bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          {project.image ? (
            <figure className="overflow-hidden rounded-xl border border-[#E4E2DC] bg-[#FAF9F7]">
              <Image
                src={project.image}
                alt={project.imageAlt || `${project.title} conceptual project illustration`}
                width={1200}
                height={630}
                priority
                sizes="(max-width: 1024px) 100vw, 1152px"
                className="aspect-[1200/630] w-full object-cover"
              />
              {project.screenshotNote && (
                <figcaption className="border-t border-[#E4E2DC] bg-white px-5 py-3 font-mono text-xs text-[#717784]">
                  {project.screenshotNote}
                </figcaption>
              )}
            </figure>
          ) : (
            <ProjectPlaceholder
              title={project.title}
              category={project.category}
              note={project.screenshotNote}
            />
          )}

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="rounded-xl border border-[#E4E2DC] bg-[#FAF9F7] p-7">
              <p className="font-mono text-xs uppercase tracking-widest text-[#A64821]">
                Problem / Objective
              </p>
              <h2 className="mt-2 text-xl font-bold text-[#1E2128]">
                What needed to be solved
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#525866]">
                {project.problem}
              </p>
            </div>

            <div className="rounded-xl border border-[#E4E2DC] bg-[#FAF9F7] p-7">
              <p className="font-mono text-xs uppercase tracking-widest text-[#A64821]">
                Solution
              </p>
              <h2 className="mt-2 text-xl font-bold text-[#1E2128]">
                How we engineered it
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#525866]">
                {project.solution}
              </p>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="rounded-xl border border-[#E4E2DC] bg-white p-7 lg:col-span-7">
              <h2 className="text-xl font-bold text-[#1E2128]">
                Core Features Implemented
              </h2>
              <ul className="mt-5 space-y-3">
                {project.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 text-sm leading-relaxed text-[#525866] sm:text-base"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#C1592E]"
                      aria-hidden="true"
                    />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-[#E4E2DC] bg-[#FAF9F7] p-7 lg:col-span-5">
              <h2 className="text-xl font-bold text-[#1E2128]">
                Technology Stack
              </h2>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-[#E4E2DC] bg-white px-3.5 py-1.5 font-mono text-xs font-medium text-[#1E2128]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {project.results && (
                <div className="mt-8 border-t border-[#E4E2DC] pt-6">
                  <h3 className="font-mono text-xs uppercase tracking-widest text-[#A64821]">
                    Verified Outcomes
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#525866]">
                    {project.results}
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="mt-10">
            <Link
              href="/work"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#A64821] hover:underline underline-offset-4"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to all projects
            </Link>
          </div>
        </div>
      </section>

      <CTASection
        title="Need a similar system built for your business?"
        description="Tell us about your operational requirements and we will design a tailored solution."
      />
    </>
  );
}

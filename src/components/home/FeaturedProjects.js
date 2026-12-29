import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";

export default function FeaturedProjects() {
  const marqueeProjects = [...projects, ...projects];

  return (
    <section className="border-b border-[#E4E2DC] bg-white py-16 sm:py-24">
      <style>{`
        @keyframes projectsAutoScroll {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }
        .projects-marquee-track {
          animation: projectsAutoScroll 65s linear infinite;
        }
        .projects-marquee-wrap:hover .projects-marquee-track {
          animation-play-state: paused;
        }
        @media (prefers-reduced-motion: reduce) {
          .projects-marquee-track {
            animation: none;
          }
        }
      `}</style>

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Top Row: 03 / SELECTED WORK <-> View all projects */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-widest text-[#A64821]">
            <span
              className="h-2 w-2 rounded-full bg-[#C1592E]"
              aria-hidden="true"
            />
            03 / Selected Work
          </p>

          <Link
            href="/work"
            className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#c1592e] transition-colors hover:text-[#C1592E]"
          >
            <span>View all projects</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>

        {/* Heading + Summary Row */}
        <div className="mt-3 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <h2 className="text-3xl font-extrabold leading-[1.12] tracking-tight text-[#1E2128] sm:text-4xl">
            Systems engineered{" "}
            <span className="font-serif font-normal italic text-[#C1592E]">
              for clarity and scale.
            </span>
          </h2>
        </div>

        {/* Auto-Scrolling Seamless Carousel */}
        <div className="projects-marquee-wrap relative mt-10 overflow-hidden">
          <div className="projects-marquee-track flex w-max gap-6 pr-6">
            {marqueeProjects.map((project, idx) => (
              <Link
                key={`${project.slug}-${idx}`}
                href={`/work/${project.slug}`}
                aria-hidden={idx >= projects.length ? "true" : undefined}
                tabIndex={idx >= projects.length ? -1 : undefined}
                className="group relative aspect-[16/11] w-[300px] shrink-0 overflow-hidden rounded-2xl border border-[#E4E2DC] bg-[#1E2128] shadow-[0_14px_34px_-12px_rgba(30,33,40,0.16)] sm:w-[340px] lg:w-[360px]"
              >
                {project.image && (
                  <Image
                    src={project.image}
                    alt={
                      project.imageAlt ||
                      `${project.title} conceptual project illustration`
                    }
                    fill
                    sizes="(max-width: 640px) 300px, (max-width: 1024px) 340px, 360px"
                    className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                )}

                {/* Bottom Dark Gradient Overlay */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#14161B]/95 via-[#14161B]/40 to-transparent"
                />

                {/* Bottom Overlay: Title + Category on Left, Circular Arrow on Right */}
                <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-4 p-5">
                  <div className="min-w-0">
                    <h3 className="truncate text-lg font-bold tracking-tight text-white sm:text-xl">
                      {project.title}
                    </h3>
                    <p className="mt-0.5 truncate text-xs font-medium text-white/80">
                      {project.category}
                    </p>
                  </div>

                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full  bg-white/80 text-[#c1592e] backdrop-blur-md transition-all duration-200 group-hover:scale-105 group-hover:text-white group-hover:bg-[#C1592E]">
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

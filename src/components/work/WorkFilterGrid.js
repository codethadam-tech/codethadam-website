"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

const filters = ["All", "Client Solution", "Independent Build"];

export default function WorkFilterGrid({ projects }) {
  const [activeFilter, setActiveFilter] = useState("All");

  const visibleProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.engagementType === activeFilter);

  return (
    <div>
      <div
        className="flex flex-wrap items-center gap-2"
        role="group"
        aria-label="Filter projects by engagement type"
      >
        {filters.map((filter) => {
          const isActive = activeFilter === filter;
          return (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              aria-pressed={isActive}
              className={`min-h-[40px] rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                isActive
                  ? "bg-[#1E2128] text-white"
                  : "border border-[#E4E2DC] bg-white text-[#525866] hover:border-[#CCC9C0] hover:text-[#1E2128]"
              }`}
            >
              {filter === "All"
                ? `All (${projects.length})`
                : `${filter}s (${
                    projects.filter((p) => p.engagementType === filter).length
                  })`}
            </button>
          );
        })}
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
        {visibleProjects.map((project) => (
          <Link
            key={project.slug}
            href={`/work/${project.slug}`}
            className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#E4E2DC] bg-white transition-all hover:border-[#CCC9C0] hover:shadow-sm"
          >
            {project.image && (
              <div className="overflow-hidden border-b border-[#E4E2DC] bg-[#F3F1ED]">
                <Image
                  src={project.image}
                  alt={project.imageAlt || `${project.title} conceptual project illustration`}
                  width={1200}
                  height={630}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="aspect-[1200/630] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </div>
            )}

            <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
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

              <h2 className="mt-4 text-2xl font-bold text-[#1E2128] group-hover:text-[#A64821] transition-colors">
                {project.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#525866] sm:text-base">
                {project.summary}
              </p>
            </div>

            <div className="mt-6">
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-[#E4E2DC] bg-[#FAF9F7] px-2.5 py-1 font-mono text-xs text-[#525866]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
                <div className="mt-5 flex items-center gap-1.5 text-sm font-semibold text-[#1E2128] group-hover:text-[#A64821]">
                  View case study
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

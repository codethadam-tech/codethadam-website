import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import CTASection from "@/components/shared/CTASection";
import { getProjectBySlug } from "@/data/projects";
import { getServiceJsonLd } from "@/lib/seo";

export default function ServiceDetailTemplate({ service }) {
  const relatedProjects = (service.relatedProjects || [])
    .map((slug) => getProjectBySlug(slug))
    .filter(Boolean);

  const serviceJsonLd = getServiceJsonLd({
    name: service.title,
    description: service.metaDescription,
    path: `/services/${service.slug}`,
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />

      <section className="border-b border-[#E4E2DC] bg-[#FAF9F7] py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Breadcrumbs
            items={[
              { label: "Services", href: "/services" },
              { label: service.title },
            ]}
          />
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-[#A64821]">
            Service {service.index}
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-extrabold text-[#1E2128] sm:text-5xl">
            {service.title}
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-[#525866]">
            {service.introduction}
          </p>
          <div className="mt-8">
            <Link
              href="/contact"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-[#C1592E] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#A64821]"
            >
              Discuss a {service.shortTitle} Project
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="border-b border-[#E4E2DC] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
            <div className="rounded-xl border border-[#E4E2DC] bg-[#FAF9F7] p-7">
              <h2 className="text-xl font-bold text-[#1E2128]">
                Business Problems We Address
              </h2>
              <ul className="mt-5 space-y-3.5">
                {service.problemsAddressed.map((problem) => (
                  <li
                    key={problem}
                    className="flex items-start gap-3 text-sm leading-relaxed text-[#525866] sm:text-base"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C1592E]" />
                    {problem}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-[#E4E2DC] bg-[#FAF9F7] p-7">
              <h2 className="text-xl font-bold text-[#1E2128]">
                Capabilities &amp; Deliverables
              </h2>
              <ul className="mt-5 space-y-3.5">
                {service.capabilities.map((cap) => (
                  <li
                    key={cap}
                    className="flex items-start gap-3 text-sm leading-relaxed text-[#525866] sm:text-base"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#C1592E]"
                      aria-hidden="true"
                    />
                    {cap}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[#E4E2DC] bg-[#FAF9F7] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <h2 className="text-2xl font-bold text-[#1E2128] sm:text-3xl">
            Development Process
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {service.process.map((item) => (
              <div
                key={item.step}
                className="rounded-xl border border-[#E4E2DC] bg-white p-6"
              >
                <span className="font-mono text-sm font-semibold text-[#C1592E]">
                  {item.step}
                </span>
                <h3 className="mt-3 text-lg font-bold text-[#1E2128]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#525866]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-xl border border-[#E4E2DC] bg-white p-6 sm:p-8">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-[#A64821]">
              Relevant Technologies
            </h3>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {service.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-[#E4E2DC] bg-[#FAF9F7] px-3.5 py-1.5 font-mono text-xs font-medium text-[#1E2128]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {relatedProjects.length > 0 && (
        <section className="border-b border-[#E4E2DC] bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <h2 className="text-2xl font-bold text-[#1E2128] sm:text-3xl">
              Related Work
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {relatedProjects.map((project) => (
                <Link
                  key={project.slug}
                  href={`/work/${project.slug}`}
                  className="group rounded-xl border border-[#E4E2DC] bg-[#FAF9F7] p-6 transition-all hover:border-[#CCC9C0] hover:bg-white"
                >
                  <span className="font-mono text-xs text-[#A64821]">
                    {project.engagementType}
                  </span>
                  <h3 className="mt-2 text-lg font-bold text-[#1E2128] group-hover:text-[#A64821]">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#525866] line-clamp-3">
                    {project.summary}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {service.faqs?.length > 0 && (
        <section className="border-b border-[#E4E2DC] bg-[#FAF9F7] py-16 sm:py-20">
          <div className="mx-auto max-w-4xl px-5 sm:px-8">
            <h2 className="text-2xl font-bold text-[#1E2128] sm:text-3xl">
              Frequently Asked Questions
            </h2>
            <div className="mt-8 space-y-4">
              {service.faqs.map((faq) => (
                <div
                  key={faq.q}
                  className="rounded-xl border border-[#E4E2DC] bg-white p-6"
                >
                  <h3 className="text-base font-bold text-[#1E2128] sm:text-lg">
                    {faq.q}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#525866] sm:text-base">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <CTASection
        title={`Planning a ${service.shortTitle} project?`}
        description="Share your requirements and timeline. We will follow up with a clear engineering perspective."
      />
    </>
  );
}

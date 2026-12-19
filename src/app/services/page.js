import Link from "next/link";
import {
  ArrowRight,
  Compass,
  Cpu,
  Globe,
  Layers,
  Server,
  Smartphone,
} from "lucide-react";
import { services } from "@/data/services";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import CTASection from "@/components/shared/CTASection";
import Reveal from "@/components/shared/Reveal";
import { createMetadata } from "@/lib/seo";

const iconMap = {
  Globe,
  Smartphone,
  Cpu,
  Layers,
  Server,
  Compass,
};

export const metadata = createMetadata({
  title: "Software Development Services",
  description:
    "Explore CodeThadam services: web development, mobile apps, custom software, SaaS engineering, API & backend systems, and UI/UX design.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <section className="border-b border-[#E4E2DC] bg-[#FAF9F7] py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Breadcrumbs items={[{ label: "Services" }]} />
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-[#A64821]">
            Our Services
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-extrabold text-[#1E2128] sm:text-5xl">
            Focused software engineering across web, mobile, and backend.
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-[#525866]">
            Whether you are launching a new SaaS product, replacing manual
            spreadsheets with custom software, or strengthening your API
            backbone, we bring structured engineering to every stage.
          </p>
        </div>
      </section>

      <section className="border-b border-[#E4E2DC] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {services.map((service, idx) => {
              const Icon = iconMap[service.icon] || Globe;
              return (
                <Reveal key={service.slug} delay={idx * 0.05}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="group flex h-full flex-col justify-between rounded-xl border border-[#E4E2DC] bg-[#FAF9F7] p-7 transition-all hover:border-[#CCC9C0] hover:bg-white hover:shadow-sm"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-[#E4E2DC] bg-white text-[#C1592E]">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <span className="font-mono text-xs text-[#717784]">
                          {service.index}
                        </span>
                      </div>

                      <h2 className="mt-5 text-2xl font-bold text-[#1E2128] group-hover:text-[#A64821] transition-colors">
                        {service.title}
                      </h2>
                      <p className="mt-3 text-base leading-relaxed text-[#525866]">
                        {service.summary}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-2">
                        {service.technologies.slice(0, 4).map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-[#E4E2DC] bg-white px-2.5 py-1 font-mono text-xs text-[#525866]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 flex items-center gap-1.5 text-sm font-semibold text-[#A64821]">
                      View service details
                      <ArrowRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}

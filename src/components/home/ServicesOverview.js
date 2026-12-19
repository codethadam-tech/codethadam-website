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
import SectionHeader from "@/components/shared/SectionHeader";
import Reveal from "@/components/shared/Reveal";

const iconMap = {
  Globe,
  Smartphone,
  Cpu,
  Layers,
  Server,
  Compass,
};

export default function ServicesOverview() {
  return (
    <section className="border-b border-[#E4E2DC] bg-[#FAF9F7] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeader
            eyebrow="02 / Services"
            title="Capabilities built for real-world software."
            description="Focused engineering and design services tailored to take digital products from concept to dependable production."
          />
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#A64821] hover:underline underline-offset-4 shrink-0"
          >
            All services
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, idx) => {
            const Icon = iconMap[service.icon] || Globe;
            return (
              <Reveal key={service.slug} delay={idx * 0.05}>
                <Link
                  href={`/services/${service.slug}`}
                  className="group flex h-full flex-col justify-between rounded-xl border border-[#E4E2DC] bg-white p-6 transition-all hover:border-[#CCC9C0] hover:shadow-sm sm:p-7"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#E4E2DC] bg-[#FAF9F7] text-[#C1592E] transition-colors group-hover:bg-[#FDF3EF]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="font-mono text-xs text-[#717784]">
                        {service.index}
                      </span>
                    </div>

                    <h3 className="mt-5 text-xl font-bold text-[#1E2128] group-hover:text-[#A64821] transition-colors">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#525866]">
                      {service.summary}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center gap-1.5 text-sm font-semibold text-[#A64821]">
                    Explore service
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
  );
}

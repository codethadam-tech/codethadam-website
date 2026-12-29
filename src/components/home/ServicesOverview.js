"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, CornerDownRight } from "lucide-react";
import { services } from "@/data/services";

const secondaryImages = {
  "web-development": "/images/services/saas-development.webp",
  "mobile-app-development": "/images/services/ui-ux-design.webp",
  "custom-software-development": "/images/services/api-development.webp",
  "saas-development": "/images/services/web-development.webp",
  "api-development": "/images/services/custom-software-development.webp",
  "ui-ux-design": "/images/services/mobile-app-development.webp",
};

const hiddenOnHome = new Set(["saas-development", "api-development"]);
const featuredServices = services.filter((s) => !hiddenOnHome.has(s.slug));

export default function ServicesOverview() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeService = featuredServices[activeIndex] || featuredServices[0];
  const secondaryImage =
    secondaryImages[activeService.slug] || activeService.image;
  const pills = (activeService.technologies || []).slice(0, 3);

  return (
    <section className="border-b border-[#E4E2DC] bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Top Row: 02 / OUR SERVICES <-> View all services */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-widest text-[#A64821]">
            <span
              className="h-2 w-2 rounded-full bg-[#C1592E]"
              aria-hidden="true"
            />
            02 / Our Services
          </p>

          <Link
            href="/services"
            className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#c1592e] transition-colors hover:text-[#C1592E]"
          >
            <span>View all services</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>

        <h2 className="mt-3 text-3xl font-extrabold leading-[1.12] tracking-tight text-[#1E2128] sm:text-4xl">
          Software &amp; Design{" "}
          <span className="font-serif font-normal italic text-[#C1592E]">
            Built Around Your Business
          </span>
        </h2>

        {/* Two-Column Interactive Split */}
        <div className="mt-10 grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Line-Split Service Selector */}
          <div className="flex flex-col justify-between divide-y divide-[#E4E2DC] border-y border-[#E4E2DC] lg:col-span-5">
            {featuredServices.map((service, idx) => {
              const isActive = idx === activeIndex;
              const num = String(idx + 1).padStart(2, "0");

              return (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  className="group flex w-full items-center justify-between gap-4 py-5 text-left transition-colors sm:py-6"
                >
                  <div className="flex items-center gap-4">
                    <span
                      className={`font-mono text-lg font-bold tracking-tight transition-colors duration-200 sm:text-xl ${
                        isActive
                          ? "text-[#C1592E]"
                          : "text-[#A0A5B1] group-hover:text-[#C1592E]"
                      }`}
                    >
                      {num}
                    </span>

                    <span
                      className={`text-2xl font-semibold tracking-tight transition-colors duration-200 sm:text-[1.85rem] ${
                        isActive
                          ? "text-[#C1592E]"
                          : "text-[#717784] group-hover:text-[#C1592E]"
                      }`}
                    >
                      {service.shortTitle || service.title}
                    </span>
                  </div>

                  <CornerDownRight
                    className={`h-4 w-4 shrink-0 transition-colors duration-200 ${
                      isActive
                        ? "text-[#C1592E]"
                        : "text-[#A0A5B1] group-hover:text-[#C1592E]"
                    }`}
                    aria-hidden="true"
                  />
                </Link>
              );
            })}
          </div>

          {/* Right Column: Dual Image Showcase + Description + Pills + ↗ */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
              <div className="relative h-52 overflow-hidden rounded-xl border border-[#E4E2DC] bg-[#F3F1ED] sm:col-span-6 sm:h-[210px]">
                <Image
                  key={activeService.image}
                  src={activeService.image}
                  alt={activeService.imageAlt || activeService.title}
                  fill
                  sizes="(max-width: 640px) 100vw, 30vw"
                  className="object-cover object-center transition-opacity duration-300"
                />
              </div>
              <div className="relative h-52 overflow-hidden rounded-xl border border-[#E4E2DC] bg-[#F3F1ED] sm:col-span-6 sm:h-[210px]">
                <Image
                  key={secondaryImage}
                  src={secondaryImage}
                  alt={`${activeService.title} engineering workflow`}
                  fill
                  sizes="(max-width: 640px) 100vw, 30vw"
                  className="object-cover object-center transition-opacity duration-300"
                />
              </div>
            </div>

            <div className="mt-4">
              <p className="text-sm leading-relaxed text-[#525866] sm:text-base">
                {activeService.summary}
              </p>

              {/* Bottom Pills + Circular Arrow Link */}
              <div className="mt-3.5 flex flex-wrap items-center gap-2.5">
              {pills.map((pill) => (
                <span
                  key={pill}
                  className="rounded-full border border-[#E4E2DC] bg-[#FAF9F7] px-4 py-1.5 text-xs font-medium text-[#1E2128]"
                >
                  {pill}
                </span>
              ))}
              <Link
                href={`/services/${activeService.slug}`}
                aria-label={`Explore ${activeService.title}`}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E4E2DC] bg-[#FAF9F7] text-[#1E2128] transition-colors hover:border-[#C1592E] hover:bg-[#C1592E] hover:text-white"
              >
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/shared/Reveal";

const highlights = [
  {
    value: "6",
    label: "Core Capabilities",
    sub: "Web, Mobile, Custom & UI/UX",
  },
  {
    value: "7+",
    label: "Systems & Builds",
    sub: "Client & Independent Software",
  },
  {
    value: "100%",
    label: "Code & IP Ownership",
    sub: "Clean Repo & Docs Handover",
  },
  {
    value: "Direct",
    label: "Engineer Access",
    sub: "Transparent Milestone Delivery",
  },
];

export default function IntroSection() {
  return (
    <section className="border-b border-[#E4E2DC] bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          {/* Top 2-Column Split */}
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Copy & CTA */}
            <div className="lg:col-span-6">
              <p className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-widest text-[#A64821]">
                <span
                  className="h-2 w-2 rounded-full bg-[#C1592E]"
                  aria-hidden="true"
                />
                01 / Who We Are
              </p>

              <h2 className="mt-3 text-3xl font-extrabold leading-[1.12] tracking-tight text-[#1E2128] sm:text-4xl">
                Engineering clarity{" "}
                <span className="font-serif font-normal italic text-[#C1592E]">
                  for growing businesses.
                </span>
              </h2>

              <p className="mt-4 text-base leading-relaxed text-[#525866]">
                CodeThadam is an independent software development company
                focused on practical, well-architected technology. We partner
                with startups and established businesses to design and build web
                applications, mobile apps, and custom software that solve
                concrete operational problems.
              </p>

              <p className="mt-3 text-sm leading-relaxed text-[#525866] sm:text-base">
                Rather than over-engineering or relying on fragile shortcuts, we
                prioritize clean codebases, thoughtful interfaces, and
                transparent collaboration through production launch.
              </p>

              <div className="mt-7">
                <Link
                  href="/about"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-[#C1592E] py-2.5 pl-6 pr-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#A64821]"
                >
                  <span>Learn more about CodeThadam</span>
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#C1592E] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </Link>
              </div>
            </div>

            {/* Right Clean Editorial Image */}
            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#E4E2DC] bg-[#F3F1ED] shadow-[0_18px_45px_-15px_rgba(30,33,40,0.14)]">
                <Image
                  src="https://images.unsplash.com/photo-1629904853893-c2c8981a1dc5?auto=format&fit=crop&w=1200&q=85"
                  alt="CodeThadam software engineers collaborating on digital products"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>

          {/* Bottom 4-Column Factual Highlights Strip */}
          <div className="mt-12 rounded-2xl border border-[#E4E2DC]/80 bg-[#FAF9F7] px-4 py-6 shadow-xs sm:px-6 sm:py-7">
            <div className="grid grid-cols-2 gap-y-6 lg:grid-cols-4 lg:divide-x lg:divide-[#E4E2DC]">
              {highlights.map((item) => (
                <div
                  key={item.label}
                  className="flex flex-col items-center justify-center px-4 text-center"
                >
                  <span className="font-display text-3xl font-extrabold tracking-tight text-[#C1592E] sm:text-4xl">
                    {item.value}
                  </span>
                  <span className="mt-1.5 text-sm font-bold text-[#1E2128]">
                    {item.label}
                  </span>
                  <span className="mt-0.5 text-xs text-[#525866]">
                    {item.sub}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import GridMotion from "./GridMotion";

const GRID_ITEMS = [
  "https://images.unsplash.com/photo-1629904853893-c2c8981a1dc5?w=640&q=75&auto=format&fit=crop",
  <div
    key="web"
    className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#2B1B14] to-[#14161B] p-3.5 text-left"
  >
    <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-[#E88D67]">
      Web &amp; SaaS
    </span>
    <span className="text-sm font-semibold text-white">
      Scalable Web Apps
    </span>
  </div>,
  "https://images.unsplash.com/photo-1508830524289-0adcbe822b40?w=640&q=75&auto=format&fit=crop",
  <div
    key="mobile"
    className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#C1592E]/25 to-[#14161B] p-3.5 text-left"
  >
    <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-[#E88D67]">
      iOS &amp; Android
    </span>
    <span className="text-sm font-semibold text-white">Mobile Products</span>
  </div>,
  "https://images.unsplash.com/photo-1753715613434-9c7cb58876b9?w=640&q=75&auto=format&fit=crop",
  <div
    key="custom"
    className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#2B1B14] to-[#14161B] p-3.5 text-left"
  >
    <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-[#E88D67]">
      Tailored Systems
    </span>
    <span className="text-sm font-semibold text-white">Custom Software</span>
  </div>,
  "https://images.unsplash.com/photo-1556742044-3c52d6e88c62?w=640&q=75&auto=format&fit=crop",
  <div
    key="api"
    className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#C1592E]/20 to-[#14161B] p-3.5 text-left"
  >
    <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-[#E88D67]">
      Architecture
    </span>
    <span className="text-sm font-semibold text-white">
      APIs &amp; Integrations
    </span>
  </div>,
  "https://images.unsplash.com/photo-1629904853893-c2c8981a1dc5?w=640&q=75&auto=format&fit=crop",
  <div
    key="design"
    className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#2B1B14] to-[#14161B] p-3.5 text-left"
  >
    <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-[#E88D67]">
      Interface
    </span>
    <span className="text-sm font-semibold text-white">UI / UX Design</span>
  </div>,
];

export default function CTASection({
  eyebrow = "Start a Conversation",
  title = "Have a software product or system in mind?",
  description = "Share your requirements, timeline, and goals. We will respond with clear next steps and an honest engineering perspective.",
  primaryLabel = "Start a Project",
  primaryHref = "/contact",
  secondaryLabel = "Explore Our Work",
  secondaryHref = "/work",
}) {
  return (
    <section id="cta" className="w-full bg-[#FAF9F7]">
      <div className="relative isolate overflow-hidden bg-[#14161B] px-6 py-16 text-white sm:px-10 sm:py-20 lg:px-14 lg:py-24">
        {/* Subtle warm copper ambient glows */}
        <div
          className="pointer-events-none absolute inset-0 -z-10"
          aria-hidden="true"
        >
          <div className="absolute -left-[10%] bottom-[-20%] h-[20rem] w-[36rem] rounded-full bg-[#C1592E]/20 blur-3xl" />
          <div className="absolute -right-[10%] top-[10%] h-[22rem] w-[38rem] rounded-full bg-[#C1592E]/15 blur-3xl" />
        </div>

        {/* 2-column layout: Left CTA copy + Right GridMotion */}
        <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left column */}
          <div className="text-left lg:col-span-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1 font-mono text-[11px] font-medium uppercase tracking-widest text-[#E88D67]">
              <span
                className="h-1.5 w-1.5 rounded-full bg-[#E88D67]"
                aria-hidden="true"
              />
              {eyebrow}
            </span>

            <h2 className="mt-4 text-3xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-4xl lg:text-[2.6rem]">
              {title}
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/75 sm:text-base">
              {description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href={primaryHref}
                className="group inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-[#C1592E] py-2.5 pl-6 pr-2.5 text-sm font-semibold text-white shadow-lg shadow-[#C1592E]/25 transition-colors hover:bg-[#A64821]"
              >
                <span>{primaryLabel}</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#C1592E] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>

              {secondaryLabel && secondaryHref ? (
                <Link
                  href={secondaryHref}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:border-[#E88D67]/60 hover:bg-white/10"
                >
                  {secondaryLabel}
                </Link>
              ) : null}
            </div>
          </div>

          {/* Right column: GridMotion with online images & wide edge fades */}
          <div className="relative h-[300px] w-full overflow-hidden sm:h-[390px] lg:col-span-7 lg:h-[440px]">
            <GridMotion
              items={GRID_ITEMS}
              rows={4}
              aspectRatio={1.33}
              gap={16}
              radius={14}
              angle={-12}
              speed={24}
              direction="alternate"
              parallax={0.5}
              spotlight={0.6}
              dim={0.35}
              fade={0.5}
              grayscale={false}
              tileColor="#1E2128"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

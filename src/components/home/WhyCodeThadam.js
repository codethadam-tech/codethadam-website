import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Code2,
  Compass,
  GitBranch,
  Layers,
  ShieldCheck,
} from "lucide-react";
import Reveal from "@/components/shared/Reveal";

const collaborationTags = [
  "Direct Access",
  "Weekly Demos",
  "Clear Specs",
  "Shared Ownership",
  "Fast Feedback",
  "No Middlemen",
];

const handoverItems = [
  {
    label: "Clean, Modular Source Code",
    detail: "Structured & readable",
  },
  {
    label: "Architecture & API Docs",
    detail: "Ready for your team",
  },
  {
    label: "Responsive & SEO Verified",
    detail: "Tested across viewports",
  },
  {
    label: "Full Repository Ownership",
    detail: "Zero vendor lock-in",
  },
];

export default function WhyCodeThadam() {
  return (
    <section className="border-b border-[#E4E2DC] bg-[#FAF9F7] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Editorial Section Header (matching reference two-column header) */}
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-xl">
              <p className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-widest text-[#A64821]">
                <span
                  className="h-2 w-2 rounded-full bg-[#C1592E]"
                  aria-hidden="true"
                />
                06 / Why CodeThadam
              </p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#1E2128] sm:text-4xl lg:text-[2.6rem] lg:leading-[1.12]">
                A dependable partner,
                <br />
                <span className="font-serif font-normal italic text-[#C1592E]">
                  built for real-world use
                </span>
              </h2>
            </div>

            <div className="flex items-end justify-between gap-6 md:max-w-sm">
              <p className="text-sm leading-relaxed text-[#525866] sm:text-base">
                We focus on thoughtful execution, honest communication, and
                software that holds up in daily use.
              </p>
              <Link
                href="/contact"
                aria-label="Start a project with CodeThadam"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#1E2128] text-white transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#C1592E]"
              >
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Reveal>

        {/* Asymmetric 4-Card Bento Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-3 lg:grid-rows-[auto_auto]">
          {/* Card 01: Tall Left Card (spans 2 rows on desktop) */}
          <Reveal delay={0.04} className="lg:row-span-2">
            <div className="flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#E4E2DC]/70 bg-white shadow-[0_14px_38px_-12px_rgba(30,33,40,0.10),0_4px_12px_rgba(30,33,40,0.04)]">
              <div className="p-6 pb-3">
                <p className="font-mono text-xs font-semibold text-[#C1592E]">
                  Reason 01
                </p>
                <h3 className="mt-2 text-xl font-bold tracking-tight text-[#1E2128]">
                  Direct Engineering Communication
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#525866]">
                  You collaborate directly with the people designing and
                  building your software—no layers of translation or vague
                  status updates.
                </p>
              </div>

              <div className="relative h-72 w-full overflow-hidden sm:h-80 lg:h-full lg:min-h-[310px]">
                <Image
                  src="/images/services/custom-software-development.webp"
                  alt="CodeThadam engineers collaborating directly on software architecture"
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover object-center"
                />
                {/* Soft top white fade blending photo into card body */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-white via-white/70 to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#1E2128]/75 via-[#1E2128]/15 to-transparent"
                />

                {/* Floating capability pills near the bottom edge */}
                <div className="absolute inset-x-4 bottom-4 flex flex-wrap gap-1.5">
                  {collaborationTags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full  bg-white/70 px-2.5 py-1 text-[11px] font-medium text-[#1e2128]  backdrop-blur-md"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Card 02: Top Middle Card with Concentric Diagram */}
          <Reveal delay={0.08}>
            <div className="flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#E4E2DC]/70 bg-white p-6 shadow-[0_14px_38px_-12px_rgba(30,33,40,0.10),0_4px_12px_rgba(30,33,40,0.04)]">
              <div>
                <p className="font-mono text-xs font-semibold text-[#C1592E]">
                  Reason 02
                </p>
                <h3 className="mt-2 text-xl font-bold tracking-tight text-[#1E2128]">
                  Business-First Decisions
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#525866]">
                  Every architectural choice is weighed against your budget,
                  launch timeline, and operational goals—not trends.
                </p>
              </div>

              {/* Concentric Orbit Diagram */}
              <div
                aria-hidden="true"
                className="relative mt-6 flex h-36 items-center justify-center"
              >
                {/* Concentric soft rings */}
                <div className="absolute h-36 w-36 rounded-full border border-[#F2CFC0]/70 bg-[#FDF3EF]/40" />
                <div className="absolute h-24 w-24 rounded-full border border-[#F2CFC0] bg-[#FDF3EF]/75" />

                {/* Connecting horizontal line */}
                <div className="absolute inset-x-6 h-px bg-gradient-to-r from-transparent via-[#E4E2DC] to-transparent" />

                {/* Left satellite node */}
                <div className="relative z-10 mr-8 flex h-9 w-9 items-center justify-center rounded-full border border-[#E4E2DC] bg-white text-[#525866] shadow-xs">
                  <Compass className="h-4 w-4" />
                </div>

                {/* Center primary badge */}
                <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#C1592E] text-white shadow-md shadow-[#C1592E]/25">
                  <Layers className="h-6 w-6" />
                </div>

                {/* Right satellite node */}
                <div className="relative z-10 ml-8 flex h-9 w-9 items-center justify-center rounded-full border border-[#E4E2DC] bg-white text-[#525866] shadow-xs">
                  <GitBranch className="h-4 w-4" />
                </div>
              </div>
            </div>
          </Reveal>

          {/* Card 03: Top Right Card with Edge-to-Edge Full-Width Preview Image */}
          <Reveal delay={0.12}>
            <div className="flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#E4E2DC]/70 bg-white shadow-[0_14px_38px_-12px_rgba(30,33,40,0.10),0_4px_12px_rgba(30,33,40,0.04)]">
              <div className="p-6 pb-4">
                <p className="font-mono text-xs font-semibold text-[#C1592E]">
                  Reason 03
                </p>
                <h3 className="mt-2 text-xl font-bold tracking-tight text-[#1E2128]">
                  Honest Scope &amp; Delivery
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#525866]">
                  We give straightforward assessments of effort, trade-offs, and
                  risks before work begins.
                </p>
              </div>

              <div className="relative mt-1 h-44 w-full overflow-hidden rounded-t-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1508830524289-0adcbe822b40?auto=format&fit=crop&w=900&q=80"
                  alt="Laptop displaying clean structured code for transparent software delivery"
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </Reveal>

          {/* Card 04: Bottom Wide Dark/Copper Banner Card (spans 2 columns on desktop) */}
          <Reveal delay={0.16} className="lg:col-span-2">
            <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br from-[#1E2128] via-[#282220] to-[#6E2F16] text-white shadow-[0_18px_42px_-12px_rgba(30,33,40,0.28),0_6px_16px_rgba(30,33,40,0.12)] md:flex-row">
              {/* Subtle editorial workspace texture blended into dark gradient */}
              <Image
                src="/images/services/web-development.webp"
                alt=""
                aria-hidden="true"
                fill
                sizes="(max-width: 1024px) 100vw, 66vw"
                className="pointer-events-none object-cover object-center opacity-15 mix-blend-luminosity"
              />
              {/* Subtle warm radial highlight */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#C1592E]/25 blur-3xl"
              />

              {/* Left Copy & CTA */}
              <div className="relative z-10 flex flex-col justify-between p-6 sm:p-8 md:max-w-[50%]">
                <div>
                  <p className="font-mono text-xs font-semibold text-[#F5EDE6]/90">
                    Reason 04
                  </p>
                  <span className="mt-2.5 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-medium text-[#F5EDE6]">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#E88D67]" />
                    Engineering Standard
                  </span>

                  <h3 className="mt-4 text-2xl font-bold tracking-tight text-white sm:text-[1.7rem] sm:leading-tight">
                    Clean, Maintainable Ownership
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/80">
                    We write readable, well-structured code with clear
                    documentation so your software remains an asset, not a black
                    box.
                  </p>
                </div>

                <div className="mt-6">
                  <Link
                    href="/contact"
                    className="group inline-flex items-center gap-2.5 rounded-full bg-[#C1592E] py-2.5 pl-6 pr-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#A64821]"
                  >
                    <span>Start a Project</span>
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#C1592E] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </Link>
                </div>
              </div>

              {/* Right Tilted Bottom-Anchored Handover Checklist */}
              <div className="relative z-10 flex min-h-[260px] flex-1 items-end justify-center md:min-h-[305px] md:justify-end md:pr-8">
                <div className="relative -bottom-2 w-[250px] -rotate-2 rounded-t-2xl border border-[#E4E2DC] bg-white p-5 pb-7 text-[#1E2128] shadow-2xl sm:w-[275px]">
                  <div className="flex items-start justify-between gap-2 border-b border-[#F1EFEA] pb-2.5">
                    <div>
                      <p className="text-sm font-extrabold leading-tight tracking-tight text-[#1E2128]">
                        Handover
                        <br />
                        Checklist
                      </p>
                      <p className="mt-0.5 text-[10px] text-[#525866]">
                        Every release. Every detail.
                      </p>
                    </div>
                    {/* Circular Stamp/Seal */}
                    <div className="flex h-11 w-11 shrink-0 flex-col items-center justify-center rounded-full border-2 border-[#15803D]/80 bg-[#ECFDF5] text-[#15803D]">
                      <Code2 className="h-4 w-4" aria-hidden="true" />
                      <span className="mt-0.5 text-[6px] font-bold uppercase tracking-wider">
                        Verified
                      </span>
                    </div>
                  </div>

                  <ul className="mt-3 space-y-2">
                    {handoverItems.map((item) => (
                      <li key={item.label} className="flex items-start gap-2">
                        <span className="mt-0.5 flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-[3px] bg-[#15803D] text-white">
                          <Check className="h-2.5 w-2.5" aria-hidden="true" />
                        </span>
                        <div className="leading-tight">
                          <p className="text-[11px] font-semibold text-[#1E2128]">
                            {item.label}
                          </p>
                          <p className="text-[9px] text-[#525866]">
                            {item.detail}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

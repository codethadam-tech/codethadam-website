import Link from "next/link";
import { ArrowRight, Code2, Layers, Terminal } from "lucide-react";
import Reveal from "@/components/shared/Reveal";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-[#E4E2DC] bg-[#FAF9F7] py-16 sm:py-24 lg:py-28">
      {/* Subtle architectural grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            "linear-gradient(to right, #E4E2DC 1px, transparent 1px), linear-gradient(to bottom, #E4E2DC 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#F2CFC0] bg-[#FDF3EF] px-3.5 py-1.5 font-mono text-xs font-medium text-[#A64821]">
                <span className="h-2 w-2 rounded-full bg-[#C1592E]" />
                Building a Path Through Technology
              </div>

              <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-[#1E2128] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
                Turning Ideas Into Digital Experiences.
              </h1>

              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#525866] sm:text-xl">
                CodeThadam builds thoughtful digital products, scalable
                applications and custom software solutions that help businesses
                move forward.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link
                  href="/contact"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-[#C1592E] px-6 py-3 text-sm font-semibold text-white shadow-xs transition-all hover:bg-[#A64821]"
                >
                  Start a Project
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/work"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-lg border border-[#CCC9C0] bg-white px-6 py-3 text-sm font-semibold text-[#1E2128] transition-colors hover:border-[#1E2128] hover:bg-[#F3F1ED]"
                >
                  Explore Our Work
                </Link>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={0.1}>
              <div className="rounded-2xl border border-[#E4E2DC] bg-white p-6 shadow-sm sm:p-8">
                <div className="flex items-center justify-between border-b border-[#E4E2DC] pb-4">
                  <span className="font-mono text-xs uppercase tracking-wider text-[#525866]">
                    Engineering Focus
                  </span>
                  <span className="font-mono text-xs font-medium text-[#A64821]">
                    &lt;/&gt; CodeThadam
                  </span>
                </div>

                <div className="mt-6 space-y-5">
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E4E2DC] bg-[#FAF9F7] text-[#C1592E]">
                      <Layers className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h2 className="text-base font-semibold text-[#1E2128]">
                        Digital Products &amp; SaaS
                      </h2>
                      <p className="mt-1 text-sm text-[#525866]">
                        From focused MVPs to multi-tenant web applications built for real users.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E4E2DC] bg-[#FAF9F7] text-[#1E2128]">
                      <Code2 className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h2 className="text-base font-semibold text-[#1E2128]">
                        Custom Business Software
                      </h2>
                      <p className="mt-1 text-sm text-[#525866]">
                        Operational platforms, portals, and workflow automation tailored to your rules.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E4E2DC] bg-[#FAF9F7] text-[#C1592E]">
                      <Terminal className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h2 className="text-base font-semibold text-[#1E2128]">
                        APIs &amp; System Architecture
                      </h2>
                      <p className="mt-1 text-sm text-[#525866]">
                        Clean data models, documented backends, and dependable third-party integrations.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

import { Compass, Layers, GitBranch, Rocket } from "lucide-react";
import Reveal from "@/components/shared/Reveal";

const steps = [
  {
    number: "01",
    title: "Understand the Problem",
    description:
      "We map business goals, user workflows, and constraints before writing a single line of code.",
    icon: Compass,
    frameBg: "bg-[#FDF3EF]",
    frameBorder: "border-[#F2CFC0]",
    accentText: "text-[#C1592E]",
    badgeBg: "bg-[#C1592E]",
    pinMain: "#C1592E",
    pinDark: "#8A3716",
    staggered: false,
  },
  {
    number: "02",
    title: "Architect for Longevity",
    description:
      "Clean schemas, role-based security, and modular APIs built to stay maintainable as you scale.",
    icon: Layers,
    frameBg: "bg-[#EEF1F5]",
    frameBorder: "border-[#D4DCE6]",
    accentText: "text-[#1E2128]",
    badgeBg: "bg-[#1E2128]",
    pinMain: "#2E333E",
    pinDark: "#111318",
    staggered: true,
  },
  {
    number: "03",
    title: "Build in Milestones",
    description:
      "You see working software early and often, with short feedback loops keeping scope aligned.",
    icon: GitBranch,
    frameBg: "bg-[#FEF6E7]",
    frameBorder: "border-[#F7DFB2]",
    accentText: "text-[#B45309]",
    badgeBg: "bg-[#D97706]",
    pinMain: "#D97706",
    pinDark: "#92400E",
    staggered: false,
  },
  {
    number: "04",
    title: "Verify & Ship Cleanly",
    description:
      "Every release is tested for responsiveness, accessibility, SEO, and handed over with docs.",
    icon: Rocket,
    frameBg: "bg-[#ECFDF5]",
    frameBorder: "border-[#BCEAD2]",
    accentText: "text-[#15803D]",
    badgeBg: "bg-[#15803D]",
    pinMain: "#15803D",
    pinDark: "#0F5328",
    staggered: true,
  },
];

function PushPin({ mainColor, darkColor }) {
  return (
    <svg
      width="26"
      height="26"
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="drop-shadow-[0_3px_4px_rgba(30,33,40,0.28)]"
    >
      <circle cx="14" cy="14" r="10" fill={darkColor} />
      <circle cx="13.5" cy="12" r="8" fill={mainColor} />
      <ellipse cx="11.5" cy="9.5" rx="3" ry="2" fill="#FFFFFF" fillOpacity="0.45" />
    </svg>
  );
}

export default function DevelopmentApproach() {
  return (
    <section className="relative overflow-hidden border-b border-[#E4E2DC] bg-white py-14 sm:py-20">
      {/* Graph-paper square grid background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "linear-gradient(to right, #F1EFEA 1px, transparent 1px), linear-gradient(to bottom, #F1EFEA 1px, transparent 1px)",
          backgroundSize: "52px 52px",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        {/* Editorial Header */}
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-widest text-[#A64821]">
              <span
                className="h-2 w-2 rounded-full bg-[#C1592E]"
                aria-hidden="true"
              />
              04 / Our Approach
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#1E2128] sm:text-4xl">
              <span className="mr-2 font-serif font-normal italic text-[#C1592E]">
                Disciplined
              </span>
              Engineering Process
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#525866]">
              From discovery to launch, every step is structured for clarity,
              maintainability, and dependable delivery.
            </p>
          </div>
        </Reveal>

        {/* Pinned Single-Row 4-Card Staggered Wave */}
        <div className="relative mt-14">
          {/* Subtle dashed SVG wave connecting 01 -> 02 -> 03 -> 04 */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 240"
            fill="none"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
          >
            <path
              d="M 140 95 C 260 95, 310 155, 445 155 C 580 155, 620 95, 755 95 C 890 95, 940 155, 1060 155"
              stroke="#CCC9C0"
              strokeWidth="2"
              strokeDasharray="6 6"
            />
          </svg>

          <div className="relative z-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <Reveal
                  key={step.number}
                  delay={idx * 0.05}
                  className={step.staggered ? "lg:mt-10" : "lg:mb-10"}
                >
                  <div
                    className={`relative h-full rounded-2xl border p-2 shadow-sm transition-transform duration-300 hover:-translate-y-1 ${step.frameBg} ${step.frameBorder}`}
                  >
                    {/* Centered Top Pushpin */}
                    <div className="absolute -top-3.5 left-1/2 z-20 -translate-x-1/2">
                      <PushPin
                        mainColor={step.pinMain}
                        darkColor={step.pinDark}
                      />
                    </div>

                    {/* Inner Crisp White Card */}
                    <div className="relative h-full rounded-xl bg-white p-5 pt-6 shadow-xs">
                      <div className="flex items-start justify-between gap-3">
                        <span
                          className={`font-display text-2xl font-extrabold tracking-tight ${step.accentText}`}
                        >
                          {step.number}
                        </span>
                        <div
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-white shadow-xs ${step.badgeBg}`}
                        >
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </div>
                      </div>

                      <h3 className="mt-3.5 text-base font-bold text-[#1E2128]">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#525866]">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

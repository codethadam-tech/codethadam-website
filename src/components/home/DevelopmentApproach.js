import Reveal from "@/components/shared/Reveal";

const steps = [
  {
    number: "01",
    title: "Understand the Problem First",
    description:
      "Before writing code, we map business goals, user workflows, edge cases, and integration constraints so we solve the right problem.",
  },
  {
    number: "02",
    title: "Architect for Longevity",
    description:
      "We design clean data schemas, modular APIs, and component systems that your team can maintain and extend without friction.",
  },
  {
    number: "03",
    title: "Build in Transparent Milestones",
    description:
      "You see working software early and often. Short feedback loops keep scope, usability, and timelines aligned.",
  },
  {
    number: "04",
    title: "Verify & Ship with Confidence",
    description:
      "Every release is checked for responsive behavior, accessibility, performance, and clean deployment hygiene.",
  },
];

export default function DevelopmentApproach() {
  return (
    <section className="border-b border-[#323743] bg-[#1E2128] py-16 text-white sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-[#E07A4F]">
              04 / Our Approach
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Disciplined engineering from discovery to production.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#CBD0DA] sm:text-lg">
              Great software is the result of clear thinking, deliberate
              architecture, and steady execution.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, idx) => (
            <Reveal key={step.number} delay={idx * 0.06}>
              <div className="flex h-full flex-col rounded-xl border border-[#323743] bg-[#262A33] p-6">
                <span className="font-mono text-sm font-medium text-[#E07A4F]">
                  {step.number}
                </span>
                <h3 className="mt-4 text-lg font-bold text-white">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#CBD0DA]">
                  {step.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

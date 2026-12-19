import { CheckCircle2 } from "lucide-react";
import SectionHeader from "@/components/shared/SectionHeader";
import Reveal from "@/components/shared/Reveal";

const reasons = [
  {
    title: "Direct Engineering Communication",
    description:
      "You collaborate directly with the people designing and building your software—no layers of translation or vague status updates.",
  },
  {
    title: "Business-First Technical Decisions",
    description:
      "Every architectural choice is weighed against your budget, launch timeline, and operational goals—not trends.",
  },
  {
    title: "Clean, Maintainable Ownership",
    description:
      "We write readable, well-structured code with clear documentation so your software remains an asset, not a black box.",
  },
  {
    title: "Honest Scope & Realistic Delivery",
    description:
      "We give straightforward assessments of effort, trade-offs, and risks before work begins.",
  },
];

export default function WhyCodeThadam() {
  return (
    <section className="border-b border-[#E4E2DC] bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="06 / Why CodeThadam"
          title="A dependable partner for your software roadmap."
          description="We focus on thoughtful execution, honest communication, and software that holds up in daily use."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {reasons.map((item, idx) => (
            <Reveal key={item.title} delay={idx * 0.05}>
              <div className="flex items-start gap-4 rounded-xl border border-[#E4E2DC] bg-[#FAF9F7] p-6">
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#C1592E]"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-lg font-bold text-[#1E2128]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#525866]">
                    {item.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

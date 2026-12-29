"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const PlusMinusIcon = ({ open }) => (
  <span
    className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border transition-colors ${
      open
        ? "border-[#C1592E] bg-[#FDF3EF] text-[#C1592E]"
        : "border-[#D4D0C8] text-[#1E2128]"
    }`}
    aria-hidden="true"
  >
    <svg
      viewBox="0 0 24 24"
      className="h-3.5 w-3.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    >
      <path d="M5 12h14" />
      {!open && <path d="M12 5v14" />}
    </svg>
  </span>
);

const FAQS = [
  {
    q: "What types of software does CodeThadam build?",
    a: "We design and engineer custom web applications, SaaS platforms, mobile apps, internal business portals, and API integrations—tailored to your exact workflows and operational requirements.",
  },
  {
    q: "How do we get started on a new project?",
    a: "Reach out through our contact page with a brief overview of your goals and timeline. We review your requirements, share an honest technical perspective, and outline clear milestones before development begins.",
  },
  {
    q: "Do we get full ownership of the source code?",
    a: "Yes. You retain complete ownership of your codebase, repositories, documentation, and deployment assets with zero vendor lock-in.",
  },
  {
    q: "How do you communicate progress during development?",
    a: "You collaborate directly with the engineers building your product. We work in structured milestones with regular demos and transparent updates so scope and priorities stay aligned.",
  },
  {
    q: "Do you provide support and maintenance after launch?",
    a: "Yes. Beyond clean handover documentation, we offer ongoing maintenance, feature iterations, performance monitoring, and technical support as your product grows.",
  },
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (index) => {
    setOpenIndex((prev) => (prev === index ? -1 : index));
  };

  return (
    <section
      id="faq"
      className="w-full border-b border-[#E4E2DC] bg-[#FAF9F7] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Heading top + Helper & CTA bottom */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-5">
            <div>
              <p className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-widest text-[#A64821]">
                <span
                  className="h-2 w-2 rounded-full bg-[#C1592E]"
                  aria-hidden="true"
                />
                08 / FAQ
              </p>
              <h2 className="mt-3 text-3xl font-extrabold leading-[1.12] tracking-tight text-[#1E2128] sm:text-4xl">
                Common questions
                <br />
                <span className="font-serif font-normal italic text-[#C1592E]">
                  answered clearly.
                </span>
              </h2>
            </div>

            <div>
              <p className="max-w-xs text-sm leading-relaxed text-[#525866]">
                Have something specific in mind? Share your requirements and
                we&apos;ll respond with clear, straightforward answers.
              </p>
              <Link
                href="/contact"
                className="group mt-5 inline-flex items-center gap-2.5 rounded-full bg-[#C1592E] py-2.5 pl-6 pr-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#A64821]"
              >
                <span>Start a Project</span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#C1592E] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            </div>
          </div>

          {/* Right column: Accordion cards */}
          <div className="flex flex-col gap-3.5 lg:col-span-7">
            {FAQS.map((item, index) => {
              const isOpen = openIndex === index;
              return (
                <div
                  key={item.q}
                  className={`rounded-2xl border bg-white transition-all duration-200 ${
                    isOpen
                      ? "border-[#E4E2DC] shadow-[0_12px_30px_-10px_rgba(30,33,40,0.08)]"
                      : "border-[#E4E2DC]/80 hover:border-[#C1592E]/40"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggle(index)}
                    aria-expanded={isOpen}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 p-5 text-left sm:p-6"
                  >
                    <span className="text-base font-semibold leading-snug text-[#1E2128] sm:text-lg">
                      {item.q}
                    </span>
                    <PlusMinusIcon open={isOpen} />
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 pt-0 text-sm leading-relaxed text-[#525866] sm:px-6 sm:pb-6">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

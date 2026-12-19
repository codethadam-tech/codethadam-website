import Breadcrumbs from "@/components/shared/Breadcrumbs";
import CTASection from "@/components/shared/CTASection";
import Reveal from "@/components/shared/Reveal";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "About CodeThadam",
  description:
    "Learn about CodeThadam, our software engineering philosophy, values, and how we partner with businesses to build reliable digital products.",
  path: "/about",
});

const values = [
  {
    title: "Clarity Over Complexity",
    description:
      "Simple, well-structured software is easier to use, faster to evolve, and less expensive to maintain over time.",
  },
  {
    title: "Honest Engineering",
    description:
      "We give realistic estimates, highlight technical trade-offs early, and never overpromise capabilities.",
  },
  {
    title: "Ownership & Craft",
    description:
      "Every codebase we deliver is treated as a long-term business asset—clean, documented, and built to last.",
  },
  {
    title: "User-Centered Execution",
    description:
      "Technical elegance only matters if real users can accomplish their work effortlessly.",
  },
];

const collaborationSteps = [
  {
    step: "01",
    title: "Discovery & Scope Alignment",
    description:
      "We start by understanding your business problem, target users, and constraints—translating ideas into a concrete technical plan.",
  },
  {
    step: "02",
    title: "Design & Architecture",
    description:
      "We establish the UI structure, database models, and API contracts before full-scale implementation begins.",
  },
  {
    step: "03",
    title: "Iterative Build & Review",
    description:
      "Work progresses in clear milestones with regular previews so you can test features and steer priorities.",
  },
  {
    step: "04",
    title: "Launch & Continuity",
    description:
      "We verify responsiveness, accessibility, and deployment readiness, and remain available for ongoing iteration.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-[#E4E2DC] bg-[#FAF9F7] py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Breadcrumbs items={[{ label: "About" }]} />
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-[#A64821]">
            About CodeThadam
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-extrabold text-[#1E2128] sm:text-5xl">
            Building a Path Through Technology.
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-[#525866]">
            CodeThadam is an independent software development company dedicated
            to helping businesses, startups, and entrepreneurs turn practical
            ideas into dependable digital products.
          </p>
        </div>
      </section>

      <section className="border-b border-[#E4E2DC] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="text-2xl font-bold text-[#1E2128] sm:text-3xl">
                Our Story &amp; Purpose
              </h2>
            </div>
            <div className="lg:col-span-7 space-y-5 text-base leading-relaxed text-[#525866]">
              <p>
                The name <strong className="text-[#1E2128]">CodeThadam</strong>{" "}
                combines software engineering (<strong className="text-[#1E2128]">Code</strong>)
                with the Tamil word <strong className="text-[#1E2128]">Thadam</strong>,
                meaning a path, trail, or lasting footprint. It reflects how we
                approach technology: building clear, purposeful software paths
                that help organizations move forward.
              </p>
              <p>
                Too often, growing businesses have to choose between rigid
                off-the-shelf tools that don&apos;t fit their workflows and
                over-complicated agency builds that are difficult to maintain.
                CodeThadam exists to bridge that gap with focused,
                engineering-led software development.
              </p>
            </div>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-xl border border-[#E4E2DC] bg-[#FAF9F7] p-7">
                <p className="font-mono text-xs uppercase tracking-widest text-[#A64821]">
                  Vision
                </p>
                <h3 className="mt-3 text-xl font-bold text-[#1E2128]">
                  Software that empowers everyday business progress.
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#525866] sm:text-base">
                  To be a trusted independent technology partner known for
                  craftsmanship, clarity, and digital products that solve real
                  operational challenges without unnecessary complexity.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <div className="h-full rounded-xl border border-[#E4E2DC] bg-[#FAF9F7] p-7">
                <p className="font-mono text-xs uppercase tracking-widest text-[#A64821]">
                  Mission
                </p>
                <h3 className="mt-3 text-xl font-bold text-[#1E2128]">
                  Thoughtful engineering, delivered reliably.
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#525866] sm:text-base">
                  To design and engineer web applications, mobile apps, SaaS
                  platforms, and custom software systems with clean architecture,
                  transparent communication, and measurable utility.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-b border-[#E4E2DC] bg-[#FAF9F7] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-[#A64821]">
            Core Values
          </p>
          <h2 className="mt-3 text-3xl font-bold text-[#1E2128]">
            Principles that guide every build.
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {values.map((val, idx) => (
              <Reveal key={val.title} delay={idx * 0.05}>
                <div className="h-full rounded-xl border border-[#E4E2DC] bg-white p-6">
                  <h3 className="text-lg font-bold text-[#1E2128]">{val.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#525866]">
                    {val.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-[#E4E2DC] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-[#A64821]">
            How We Work With Clients
          </p>
          <h2 className="mt-3 text-3xl font-bold text-[#1E2128]">
            A structured, transparent collaboration process.
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {collaborationSteps.map((item) => (
              <div
                key={item.step}
                className="rounded-xl border border-[#E4E2DC] bg-[#FAF9F7] p-6"
              >
                <span className="font-mono text-sm font-semibold text-[#C1592E]">
                  {item.step}
                </span>
                <h3 className="mt-3 text-lg font-bold text-[#1E2128]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#525866]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Ready to discuss your next software initiative?"
        description="Tell us about your project goals and we will outline a clear, practical path forward."
      />
    </>
  );
}

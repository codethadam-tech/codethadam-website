import Reveal from "@/components/shared/Reveal";

const stackGroups = [
  {
    category: "Frontend & UI",
    items: ["Next.js", "React", "JavaScript (ES6+)", "Tailwind CSS", "Framer Motion", "Accessible HTML5"],
  },
  {
    category: "Mobile & Cross-Platform",
    items: ["React Native", "Expo", "Responsive PWAs", "Offline-Ready Sync"],
  },
  {
    category: "Backend & APIs",
    items: ["Node.js", "Express / Fastify", "Python", "RESTful APIs", "GraphQL", "Webhooks"],
  },
  {
    category: "Data & Infrastructure",
    items: ["PostgreSQL", "MySQL", "Redis", "Docker", "Automated Backups", "CI/CD Pipelines"],
  },
];

export default function TechCapabilities() {
  return (
    <section className="border-b border-[#E4E2DC] bg-[#FAF9F7] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-[#A64821]">
              05 / Technology Capabilities
            </p>
            <h2 className="mt-3 text-3xl font-bold text-[#1E2128] sm:text-4xl">
              Proven tools chosen for stability and speed.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#525866] sm:text-lg">
              We select mature, widely supported technologies that keep your
              product fast, secure, and straightforward to maintain long-term.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stackGroups.map((group, idx) => (
            <Reveal key={group.category} delay={idx * 0.05}>
              <div className="h-full rounded-xl border border-[#E4E2DC] bg-white p-6">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#A64821]">
                  {group.category}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-sm font-medium text-[#1E2128]"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[#C1592E]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

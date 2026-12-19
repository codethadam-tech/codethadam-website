import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/shared/Reveal";

export default function IntroSection() {
  return (
    <section className="border-b border-[#E4E2DC] bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs font-medium uppercase tracking-widest text-[#A64821]">
                01 / Who We Are
              </p>
              <h2 className="mt-3 text-2xl font-bold text-[#1E2128] sm:text-3xl">
                Engineering clarity for growing businesses.
              </h2>
            </div>

            <div className="lg:col-span-8 space-y-4 text-base leading-relaxed text-[#525866] sm:text-lg">
              <p>
                CodeThadam is an independent software development company
                focused on practical, well-architected technology. We partner
                with startups, entrepreneurs, and established businesses to
                design and build web applications, mobile apps, and custom
                software that solve concrete operational problems.
              </p>
              <p>
                Rather than over-engineering or relying on fragile shortcuts, we
                prioritize clean codebases, thoughtful user interfaces, and
                transparent collaboration from the first technical discussion
                through production launch.
              </p>
              <div className="pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#A64821] hover:underline underline-offset-4"
                >
                  Learn more about CodeThadam
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

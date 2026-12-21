import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Page Not Found",
  description: "The requested page on CodeThadam could not be found.",
  path: "/404",
  noIndex: true,
});

export default function NotFound() {
  return (
    <section className="bg-[#FAF9F7] py-24 sm:py-32">
      <div className="mx-auto max-w-2xl px-5 text-center sm:px-8">
        <p className="font-mono text-xs font-medium uppercase tracking-widest text-[#A64821]">
          404 / Page Not Found
        </p>
        <h1 className="mt-4 text-4xl font-extrabold text-[#1E2128] sm:text-5xl">
          This path doesn&apos;t exist.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#525866] sm:text-lg">
          The page you are looking for may have been moved or removed.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-[#C1592E] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#A64821]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Home
          </Link>
          <Link
            href="/services"
            className="inline-flex min-h-[48px] items-center rounded-lg border border-[#CCC9C0] bg-white px-5 py-3 text-sm font-semibold text-[#1E2128] transition-colors hover:border-[#1E2128]"
          >
            Explore Services
          </Link>
          <Link
            href="/contact"
            className="inline-flex min-h-[48px] items-center rounded-lg border border-[#CCC9C0] bg-white px-5 py-3 text-sm font-semibold text-[#1E2128] transition-colors hover:border-[#1E2128]"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}

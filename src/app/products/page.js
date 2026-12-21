import Link from "next/link";
import { ArrowRight, Layers } from "lucide-react";
import { products } from "@/data/products";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import CTASection from "@/components/shared/CTASection";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Software Products",
  description:
    "Explore software products owned and developed by CodeThadam, alongside our upcoming SaaS product roadmap.",
  path: "/products",
  noIndex: products.length === 0,
});

export default function ProductsPage() {
  return (
    <>
      <section className="border-b border-[#E4E2DC] bg-[#FAF9F7] py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Breadcrumbs items={[{ label: "Products" }]} />
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-[#A64821]">
            CodeThadam Products
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-extrabold text-[#1E2128] sm:text-5xl">
            Purpose-built software products in development.
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-[#525866]">
            Alongside client software engineering, CodeThadam develops
            independent software tools and SaaS products designed around focused
            operational needs.
          </p>
        </div>
      </section>

      <section className="border-b border-[#E4E2DC] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          {products.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {products.map((product) => (
                <div
                  key={product.slug}
                  className="rounded-xl border border-[#E4E2DC] bg-[#FAF9F7] p-7"
                >
                  <span className="font-mono text-xs uppercase tracking-wider text-[#A64821]">
                    {product.status}
                  </span>
                  <h2 className="mt-3 text-2xl font-bold text-[#1E2128]">
                    {product.name}
                  </h2>
                  <p className="mt-3 text-base text-[#525866]">
                    {product.description}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-[#E4E2DC] bg-[#FAF9F7] p-8 sm:p-12">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#F2CFC0] bg-[#FDF3EF] text-[#C1592E]">
                <Layers className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="mt-6 text-2xl font-bold text-[#1E2128]">
                Commercial SaaS Releases Launching Soon
              </h2>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#525866]">
                We only list officially launched, CodeThadam-owned commercial
                products on this page. Several independent engineering builds
                and internal utilities are currently documented in our{" "}
                <Link
                  href="/work"
                  className="font-semibold text-[#A64821] underline underline-offset-4"
                >
                  Our Work
                </Link>{" "}
                portfolio as we prepare upcoming product releases.
              </p>
              <div className="mt-7 flex flex-wrap gap-4">
                <Link
                  href="/work"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#1E2128] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#2E333E]"
                >
                  Explore Independent Builds
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/services/saas-development"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#CCC9C0] bg-white px-5 py-2.5 text-sm font-semibold text-[#1E2128] transition-colors hover:border-[#1E2128]"
                >
                  SaaS Engineering Services
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      <CTASection
        title="Building your own SaaS product?"
        description="Partner with CodeThadam to architect, design, and ship your multi-tenant SaaS application."
      />
    </>
  );
}

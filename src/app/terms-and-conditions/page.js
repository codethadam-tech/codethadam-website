import Breadcrumbs from "@/components/shared/Breadcrumbs";
import { createMetadata, siteConfig } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Terms & Conditions",
  description: "Terms and Conditions for using the CodeThadam website.",
  path: "/terms-and-conditions",
});

export default function TermsAndConditionsPage() {
  return (
    <section className="bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <Breadcrumbs items={[{ label: "Terms & Conditions" }]} />
        <h1 className="text-3xl font-extrabold text-[#1E2128] sm:text-4xl">
          Terms &amp; Conditions
        </h1>
        <p className="mt-3 font-mono text-xs text-[#717784]">
          Last updated: [Insert Confirmed Date]
        </p>

        <div className="mt-8 space-y-6 text-base leading-relaxed text-[#525866]">
          <p>
            By accessing the CodeThadam website, you agree to these Terms &amp;
            Conditions. Separate written agreements govern all client software
            development engagements.
          </p>

          <div>
            <h2 className="text-xl font-bold text-[#1E2128]">
              1. Intellectual Property
            </h2>
            <p className="mt-2">
              The CodeThadam name, logo, brand assets, and original website
              content remain the property of CodeThadam unless otherwise stated.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#1E2128]">
              2. Project Engagements
            </h2>
            <p className="mt-2">
              Website content is provided for informational purposes and does
              not constitute a binding offer. Scope, timelines, pricing, and
              deliverables are defined exclusively in signed project agreements.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#1E2128]">
              3. Governing Law
            </h2>
            <p className="mt-2">
              [Insert confirmed jurisdiction and governing law details prior to
              final legal publication.]
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#1E2128]">4. Contact</h2>
            <p className="mt-2">
              Questions regarding these terms may be sent to{" "}
              <a
                href={`mailto:${siteConfig.email}`}
                className="font-semibold text-[#A64821] underline underline-offset-4"
              >
                {siteConfig.email}
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

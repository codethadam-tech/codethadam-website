import Breadcrumbs from "@/components/shared/Breadcrumbs";
import { createMetadata, siteConfig } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Privacy Policy",
  description: "Privacy Policy for CodeThadam website and enquiry services.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <section className="bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <Breadcrumbs items={[{ label: "Privacy Policy" }]} />
        <h1 className="text-3xl font-extrabold text-[#1E2128] sm:text-4xl">
          Privacy Policy
        </h1>
        <p className="mt-3 font-mono text-xs text-[#717784]">
          Last updated: [Insert Confirmed Date]
        </p>

        <div className="mt-8 space-y-6 text-base leading-relaxed text-[#525866]">
          <p>
            CodeThadam (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;) respects your privacy. This
            Privacy Policy explains how we collect, use, and safeguard
            information submitted through our website.
          </p>

          <div>
            <h2 className="text-xl font-bold text-[#1E2128]">
              1. Information We Collect
            </h2>
            <p className="mt-2">
              When you submit a project enquiry, we collect the details you
              provide—such as your name, email address, optional company name,
              and project description—solely to respond to your request.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#1E2128]">
              2. How We Use Information
            </h2>
            <p className="mt-2">
              We use submitted information to communicate regarding your
              enquiry, prepare project proposals, and improve website
              reliability. We do not sell or rent personal data to third parties.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#1E2128]">
              3. Analytics &amp; Cookies
            </h2>
            <p className="mt-2">
              This website uses Google Analytics 4 (GA4) to understand aggregate
              page visits, navigation patterns, and high-level enquiry
              conversions. Analytics events do not include your name, email
              address, phone number, or project message contents. You can limit
              or disable analytics cookies through your browser settings or by
              using the Google Analytics Opt-out Browser Add-on.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#1E2128]">
              4. Contact Information
            </h2>
            <p className="mt-2">
              For privacy questions or data removal requests, contact us at{" "}
              <a
                href={`mailto:${siteConfig.email}`}
                className="font-semibold text-[#A64821] underline underline-offset-4"
              >
                {siteConfig.email}
              </a>
              . [Add registered business address upon legal confirmation.]
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

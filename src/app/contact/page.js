import { Mail } from "lucide-react";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import ContactForm from "@/components/contact/ContactForm";
import { createMetadata, siteConfig } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Contact & Start a Project",
  description:
    "Get in touch with CodeThadam to discuss your web application, mobile app, SaaS product, or custom software project.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <section className="border-b border-[#E4E2DC] bg-[#FAF9F7] py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Breadcrumbs items={[{ label: "Contact" }]} />
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-[#A64821]">
            Start a Project
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-extrabold text-[#1E2128] sm:text-5xl">
            Let&apos;s discuss what you need to build.
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-[#525866]">
            Share a brief overview of your goals, challenges, and timeline.
            We&apos;ll review your requirements and respond with practical next
            steps.
          </p>
        </div>
      </section>

      <section className="bg-[#FAF9F7] py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <ContactForm contactEmail={siteConfig.email} />
            </div>

            <aside className="space-y-6 lg:col-span-4">
              <div className="rounded-2xl border border-[#E4E2DC] bg-white p-6">
                <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-[#A64821]">
                  Direct Email
                </h2>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="mt-3 inline-flex items-center gap-2 text-base font-semibold text-[#1E2128] hover:text-[#A64821]"
                >
                  <Mail className="h-4 w-4 text-[#C1592E]" aria-hidden="true" />
                  {siteConfig.email}
                </a>
                <p className="mt-2 text-sm text-[#525866]">
                  Prefer email? Reach out directly with your project brief or
                  RFP.
                </p>
              </div>

              <div className="rounded-2xl border border-[#E4E2DC] bg-white p-6">
                <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-[#A64821]">
                  Connect
                </h2>
                <ul className="mt-4 space-y-3 text-sm font-medium text-[#1E2128]">
                  {siteConfig.social.github && (
                    <li>
                      <a
                        href={siteConfig.social.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#A64821]"
                      >
                        GitHub &rarr;
                      </a>
                    </li>
                  )}
                  {siteConfig.social.linkedin && (
                    <li>
                      <a
                        href={siteConfig.social.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#A64821]"
                      >
                        LinkedIn &rarr;
                      </a>
                    </li>
                  )}
                  {siteConfig.social.x && (
                    <li>
                      <a
                        href={siteConfig.social.x}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#A64821]"
                      >
                        X (Twitter) &rarr;
                      </a>
                    </li>
                  )}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}

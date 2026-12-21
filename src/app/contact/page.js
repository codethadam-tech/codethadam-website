import { Mail, MessageSquare, Phone, Send } from "lucide-react";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import ContactForm from "@/components/contact/ContactForm";
import { createMetadata, siteConfig } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Contact & Start a Project",
  description:
    "Get in touch with CodeThadam to discuss your web application, mobile app, SaaS product, or custom software project.",
  path: "/contact",
});

const socialLinks = [
  { label: "LinkedIn", href: siteConfig.social.linkedin },
  { label: "GitHub", href: siteConfig.social.github },
  { label: "Instagram", href: siteConfig.social.instagram },
  { label: "Facebook", href: siteConfig.social.facebook },
  { label: "X (Twitter)", href: siteConfig.social.x },
  { label: "YouTube", href: siteConfig.social.youtube },
].filter((item) => Boolean(item.href));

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
                  Direct Contact
                </h2>
                <div className="mt-4 space-y-3.5 text-sm">
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="flex items-center gap-2.5 font-semibold text-[#1E2128] hover:text-[#A64821]"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#C1592E]" aria-hidden="true" />
                    {siteConfig.email}
                  </a>
                  <a
                    href={siteConfig.contact.phoneHref}
                    className="flex items-center gap-2.5 font-semibold text-[#1E2128] hover:text-[#A64821]"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-[#C1592E]" aria-hidden="true" />
                    {siteConfig.contact.phone} (Call / WhatsApp)
                  </a>
                  <a
                    href={siteConfig.contact.whatsappBusinessHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 font-semibold text-[#1E2128] hover:text-[#A64821]"
                  >
                    <MessageSquare className="h-4 w-4 shrink-0 text-[#C1592E]" aria-hidden="true" />
                    WhatsApp Business: {siteConfig.contact.whatsappBusiness}
                  </a>
                  <a
                    href={siteConfig.contact.telegram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 font-semibold text-[#1E2128] hover:text-[#A64821]"
                  >
                    <Send className="h-4 w-4 shrink-0 text-[#C1592E]" aria-hidden="true" />
                    Telegram: @Codethadam
                  </a>
                </div>
              </div>

              <div className="rounded-2xl border border-[#E4E2DC] bg-white p-6">
                <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-[#A64821]">
                  Connect
                </h2>
                <ul className="mt-4 space-y-3 text-sm font-medium text-[#1E2128]">
                  {socialLinks.map((item) => (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#A64821]"
                      >
                        {item.label} &rarr;
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}

import Link from "next/link";
import Image from "next/image";
import { footerColumns } from "@/data/navigation";
import { siteConfig } from "@/lib/seo";

const socialLinks = [
  { label: "LinkedIn", href: siteConfig.social.linkedin },
  { label: "GitHub", href: siteConfig.social.github },
  { label: "Instagram", href: siteConfig.social.instagram },
  { label: "Facebook", href: siteConfig.social.facebook },
  { label: "X", href: siteConfig.social.x },
  { label: "YouTube", href: siteConfig.social.youtube },
].filter((item) => Boolean(item.href));

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#323743] bg-[#1E2128] text-white">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            {/* Light pill container ensures unmodified #1E2128 logo keeps 16.1:1 contrast */}
            <Link
              href="/"
              className="inline-block rounded-lg bg-white px-4 py-2.5 shadow-xs"
              aria-label="CodeThadam Home"
            >
              <Image
                src="/logos/codethadam-logo.svg"
                alt="CodeThadam"
                width={176}
                height={28}
                className="h-6 w-auto"
              />
            </Link>
            <p className="mt-4 font-mono text-xs uppercase tracking-wider text-[#E07A4F]">
              {siteConfig.tagline}
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#CBD0DA]">
              Independent software development company crafting digital products,
              web and mobile applications, and custom software solutions.
            </p>
            <div className="mt-6 space-y-2 text-sm">
              <div>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="font-medium text-white underline decoration-[#E07A4F] underline-offset-4 hover:text-[#E07A4F]"
                >
                  {siteConfig.email}
                </a>
              </div>
              <div className="text-[#CBD0DA]">
                <a
                  href={siteConfig.contact.phoneHref}
                  className="hover:text-white transition-colors"
                >
                  {siteConfig.contact.phone}
                </a>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8">
            {footerColumns.map((col) => (
              <div key={col.title}>
                <h3 className="font-mono text-xs font-medium uppercase tracking-widest text-[#E07A4F]">
                  {col.title}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm text-[#CBD0DA] transition-colors hover:text-white"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#323743] pt-8 text-xs text-[#CBD0DA] sm:flex-row sm:items-center">
          <p>&copy; {currentYear} CodeThadam. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {socialLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

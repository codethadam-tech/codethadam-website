import Link from "next/link";
import Image from "next/image";
import { footerColumns } from "@/data/navigation";
import { siteConfig } from "@/lib/seo";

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
            <div className="mt-6">
              <a
                href={`mailto:${siteConfig.email}`}
                className="text-sm font-medium text-white underline decoration-[#E07A4F] underline-offset-4 hover:text-[#E07A4F]"
              >
                {siteConfig.email}
              </a>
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
          <div className="flex items-center gap-6">
            {siteConfig.social.github && (
              <a
                href={siteConfig.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                GitHub
              </a>
            )}
            {siteConfig.social.linkedin && (
              <a
                href={siteConfig.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                LinkedIn
              </a>
            )}
            {siteConfig.social.x && (
              <a
                href={siteConfig.social.x}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                X
              </a>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}

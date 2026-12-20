import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { getBreadcrumbJsonLd } from "@/lib/seo";

export default function Breadcrumbs({ items }) {
  const breadcrumbJsonLd = getBreadcrumbJsonLd(items);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <nav aria-label="Breadcrumb" className="mb-6">
        <ol className="flex flex-wrap items-center gap-1.5 text-sm text-[#525866]">
          <li>
            <Link href="/" className="hover:text-[#A64821] transition-colors">
              Home
            </Link>
          </li>
          {items.map((item, idx) => {
            const isLast = idx === items.length - 1;
            return (
              <li key={item.href || item.label} className="flex items-center gap-1.5">
                <ChevronRight className="h-3.5 w-3.5 text-[#717784]" aria-hidden="true" />
                {isLast || !item.href ? (
                  <span className="font-medium text-[#1E2128]" aria-current="page">
                    {item.label}
                  </span>
                ) : (
                  <Link href={item.href} className="hover:text-[#A64821] transition-colors">
                    {item.label}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}

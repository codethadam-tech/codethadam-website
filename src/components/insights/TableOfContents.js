"use client";

import { useEffect, useState } from "react";
import { ChevronDown, List } from "lucide-react";

export default function TableOfContents({ items, variant = "both" }) {
  const [activeId, setActiveId] = useState(items[0]?.id || "");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!items.length) return;

    const elements = items
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-96px 0px -65% 0px",
        threshold: 0,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [items]);

  if (!items.length) return null;

  return (
    <>
      {/* Mobile compact collapsible TOC */}
      {(variant === "mobile" || variant === "both") && (
        <div className="mb-8 rounded-xl border border-[#E4E2DC] bg-[#FAF9F7] lg:hidden">
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          className="flex min-h-[48px] w-full items-center justify-between px-4 py-3 text-left text-sm font-semibold text-[#1E2128]"
        >
          <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#A64821]">
            <List className="h-4 w-4" aria-hidden="true" />
            Table of Contents ({items.length})
          </span>
          <ChevronDown
            className={`h-4 w-4 text-[#525866] transition-transform ${
              mobileOpen ? "rotate-180" : ""
            }`}
            aria-hidden="true"
          />
        </button>

        {mobileOpen && (
          <nav
            aria-label="Article table of contents"
            className="border-t border-[#E4E2DC] px-4 py-3"
          >
            <ol className="space-y-2 text-sm">
              {items.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => setMobileOpen(false)}
                    className={`block py-1 transition-colors ${
                      activeId === item.id
                        ? "font-semibold text-[#A64821]"
                        : "text-[#525866] hover:text-[#1E2128]"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        )}
      </div>
      )}

      {/* Desktop sticky sidebar TOC */}
      {(variant === "desktop" || variant === "both") && (
      <aside
        aria-label="Article table of contents"
        className="hidden lg:block lg:sticky lg:top-24 lg:self-start"
      >
        <div className="max-h-[calc(100vh-7.5rem)] overflow-y-auto rounded-xl border border-[#E4E2DC] bg-[#FAF9F7] p-5">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#A64821]">
            On This Page
          </p>
          <nav className="mt-4">
            <ol className="space-y-1 border-l border-[#E4E2DC] text-sm">
              {items.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className={`-ml-px block border-l-2 py-1.5 pl-3.5 leading-snug transition-colors ${
                        isActive
                          ? "border-[#C1592E] font-semibold text-[#A64821]"
                          : "border-transparent text-[#525866] hover:border-[#CCC9C0] hover:text-[#1E2128]"
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ol>
          </nav>
        </div>
      </aside>
      )}
    </>
  );
}

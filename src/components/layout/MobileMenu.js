"use client";

import { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowUpRight, X } from "lucide-react";
import { navLinks } from "@/data/navigation";

export default function MobileMenu({ isOpen, onClose }) {
  const pathname = usePathname();

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 md:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation"
    >
      <div
        className="fixed inset-0 bg-[#1E2128]/50 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="fixed inset-y-0 right-0 flex w-full max-w-xs flex-col bg-white p-6 shadow-xl">
        <div className="flex items-center justify-between border-b border-[#E4E2DC] pb-4">
          <Link href="/" onClick={onClose} aria-label="CodeThadam Home">
            <Image
              src="/logos/codethadam-logo.svg"
              alt="CodeThadam"
              width={160}
              height={25}
              className="h-6 w-auto"
            />
          </Link>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#E4E2DC] text-[#1E2128] hover:bg-[#F3F1ED]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Mobile Navigation Links" className="mt-6 flex flex-col gap-2">
          {navLinks.map((link) => {
            const isActive =
              pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={onClose}
                className={`flex min-h-[44px] items-center rounded-lg px-4 text-base font-medium transition-colors ${
                  isActive
                    ? "bg-[#FDF3EF] text-[#A64821]"
                    : "text-[#1E2128] hover:bg-[#F3F1ED]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto pt-6 border-t border-[#E4E2DC]">
          <Link
            href="/contact"
            onClick={onClose}
            className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#C1592E] px-5 py-3 text-base font-semibold text-white hover:bg-[#A64821]"
          >
            Start a Project
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}

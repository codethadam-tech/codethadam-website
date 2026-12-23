"use client";

import { useEffect, useState } from "react";
import { Check, Copy, ExternalLink, Share2, X } from "lucide-react";

export default function ShareButtons({ url, title, variant = "button" }) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  const shareLinks = [
    {
      name: "LinkedIn",
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
      ariaLabel: "Share this article on LinkedIn",
    },
    {
      name: "WhatsApp",
      href: `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`,
      ariaLabel: "Share this article on WhatsApp",
    },
    {
      name: "X (Twitter)",
      href: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`,
      ariaLabel: "Share this article on X",
    },
  ];

  useEffect(() => {
    if (!open) return;
    function handleKey(e) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      const input = document.createElement("input");
      input.value = url;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <>
      {variant === "icon" ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-haspopup="dialog"
          aria-label={`Share ${title}`}
          title="Share article"
          className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#E4E2DC] bg-white text-[#1E2128] shadow-md ring-1 ring-black/5 transition-all hover:border-[#C1592E] hover:bg-[#FDF3EF] hover:text-[#C1592E]"
        >
          <Share2 className="h-4 w-4" aria-hidden="true" />
        </button>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-haspopup="dialog"
          className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-full border border-[#E4E2DC] bg-[#FAF9F7] px-4 py-2 text-xs font-semibold text-[#1E2128] transition-colors hover:border-[#C1592E] hover:bg-[#FDF3EF] hover:text-[#A64821]"
        >
          <Share2 className="h-3.5 w-3.5 text-[#C1592E]" aria-hidden="true" />
          <span>Share</span>
        </button>
      )}

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="share-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <div
            className="fixed inset-0 bg-[#1E2128]/50 backdrop-blur-xs"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />

          <div className="relative z-10 w-full max-w-md rounded-2xl border border-[#E4E2DC] bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between border-b border-[#E4E2DC] pb-4">
              <h2
                id="share-modal-title"
                className="text-base font-bold text-[#1E2128]"
              >
                Share this article
              </h2>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close share dialog"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E4E2DC] text-[#525866] transition-colors hover:bg-[#F3F1ED] hover:text-[#1E2128]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-2.5">
              {shareLinks.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  aria-label={item.ariaLabel}
                  className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-[#E4E2DC] bg-[#FAF9F7] px-3 py-2 text-xs font-semibold text-[#1E2128] transition-colors hover:border-[#C1592E] hover:bg-[#FDF3EF] hover:text-[#A64821]"
                >
                  <span>{item.name}</span>
                  <ExternalLink className="h-3 w-3 text-[#717784]" aria-hidden="true" />
                </a>
              ))}
            </div>

            <div className="mt-5 border-t border-[#E4E2DC] pt-4">
              <label
                htmlFor="share-article-url"
                className="block font-mono text-[11px] font-medium uppercase tracking-wider text-[#525866]"
              >
                Article Link
              </label>
              <div className="mt-2 flex items-center gap-2">
                <input
                  id="share-article-url"
                  type="text"
                  readOnly
                  value={url}
                  onFocus={(e) => e.target.select()}
                  className="min-w-0 flex-1 rounded-lg border border-[#E4E2DC] bg-[#FAF9F7] px-3 py-2 font-mono text-xs text-[#525866]"
                />
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-lg bg-[#C1592E] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#A64821]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy Link</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

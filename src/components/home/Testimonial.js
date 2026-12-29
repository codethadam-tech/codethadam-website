"use client";

import { useEffect, useState } from "react";
import CircularGallery from "./CircularGallery";

const HIGHLIGHTS = [
  {
    title: "Direct Engineering",
    meta: "Collaboration • Zero Middlemen",
    quote:
      "You work directly with the engineers designing and building your product from day one.",
    avatar:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=85",
  },
  {
    title: "Clear Milestones",
    meta: "Delivery • Weekly Demos",
    quote:
      "Working software is shared early and often so scope, UX, and timelines stay aligned.",
    avatar:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=85",
  },
  {
    title: "Business-First Stack",
    meta: "Architecture • Built to Scale",
    quote:
      "Every technical choice is weighed against your budget, launch goals, and long-term growth.",
    avatar:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=85",
  },
  {
    title: "Full Ownership",
    meta: "Handover • Clean Codebase",
    quote:
      "Readable code, structured repositories, and clear docs so your software stays your asset.",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=85",
  },
  {
    title: "Honest Estimates",
    meta: "Planning • Transparent Scope",
    quote:
      "Straightforward assessments of effort, trade-offs, and risks before a single line is written.",
    avatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=85",
  },
  {
    title: "Post-Launch Care",
    meta: "Support • Continuous Evolution",
    quote:
      "Reliable maintenance, performance checks, and feature iterations as your users grow.",
    avatar:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=85",
  },
];

const CARD_WIDTH = 780;
const CARD_HEIGHT = 1000;

function wrapLines(ctx, text, maxWidth, maxLines = 3) {
  const words = text.split(/\s+/);
  const lines = [];
  let current = "";

  for (let i = 0; i < words.length; i++) {
    const candidate = current ? `${current} ${words[i]}` : words[i];
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = words[i];
      if (lines.length === maxLines - 1) {
        const rest = [current, ...words.slice(i + 1)].join(" ");
        let trimmed = rest;
        while (
          trimmed.length > 3 &&
          ctx.measureText(`${trimmed}...`).width > maxWidth
        ) {
          trimmed = trimmed.slice(0, -1).trimEnd();
        }
        lines.push(`${trimmed}...`);
        return lines;
      }
    }
  }

  if (current) lines.push(current);
  return lines.slice(0, maxLines);
}

function renderCardTexture(item, image) {
  if (typeof document === "undefined") return "";
  const canvas = document.createElement("canvas");
  canvas.width = CARD_WIDTH;
  canvas.height = CARD_HEIGHT;
  const ctx = canvas.getContext("2d");
  if (!ctx) return "";

  const baseGrad = ctx.createLinearGradient(0, 0, 0, CARD_HEIGHT);
  baseGrad.addColorStop(0, "#2A2422");
  baseGrad.addColorStop(1, "#14161B");
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, CARD_WIDTH, CARD_HEIGHT);

  if (image) {
    const scale = Math.max(
      CARD_WIDTH / image.naturalWidth,
      CARD_HEIGHT / image.naturalHeight
    );
    const drawW = image.naturalWidth * scale;
    const drawH = image.naturalHeight * scale;
    const drawX = (CARD_WIDTH - drawW) / 2;
    const drawY = Math.min(0, (CARD_HEIGHT - drawH) * 0.22);
    ctx.drawImage(image, drawX, drawY, drawW, drawH);
  } else {
    ctx.fillStyle = "rgba(193, 89, 46, 0.16)";
    ctx.beginPath();
    ctx.arc(CARD_WIDTH / 2, CARD_HEIGHT * 0.34, 150, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "rgba(255, 255, 255, 0.85)";
    ctx.font = "700 96px Inter, system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const initials = item.title
      .split(" ")
      .map((part) => part[0])
      .join("")
      .slice(0, 2);
    ctx.fillText(initials, CARD_WIDTH / 2, CARD_HEIGHT * 0.34);
    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";
  }

  // Smooth dark bottom fade
  const overlay = ctx.createLinearGradient(
    0,
    CARD_HEIGHT * 0.34,
    0,
    CARD_HEIGHT
  );
  overlay.addColorStop(0, "rgba(10, 6, 5, 0)");
  overlay.addColorStop(0.28, "rgba(10, 6, 5, 0.56)");
  overlay.addColorStop(0.52, "rgba(10, 6, 5, 0.92)");
  overlay.addColorStop(0.74, "rgba(10, 6, 5, 0.98)");
  overlay.addColorStop(1, "#0a0605");
  ctx.fillStyle = overlay;
  ctx.fillRect(0, CARD_HEIGHT * 0.32, CARD_WIDTH, CARD_HEIGHT * 0.68);

  const padX = 42;
  const titleY = CARD_HEIGHT - 278;

  // Title
  ctx.fillStyle = "#ffffff";
  ctx.font = "700 50px Inter, system-ui, sans-serif";
  ctx.fillText(item.title, padX, titleY);

  // Subtitle / meta
  ctx.fillStyle = "#E88D67";
  ctx.font = "500 28px Inter, system-ui, sans-serif";
  ctx.fillText(item.meta, padX, nameYOffset(titleY));

  // 2-3 line statement
  ctx.fillStyle = "rgba(255, 255, 255, 0.96)";
  ctx.font = "500 36px Inter, system-ui, sans-serif";
  const lines = wrapLines(ctx, item.quote, CARD_WIDTH - padX * 2, 3);
  lines.forEach((line, idx) => {
    ctx.fillText(line, padX, titleY + 114 + idx * 50);
  });

  return canvas.toDataURL("image/png");
}

function nameYOffset(y) {
  return y + 46;
}

export default function Testimonial() {
  const [galleryItems, setGalleryItems] = useState(() =>
    HIGHLIGHTS.map((item) => ({
      image: item.avatar,
      text: item.title,
      alt: `${item.title} — CodeThadam`,
    }))
  );

  useEffect(() => {
    let active = true;

    HIGHLIGHTS.forEach((item, index) => {
      const fallback = renderCardTexture(item, null);
      if (fallback && active) {
        setGalleryItems((prev) => {
          const next = [...prev];
          next[index] = { ...next[index], image: fallback };
          return next;
        });
      }

      const img = new Image();
      img.crossOrigin = "anonymous";
      img.decoding = "async";
      img.onload = () => {
        if (!active) return;
        const dataUrl = renderCardTexture(item, img);
        if (!dataUrl) return;
        setGalleryItems((prev) => {
          const next = [...prev];
          next[index] = {
            ...next[index],
            image: dataUrl,
          };
          return next;
        });
      };
      img.src = item.avatar;
    });

    return () => {
      active = false;
    };
  }, []);

  return (
    <section id="testimonials" className="w-full border-b border-[#E4E2DC] bg-[#FAF9F7] py-0">
      <div className="relative isolate overflow-hidden bg-white py-10 text-[#1E2128] lg:py-12">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-widest text-[#A64821]">
                <span
                  className="h-2 w-2 rounded-full bg-[#C1592E]"
                  aria-hidden="true"
                />
                07 / Client Experience
              </p>
              <h2 className="mt-3 text-3xl font-extrabold leading-[1.12] tracking-tight text-[#1E2128] sm:text-4xl">
                Designed for{" "}
                <span className="font-serif font-normal italic text-[#C1592E]">
                  Lasting Partnerships
                </span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#525866] sm:text-base">
              Drag horizontally through how CodeThadam collaborates with
              founders and teams from first scope to production.
            </p>
          </div>
        </div>

        <div className="relative mt-2 h-[440px] w-full sm:h-[480px] lg:mt-3 lg:h-[520px]">
          <CircularGallery
            items={galleryItems}
            bend={3}
            textColor="#1E2128"
            borderRadius={0.05}
            scrollEase={0.05}
            itemSize={1.14}
            itemAspect={0.78}
            gap={0.24}
            wave={1}
            fadeEdges={0.12}
            shadow={0.25}
            scrollSpeed={2}
            autoScroll={0.65}
            snap
            grayscale={false}
            showTitles={false}
            openOnClick={false}
            intro
          />
        </div>
      </div>
    </section>
  );
}

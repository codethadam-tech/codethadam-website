"use client";

import { Suspense, useEffect, useRef } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import Script from "next/script";
import { GA_MEASUREMENT_ID, trackEvent, trackPageView } from "@/lib/analytics";

function AnalyticsTracker() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const lastTrackedUrl = useRef("");

  // Track initial load and client-side route transitions without duplicates
  useEffect(() => {
    if (!GA_MEASUREMENT_ID) return;
    const query = searchParams?.toString();
    const url = query ? `${pathname}?${query}` : pathname;

    if (lastTrackedUrl.current === url) return;
    lastTrackedUrl.current = url;
    trackPageView(url);
  }, [pathname, searchParams]);

  // Delegated click listener for contact_click and outbound_click (keeps Server Components server-rendered)
  useEffect(() => {
    if (!GA_MEASUREMENT_ID) return;

    function handleClick(event) {
      const anchor = event.target?.closest?.("a");
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href) return;

      if (href.startsWith("mailto:")) {
        trackEvent("contact_click", {
          contact_channel: "email",
          source_path: pathname,
        });
        return;
      }

      if (href.startsWith("tel:")) {
        trackEvent("contact_click", {
          contact_channel: "phone",
          source_path: pathname,
        });
        return;
      }

      if (href === "/contact" || href.startsWith("/contact?")) {
        trackEvent("contact_click", {
          contact_channel: "contact_cta",
          source_path: pathname,
        });
        return;
      }

      if (href.startsWith("http://") || href.startsWith("https://")) {
        try {
          const parsed = new URL(href);
          if (parsed.origin !== window.location.origin) {
            trackEvent("outbound_click", {
              link_domain: parsed.hostname,
              link_path: parsed.pathname,
              source_path: pathname,
            });
          }
        } catch {
          // Ignore malformed URLs
        }
      }
    }

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, [pathname]);

  return null;
}

export default function GoogleAnalytics() {
  if (!GA_MEASUREMENT_ID) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          gtag('js', new Date());
          gtag('config', '${GA_MEASUREMENT_ID}', { send_page_view: false });
        `}
      </Script>
      <Suspense fallback={null}>
        <AnalyticsTracker />
      </Suspense>
    </>
  );
}

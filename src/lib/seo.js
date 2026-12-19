export const siteConfig = {
  name: "CodeThadam",
  tagline: "Building a Path Through Technology.",
  description:
    "CodeThadam is an independent software development company building digital products, web applications, mobile apps, and custom software solutions.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://codethadam.com").replace(/\/$/, ""),
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "codetadam@gmail.com",
  social: {
    github: "https://github.com/codethadam-tech",
    linkedin: "https://www.linkedin.com/company/codethadam",
    x: "https://x.com/codethadam",
  },
  ogImage: "/api/og",
};

export function createMetadata({
  title,
  description = siteConfig.description,
  path = "/",
  type = "website",
  noIndex = false,
}) {
  const canonical = `${siteConfig.url}${path === "/" ? "" : path}`;
  const fullTitle = title ? `${title} | ${siteConfig.name}` : `${siteConfig.name} — ${siteConfig.tagline}`;

  return {
    title: fullTitle,
    description,
    icons: {
      icon: [{ url: "/icons/codethadam-icon.svg", type: "image/svg+xml" }],
      shortcut: "/icons/codethadam-icon.svg",
      apple: "/icons/codethadam-icon.svg",
    },
    alternates: {
      canonical,
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      title: fullTitle,
      description,
      url: canonical,
      siteName: siteConfig.name,
      type,
      images: [
        {
          url: `${siteConfig.url}/logos/codethadam-logo.svg`,
          width: 1534,
          height: 240,
          alt: "CodeThadam — Building a Path Through Technology",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [`${siteConfig.url}/logos/codethadam-logo.svg`],
    },
  };
}

export function getOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    logo: `${siteConfig.url}/logos/codethadam-logo.svg`,
    description: siteConfig.description,
    email: siteConfig.email,
    sameAs: [
      siteConfig.social.github,
      siteConfig.social.linkedin,
      siteConfig.social.x,
    ],
  };
}

export function getServiceJsonLd({ name, description, path }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: `${siteConfig.url}${path}`,
    provider: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
  };
}

export function getArticleJsonLd({ title, description, path, datePublished, author }) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    url: `${siteConfig.url}${path}`,
    datePublished,
    author: author
      ? { "@type": "Person", name: author }
      : { "@type": "Organization", name: siteConfig.name },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      logo: {
        "@type": "ImageObject",
        url: `${siteConfig.url}/logos/codethadam-logo.svg`,
      },
    },
  };
}

export const siteConfig = {
  name: "CodeThadam",
  tagline: "Building a Path Through Technology.",
  description:
    "CodeThadam is an independent software development company building digital products, web applications, mobile apps, and custom software solutions.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://codethadam.vercel.app").replace(/\/$/, ""),
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "codethadam@gmail.com",
  contact: {
    phone: "+91 8098616038",
    phoneHref: "tel:+918098616038",
    whatsapp: "https://wa.me/918098616038",
    whatsappBusiness: "+91 7092616038",
    whatsappBusinessHref: "https://wa.me/917092616038",
    telegram: "https://t.me/Codethadam",
  },
  social: {
    linkedin: "https://www.linkedin.com/company/codethadam/",
    github: "https://github.com/codethadam-tech",
    instagram: "https://www.instagram.com/codethadam/",
    facebook: "https://www.facebook.com/profile.php?id=61597601557778",
    x: "https://x.com/codethadam",
    youtube: "https://www.youtube.com/@CodeThadam",
  },
  ogImage: "/images/og-cover.jpg",
};

export function createMetadata({
  title,
  description = siteConfig.description,
  path = "/",
  type = "website",
  noIndex = false,
  image = siteConfig.ogImage,
  imageAlt = "CodeThadam — Building a Path Through Technology",
}) {
  const canonical = `${siteConfig.url}${path === "/" ? "" : path}`;
  const fullTitle = !title
    ? `${siteConfig.name} — ${siteConfig.tagline}`
    : title.includes(siteConfig.name)
      ? title
      : `${title} | ${siteConfig.name}`;
  const imageUrl = image.startsWith("http") ? image : `${siteConfig.url}${image}`;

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
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [imageUrl],
    },
  };
}

export function getOrganizationJsonLd() {
  const sameAs = [
    siteConfig.social.linkedin,
    siteConfig.social.github,
    siteConfig.social.instagram,
    siteConfig.social.facebook,
    siteConfig.social.x,
    siteConfig.social.youtube,
  ].filter(Boolean);

  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteConfig.url}/#organization`,
    name: siteConfig.name,
    url: siteConfig.url,
    logo: `${siteConfig.url}/logos/codethadam-logo.svg`,
    description: siteConfig.description,
    email: siteConfig.email,
    telephone: siteConfig.contact.phone,
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

export function getWebSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    publisher: {
      "@id": `${siteConfig.url}/#organization`,
    },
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

export function getBreadcrumbJsonLd(items) {
  const list = [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: siteConfig.url,
    },
    ...items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 2,
      name: item.label,
      ...(item.href ? { item: `${siteConfig.url}${item.href}` } : {}),
    })),
  ];

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: list,
  };
}

export function getArticleJsonLd({
  title,
  description,
  path,
  datePublished,
  dateModified,
  author,
  image,
}) {
  const articleUrl = `${siteConfig.url}${path}`;
  const imageUrl = image
    ? image.startsWith("http")
      ? image
      : `${siteConfig.url}${image}`
    : `${siteConfig.url}${siteConfig.ogImage}`;

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": articleUrl,
    },
    headline: title,
    description,
    url: articleUrl,
    image: imageUrl,
    datePublished,
    dateModified: dateModified || datePublished,
    author: author
      ? { "@type": "Organization", name: author }
      : { "@type": "Organization", name: siteConfig.name },
    publisher: {
      "@type": "Organization",
      "@id": `${siteConfig.url}/#organization`,
      name: siteConfig.name,
      logo: {
        "@type": "ImageObject",
        url: `${siteConfig.url}/logos/codethadam-logo.svg`,
      },
    },
  };
}

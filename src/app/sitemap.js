import { siteConfig } from "@/lib/seo";
import { services } from "@/data/services";
import { projects } from "@/data/projects";
import { products } from "@/data/products";
import { articles } from "@/data/insights";

export default function sitemap() {
  const staticPaths = [
    "",
    "/about",
    "/services",
    "/work",
    ...(products.length > 0 ? ["/products"] : []),
    ...(articles.length > 0 ? ["/insights"] : []),
    "/contact",
    "/privacy-policy",
    "/terms-and-conditions",
  ];

  const staticRoutes = staticPaths.map((route) => ({
    url: `${siteConfig.url}${route}`,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : 0.8,
  }));

  const serviceRoutes = services.map((service) => ({
    url: `${siteConfig.url}/services/${service.slug}`,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const projectRoutes = projects.map((project) => ({
    url: `${siteConfig.url}/work/${project.slug}`,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const articleRoutes = articles.map((article) => ({
    url: `${siteConfig.url}/insights/${article.slug}`,
    lastModified: article.publishedAt,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...serviceRoutes, ...projectRoutes, ...articleRoutes];
}

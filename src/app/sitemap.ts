import type { MetadataRoute } from "next";
import { journal } from "@/content/journal";
import { projects } from "@/content/projects";
import { navItems, site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    ...navItems.map((item) => item.href),
    ...projects.map((project) => `/work/${project.slug}`),
    ...journal.map((post) => `/journal/${post.slug}`),
    "/privacy",
    "/terms",
  ];
  return paths.map((path) => ({ url: `${site.url}${path}` }));
}

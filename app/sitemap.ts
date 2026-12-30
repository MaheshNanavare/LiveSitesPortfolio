import type { MetadataRoute } from "next";
import { experience } from "@/data/experience";
import { projects } from "@/data/projects";
import { siteUrl } from "@/data/site";

export const dynamic = "force-static";

// The blog is left out until the first real post is published, like the
// Writing link in components/SiteNav.tsx. Add both together.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl },
    ...experience.map((job) => ({ url: `${siteUrl}/experience/${job.slug}` })),
    ...projects.map((project) => ({ url: `${siteUrl}/projects/${project.slug}` })),
    { url: `${siteUrl}/projects/rex-sapiens` },
  ];
}

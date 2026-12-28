import type { MetadataRoute } from "next";
import { experience } from "@/data/experience";
import { siteUrl } from "@/data/site";

export const dynamic = "force-static";

// The blog is left out until the first real post is published, like the
// Writing link in components/SiteNav.tsx. Add both together.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl },
    ...experience.map((job) => ({ url: `${siteUrl}/experience/${job.slug}` })),
  ];
}

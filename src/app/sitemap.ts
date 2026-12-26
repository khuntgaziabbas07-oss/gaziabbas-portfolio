import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { campusImage, portrait } from "@/data/site";
import { absoluteUrl, siteUrl } from "@/lib/site-url";

/** One page, so one entry: sections such as #projects are not separate addresses. */
export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteUrl) return [];
  return [
    {
      url: absoluteUrl("/"),
      images: [portrait, ...projects.map(({ image }) => image), campusImage].map(({ src }) => absoluteUrl(src)),
    },
  ];
}

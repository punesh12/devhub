import type { MetadataRoute } from "next";

import { BLOG_POSTS } from "@/constants/blog";
import {
  ABOUT_PATH,
  BLOG_PATH,
  PRIVACY_PATH,
  SITE_URL,
  SYLLABUS_PATH,
  TERMS_PATH,
} from "@/constants/site";

const STATIC_PATHS = [
  "/",
  ABOUT_PATH,
  BLOG_PATH,
  SYLLABUS_PATH,
  TERMS_PATH,
  PRIVACY_PATH,
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries: MetadataRoute.Sitemap = STATIC_PATHS.map((path) => ({
    url: `${SITE_URL}${path === "/" ? "" : path}`,
    lastModified: new Date(),
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));

  const blogEntries: MetadataRoute.Sitemap = BLOG_POSTS.map((post) => ({
    url: `${SITE_URL}${BLOG_PATH}/${post.slug}`,
    lastModified: new Date(`${post.date}T00:00:00Z`),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...staticEntries, ...blogEntries];
}

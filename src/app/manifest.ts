import type { MetadataRoute } from "next";

import { SITE_DESCRIPTION, SITE_NAME } from "@/constants/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_NAME,
    short_name: "DevHub",
    description: SITE_DESCRIPTION,
    start_url: "/",
    display: "standalone",
    background_color: "#09090b",
    theme_color: "#6366f1",
    lang: "en-IN",
  };
}

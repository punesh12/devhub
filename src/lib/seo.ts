import type { Metadata } from "next";

import { SITE_LOCALE, SITE_NAME, SITE_URL } from "@/constants/site";

import type { PageSeo } from "@/constants/seo";

export const toAbsoluteUrl = (path: string): string => {
  if (path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (normalized === "/") {
    return `${SITE_URL}/`;
  }
  return `${SITE_URL}${normalized}`;
};

export const clipDescription = (text: string, max = 160): string => {
  if (text.length <= max) {
    return text;
  }
  const sliced = text.slice(0, max - 1);
  const lastSpace = sliced.lastIndexOf(" ");
  return `${sliced.slice(0, lastSpace > 80 ? lastSpace : max - 1)}.`;
};

interface BuildMetadataOptions extends PageSeo {
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  tags?: string[];
  noIndex?: boolean;
  image?: string;
}

export const buildMetadata = ({
  title,
  description,
  path,
  absoluteTitle,
  type = "website",
  publishedTime,
  modifiedTime,
  tags,
  noIndex = false,
  image,
}: BuildMetadataOptions): Metadata => {
  const url = toAbsoluteUrl(path);
  const metaDescription = clipDescription(description);
  const resolvedTitle = absoluteTitle ?? `${title} | ${SITE_NAME}`;
  const ogImage = image
    ? [
        {
          url: toAbsoluteUrl(image),
          alt: resolvedTitle,
        },
      ]
    : undefined;

  return {
    title: absoluteTitle ? { absolute: absoluteTitle } : title,
    description: metaDescription,
    alternates: {
      canonical: url,
    },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
    openGraph: {
      type,
      locale: SITE_LOCALE,
      url,
      siteName: SITE_NAME,
      title: resolvedTitle,
      description: metaDescription,
      ...(ogImage ? { images: ogImage } : {}),
      ...(type === "article"
        ? {
            publishedTime,
            modifiedTime,
            authors: [SITE_NAME],
            ...(tags && tags.length > 0 ? { tags } : {}),
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedTitle,
      description: metaDescription,
      ...(ogImage ? { images: ogImage.map((item) => item.url) } : {}),
    },
  };
};

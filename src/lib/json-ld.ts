import { FAQ_ITEMS } from "@/constants/faq";
import { TRACKS } from "@/constants/tracks";
import {
  ADMISSIONS_EMAIL,
  BLOG_PATH,
  SITE_DESCRIPTION,
  SITE_LANGUAGE,
  SITE_NAME,
  SITE_URL,
  SYLLABUS_PATH,
} from "@/constants/site";
import { LEGAL_COUNTRY, LEGAL_VENUE } from "@/constants/legal";
import { toAbsoluteUrl } from "@/lib/seo";

import type { BlogPost } from "@/constants/blog";

const ORG_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["EducationalOrganization", "Organization"],
      "@id": ORG_ID,
      name: SITE_NAME,
      url: SITE_URL,
      email: ADMISSIONS_EMAIL,
      description: SITE_DESCRIPTION,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Chandrapur",
        addressRegion: "Maharashtra",
        addressCountry: LEGAL_COUNTRY === "India" ? "IN" : LEGAL_COUNTRY,
        streetAddress: LEGAL_VENUE,
      },
      areaServed: {
        "@type": "Country",
        name: "India",
      },
    },
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: SITE_URL,
      name: SITE_NAME,
      description: SITE_DESCRIPTION,
      inLanguage: SITE_LANGUAGE,
      publisher: { "@id": ORG_ID },
    },
  ],
};

export const homeOfferingsJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    ...TRACKS.map((track) => ({
      "@type": "Course",
      name: track.title,
      description: track.blurb,
      url: toAbsoluteUrl(SYLLABUS_PATH),
      provider: { "@id": ORG_ID },
      educationalLevel: "Undergraduate",
      inLanguage: SITE_LANGUAGE,
      offers: {
        "@type": "Offer",
        category: "Paid",
        price: String(track.listPrice),
        priceCurrency: "INR",
        availability: "https://schema.org/LimitedAvailability",
        url: toAbsoluteUrl("/"),
      },
      hasCourseInstance: {
        "@type": "CourseInstance",
        courseMode: "https://schema.org/Online",
        courseWorkload: track.id === "3m" ? "PT10H" : "PT12H",
      },
    })),
    {
      "@type": "FAQPage",
      mainEntity: FAQ_ITEMS.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
};

export const blogPostingJsonLd = (post: BlogPost) => ({
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: post.title,
  description: post.excerpt,
  datePublished: post.date,
  dateModified: post.date,
  inLanguage: SITE_LANGUAGE,
  keywords: post.tags.join(", "),
  image: toAbsoluteUrl(post.cover.src),
  author: { "@id": ORG_ID },
  publisher: { "@id": ORG_ID },
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": toAbsoluteUrl(`${BLOG_PATH}/${post.slug}`),
  },
});

export const breadcrumbJsonLd = (crumbs: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: crumbs.map((crumb, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: crumb.name,
    item: toAbsoluteUrl(crumb.path),
  })),
});

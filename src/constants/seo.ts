import {
  ABOUT_PATH,
  BLOG_PATH,
  PRIVACY_PATH,
  SITE_DESCRIPTION,
  SITE_TITLE,
  SYLLABUS_PATH,
  TERMS_PATH,
} from "@/constants/site";

export interface PageSeo {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: string;
}

export const SITE_KEYWORDS = [
  "software engineering internship",
  "remote internship India",
  "B.Tech internship Maharashtra",
  "diploma industrial training",
  "GitHub pull request training",
  "Vidarbha software training",
] as const;

export const HOME_SEO: PageSeo = {
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  path: "/",
  absoluteTitle: SITE_TITLE,
};

export const ABOUT_SEO: PageSeo = {
  title: "About",
  description:
    "DevHub Academy is a Vidarbha-first remote engineering floor. Tickets, pull requests, a live SaaS, and honest hiring support. No fake placement promises.",
  path: ABOUT_PATH,
};

export const BLOG_SEO: PageSeo = {
  title: "Blog",
  description:
    "Notes from the DevHub engineering floor: code review, AI at work, internships, and hiring support without a placement poster.",
  path: BLOG_PATH,
};

export const SYLLABUS_SEO: PageSeo = {
  title: "Syllabus",
  description:
    "Public syllabus for the 3-month Product Engineering and 6-month Systems and AI tracks. Hours, stack, mocks, and GST-inclusive fees.",
  path: SYLLABUS_PATH,
};

export const TERMS_SEO: PageSeo = {
  title: "Terms",
  description:
    "Enrollment terms for DevHub Academy: fees, 7-day refunds, EU cooling-off, intellectual property, liability, and Indian governing law.",
  path: TERMS_PATH,
};

export const PRIVACY_SEO: PageSeo = {
  title: "Privacy",
  description:
    "How DevHub Academy handles student data under GDPR, UK GDPR, India’s DPDP Act, and California CCPA/CPRA. We do not sell personal data.",
  path: PRIVACY_PATH,
};

export const NOT_FOUND_SEO: PageSeo = {
  title: "Page not found",
  description: "This page does not exist. Return to the DevHub Academy floor.",
  path: "/404",
};

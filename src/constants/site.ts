import type { NavLink } from "@/types/site";

export const SITE_NAME = "DevHub Academy";
export const SITE_TAGLINE = "Simulated software engineering floor";
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://devhub.academy"
).replace(/\/$/, "");
export const SITE_TITLE = `${SITE_NAME} | Remote software internship with real PRs`;
export const SITE_DESCRIPTION =
  "Remote 3 and 6 month internships for diploma and B.Tech students. Real GitHub PRs, a live SaaS, ATS resume, and mocks. Vidarbha first. No 100% placement.";
export const SITE_LOCALE = "en_IN";
export const SITE_LANGUAGE = "en-IN";
export const NAVBAR_HEIGHT = 64;
export const NAV_SOLID_SCROLL_PX = 20;
export const NAV_ANCHOR_OFFSET = -80;
export const THEME_CYCLE = ["system", "light", "dark"] as const;
export const TOUCH_TARGET_MIN = 44;
export const ADMISSIONS_EMAIL = "admissions@devhub.academy";
export const REFUND_DAYS = 7;
export const REFUND_POLICY = `Full refund within ${REFUND_DAYS} days of payment if you email us.`;
export const THEME_STORAGE_KEY = "devhub-theme";
export const SYLLABUS_PATH = "/syllabus";
export const ABOUT_PATH = "/about";
export const BLOG_PATH = "/blog";
export const TERMS_PATH = "/terms";
export const PRIVACY_PATH = "/privacy";

export const NAV_LINKS: NavLink[] = [
  { href: "#tracks", label: "Programs" },
  { href: "#job-ready", label: "Job Ready" },
  { href: "#placement", label: "Placement" },
  // { href: "#metrics", label: "Metrics" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
];

export const COMPANY_LINKS: NavLink[] = [
  { href: ABOUT_PATH, label: "About" },
  { href: BLOG_PATH, label: "Blog" },
  { href: SYLLABUS_PATH, label: "Syllabus" },
];

export const LEGAL_LINKS: NavLink[] = [
  { href: TERMS_PATH, label: "Terms" },
  { href: PRIVACY_PATH, label: "Privacy" },
];

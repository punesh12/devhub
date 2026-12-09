import { REFUND_DAYS } from "@/constants/site";

import type { TrackId } from "@/types/site";

export interface TrackFeature {
  id: string;
  label: string;
}

export interface ProgramTrack {
  id: TrackId;
  eyebrow: string;
  title: string;
  blurb: string;
  listPrice: number;
  groupPrice: number;
  featured: boolean;
  features: TrackFeature[];
  footerNote: string;
}

export const TRACKS: ProgramTrack[] = [
  {
    id: "3m",
    eyebrow: "Industry Immersion",
    title: "3-Month Product Engineering",
    blurb:
      "Join a remote engineering floor. Ship CampusOps, a live SaaS, with named module ownership, pull requests, and professional AI workflow.",
    listPrice: 4999,
    groupPrice: 3999,
    featured: false,
    footerNote: `144 structured hours · ${REFUND_DAYS}-day refund`,
    features: [
      { id: "next", label: "Next.js App Router, TypeScript, PostgreSQL" },
      { id: "prs", label: "Named seat, merged PRs, senior review" },
      { id: "ai", label: "Cursor used as a teammate you supervise" },
      { id: "pay", label: "Auth, tenancy, and production deploy" },
      { id: "ci", label: "GitHub Actions lint, typecheck, and tests" },
      { id: "mocks", label: "Two mock interviews + ATS resume + HR drills" },
    ],
  },
  {
    id: "6m",
    eyebrow: "Engineering Fellowship",
    title: "6-Month Systems & AI Engineering",
    blurb:
      "Complete Immersion, then add jobs, cache, real-time systems, and an AI feature with evals. Those are the parts colleges never teach.",
    listPrice: 8999,
    groupPrice: 7999,
    featured: true,
    footerNote: `300+ hours · ${REFUND_DAYS}-day refund`,
    features: [
      { id: "all", label: "Everything in the 3-month track" },
      { id: "jobs", label: "Job queues, indexes, Redis where it earns its keep" },
      { id: "rt", label: "WebSockets and reconnection, not a toy chat" },
      { id: "rag", label: "RAG with pgvector, citations, and a 30-question eval set" },
      { id: "sec", label: "OWASP fixes on your own app" },
      { id: "panel", label: "Five mocks, soft-skills floor, placement support" },
    ],
  },
];

export const GROUP_MIN_SIZE = 3;

export const formatInr = (amount: number): string =>
  `₹${amount.toLocaleString("en-IN")}`;

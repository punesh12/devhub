"use client";

import { motion } from "framer-motion";
import {
  Bot,
  CheckCircle2,
  GitPullRequestArrow,
  ListChecks,
  MessageSquare,
  MonitorPlay,
} from "lucide-react";

import { fadeMotion } from "@/animations/fade";
import { staggerContainer, staggerItem } from "@/animations/stagger";
import { Card } from "@/components/card";
import { Container } from "@/components/container";

import type { LucideIcon } from "lucide-react";

interface GroomingStep {
  id: string;
  phase: string;
  title: string;
  copy: string;
  interviewLine: string;
  icon: LucideIcon;
  iconClassName: string;
}

const FEATURED = {
  id: "demo",
  phase: "01 // Proof pack",
  title: "Leave with evidence, not notes",
  copy: "Walk out with artifacts a hiring manager can open, not a folder of lecture PDFs.",
  interviewLine: "Open my repo. The graph is not one commit on 1 May.",
  icon: MonitorPlay,
  iconClassName: "bg-amber/10 text-amber",
  items: [
    "GitHub with real PRs",
    "A production URL",
    "A one-page design doc",
    "An ATS resume",
    "A defense a recruiter can watch",
  ],
} as const;

const GRID_STEPS: GroomingStep[] = [
  {
    id: "ship",
    phase: "02 // Production work",
    title: "Own a module, not a group PPT",
    copy: "Tickets, branches, and pull requests on a live SaaS. You cannot say “we all did everything.” Your seat is on the board.",
    interviewLine: "I owned auth. Here is the PR the reviewer blocked, and how I fixed it.",
    icon: GitPullRequestArrow,
    iconClassName: "bg-primary/10 text-primary",
  },
  {
    id: "ai",
    phase: "03 // AI on the job",
    title: "Use AI the way companies do",
    copy: "Cursor is allowed from week 1. Unread generated code fails review. You specify, draft, and catch hallucinations.",
    interviewLine: "I prompted a first draft, then rejected the insecure query and wrote the test.",
    icon: Bot,
    iconClassName: "bg-tertiary/10 text-tertiary",
  },
  {
    id: "story",
    phase: "04 // Interview loops",
    title: "Practice the round you will actually get",
    copy: "Project discussion, DSA-lite, and HR. Six-month fellows add system design and a recorded full loop.",
    interviewLine: "This is my live URL. This was my part. This is what broke in staging.",
    icon: MessageSquare,
    iconClassName: "bg-secondary/10 text-secondary",
  },
  {
    id: "cadence",
    phase: "05 // Floor cadence",
    title: "Standups before you unmute",
    copy: "Yesterday, today, blocker. In writing, every weekday. Huddles are 20 minutes. Discord is the office. WhatsApp is not a helpdesk.",
    interviewLine: "Yesterday I merged tenant switch. Today I’m on the failing auth test. Blocker is review.",
    icon: ListChecks,
    iconClassName: "bg-primary/10 text-primary",
  },
];

const FeaturedStepCard = () => {
  return (
    <Card className="flex h-full flex-col p-8">
      <div className="space-y-3">
        <div className="flex items-center gap-3">
          <div
            className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-xl ${FEATURED.iconClassName}`}
          >
            <FEATURED.icon size={24} strokeWidth={2} />
          </div>
          <p className="font-mono text-xs font-semibold uppercase text-on-surface-muted">
            {FEATURED.phase}
          </p>
        </div>
        <h3 className="font-sans text-2xl font-bold md:text-3xl">{FEATURED.title}</h3>
        <p className="text-base leading-relaxed text-on-surface-muted">{FEATURED.copy}</p>
      </div>
      <ul className="flex flex-1 flex-col justify-evenly py-6">
        {FEATURED.items.map((item) => (
          <li key={item} className="flex items-center gap-3 text-sm text-on-surface">
            <CheckCircle2 size={18} strokeWidth={2} className="shrink-0 text-amber" />
            {item}
          </li>
        ))}
      </ul>
      <p className="border-t border-outline-subtle pt-3 font-mono text-[11px] leading-relaxed text-on-surface">
        “{FEATURED.interviewLine}”
      </p>
    </Card>
  );
};

const StepCard = ({ step }: { step: GroomingStep }) => {
  return (
    <Card className="flex h-full flex-col justify-between space-y-4 p-6">
      <div className="space-y-3">
        <div className="flex items-center gap-3">
          <div
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${step.iconClassName}`}
          >
            <step.icon size={20} strokeWidth={2} />
          </div>
          <p className="font-mono text-xs font-semibold uppercase text-on-surface-muted">
            {step.phase}
          </p>
        </div>
        <h3 className="font-sans text-lg font-bold">{step.title}</h3>
        <p className="text-sm leading-relaxed text-on-surface-muted">{step.copy}</p>
      </div>
      <p className="border-t border-outline-subtle pt-3 font-mono text-[11px] leading-relaxed text-on-surface">
        “{step.interviewLine}”
      </p>
    </Card>
  );
};

export const JobReadySection = () => {
  return (
    <section id="job-ready" className="border-y border-outline-subtle bg-surface-dim py-24">
      <Container className="space-y-12">
        <header className="mx-auto max-w-3xl space-y-3 text-center">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-tertiary">
            Groomed for hiring
          </p>
          <h2 className="font-sans text-2xl font-extrabold tracking-tight text-on-surface md:text-4xl">
            Trained for week one at a company, not for a viva
          </h2>
          <p className="text-sm text-on-surface-muted md:text-base">
            College teaches syntax. We rehearse the job: reading messy code, surviving review, explaining a bug, and using AI without looking like you pasted the assignment.
          </p>
        </header>
        <motion.div
          {...fadeMotion}
          variants={staggerContainer}
          className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_2fr]"
        >
          <motion.div variants={staggerItem} className="h-full">
            <FeaturedStepCard />
          </motion.div>
          <motion.ol
            variants={staggerContainer}
            className="grid grid-cols-1 gap-4 sm:grid-cols-2"
          >
            {GRID_STEPS.map((step) => (
              <motion.li key={step.id} variants={staggerItem} className="h-full">
                <StepCard step={step} />
              </motion.li>
            ))}
          </motion.ol>
        </motion.div>
      </Container>
    </section>
  );
};

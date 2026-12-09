"use client";

import { motion } from "framer-motion";
import { Briefcase, Code2, GraduationCap, Speech } from "lucide-react";

import { fadeMotion } from "@/animations/fade";
import { staggerContainer, staggerItem } from "@/animations/stagger";
import { Card } from "@/components/card";
import { Container } from "@/components/container";
import { StatusBadge } from "@/components/status-badge";

import type { LucideIcon } from "lucide-react";

interface JourneyStep {
  id: string;
  step: string;
  title: string;
  copy: string;
  icon: LucideIcon;
  iconClassName: string;
}

const STEPS: JourneyStep[] = [
  {
    id: "basics",
    step: "01",
    title: "Campus basics",
    copy: "You arrive with college syntax. We do not re-teach a viva. The floor starts where campus stops.",
    icon: GraduationCap,
    iconClassName: "bg-primary/10 text-primary",
  },
  {
    id: "depth",
    step: "02",
    title: "Technical depth",
    copy: "Tickets, pull requests, and a live SaaS. You read messy code, survive review, and own a module end to end.",
    icon: Code2,
    iconClassName: "bg-tertiary/10 text-tertiary",
  },
  {
    id: "ready",
    step: "03",
    title: "Company-ready",
    copy: "You work like a junior on a team: backlog, AI you supervise, and merges that have to stand in production.",
    icon: Briefcase,
    iconClassName: "bg-secondary/10 text-secondary",
  },
  {
    id: "confidence",
    step: "04",
    title: "Hiring confidence",
    copy: "You walk into the loop with a Git history, a live URL, and a story you can defend, not a certificate.",
    icon: Speech,
    iconClassName: "bg-amber/10 text-amber",
  },
];

export const HeroBento = () => {
  return (
    <section id="floor">
      <Container className="pb-16 pt-16">
        <motion.div
          {...fadeMotion}
          variants={staggerContainer}
          className="space-y-8"
        >
          <motion.div
            variants={staggerItem}
            className="mx-auto max-w-3xl space-y-4 text-center"
          >
            <StatusBadge tone="success" label="Fully online · No office" />
            <h2 className="font-sans text-2xl font-extrabold tracking-tight md:text-3xl">
              A simulated software company
            </h2>
            <p className="mx-auto max-w-2xl text-sm leading-relaxed text-on-surface-muted md:text-base">
              You start with campus basics. You build real technical depth on the floor. You leave a company-ready engineer, confident enough to ship, take review, and walk into hiring.
            </p>
          </motion.div>
          <motion.ol
            variants={staggerContainer}
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            {STEPS.map((step) => (
              <motion.li key={step.id} variants={staggerItem}>
                <Card className="flex h-full flex-col space-y-3 p-6">
                  <div className="flex items-center justify-between">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-xl ${step.iconClassName}`}
                    >
                      <step.icon size={20} strokeWidth={2} />
                    </div>
                    <span className="font-mono text-[11px] font-semibold text-on-surface-muted">
                      {step.step}
                    </span>
                  </div>
                  <h3 className="font-sans text-lg font-bold">{step.title}</h3>
                  <p className="text-sm leading-relaxed text-on-surface-muted">{step.copy}</p>
                </Card>
              </motion.li>
            ))}
          </motion.ol>
        </motion.div>
      </Container>
    </section>
  );
};

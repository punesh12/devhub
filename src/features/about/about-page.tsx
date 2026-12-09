"use client";

import { motion } from "framer-motion";
import { GitPullRequest, Globe, Laptop, Users } from "lucide-react";

import { fadeMotion, fadeUp } from "@/animations/fade";
import { staggerContainer, staggerItem } from "@/animations/stagger";
import { ADMISSIONS_EMAIL, BLOG_PATH } from "@/constants/site";
import { Button } from "@/components/button";
import { ButtonLink } from "@/components/button-link";
import { Card } from "@/components/card";
import { Container } from "@/components/container";
import { PageHero } from "@/components/page-hero";
import { useEnroll } from "@/providers/enroll-context";

import type { LucideIcon } from "lucide-react";

interface AboutFact {
  id: string;
  title: string;
  copy: string;
  icon: LucideIcon;
  iconClassName: string;
}

const FACTS: AboutFact[] = [
  {
    id: "online",
    title: "Fully online",
    copy: "Discord + GitHub. Evenings 6:30–9:00 pm. No office, no college lab, no WhatsApp helpdesk.",
    icon: Globe,
    iconClassName: "bg-primary/10 text-primary",
  },
  {
    id: "seats",
    title: "16–20 seats",
    copy: "A solo operator can actually review that many PRs. Four squads. Hard max 24.",
    icon: Users,
    iconClassName: "bg-tertiary/10 text-tertiary",
  },
  {
    id: "prs",
    title: "Merged work, not a PDF",
    copy: "You leave with a Git history, a live URL, and a story you can defend in a hiring loop.",
    icon: GitPullRequest,
    iconClassName: "bg-secondary/10 text-secondary",
  },
  {
    id: "gate",
    title: "Laptop gate",
    copy: "A 15-minute screen-share before the seat is yours. Phone-only is not this program.",
    icon: Laptop,
    iconClassName: "bg-amber/10 text-amber",
  },
];

export const AboutPage = () => {
  const { openEnroll } = useEnroll();

  return (
    <Container className="space-y-20 py-28">
      <PageHero
        eyebrow="About"
        title="A simulated software company for students who are done with group PPTs"
        description="DevHub Academy is a Vidarbha-first, remote engineering floor. You join a production team, not a certificate mill."
      />
      <motion.div
        {...fadeMotion}
        variants={fadeUp}
        className="mx-auto max-w-3xl space-y-5 text-base leading-relaxed text-on-surface-muted"
      >
        <p>
          Colleges in Chandrapur, Nagpur, and the rest of Vidarbha already teach syntax. They rarely
          teach the job: a backlog, a reviewer who will block you, a live URL a recruiter can click,
          and AI used the way a company allows it: supervised, not pasted.
        </p>
        <p>
          DevHub runs that missing semester as a small remote company. CampusOps is the product.
          Tickets are the work. Pull requests are how work lands. Cursor is a junior teammate you
          own. Blind copy-paste fails review.
        </p>
        <p>
          We are honest about scale. One operator. One cohort at a time. Placement support, mocks,
          and soft skills are part of the deal. A guaranteed offer is not.
        </p>
      </motion.div>
      <motion.ul
        {...fadeMotion}
        variants={staggerContainer}
        className="grid grid-cols-1 gap-4 sm:grid-cols-2"
      >
        {FACTS.map((fact) => (
          <motion.li key={fact.id} variants={staggerItem}>
            <Card className="flex h-full flex-col gap-3 p-6">
              <div
                className={`flex h-11 w-11 items-center justify-center rounded-xl ${fact.iconClassName}`}
              >
                <fact.icon size={20} strokeWidth={2} />
              </div>
              <h2 className="font-sans text-lg font-bold">{fact.title}</h2>
              <p className="text-sm leading-relaxed text-on-surface-muted">{fact.copy}</p>
            </Card>
          </motion.li>
        ))}
      </motion.ul>
      <motion.div
        {...fadeMotion}
        variants={fadeUp}
        className="mx-auto max-w-3xl space-y-4 rounded-2xl border border-outline-subtle bg-surface-low p-8"
      >
        <h2 className="font-sans text-2xl font-bold">What we will not claim</h2>
        <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-on-surface-muted">
          <li>100% placement, or a job at a company we named in a brochure.</li>
          <li>AICTE, MSBTE, or university credit unless your TPO independently accepts the hours.</li>
          <li>That CampusOps users are a paying enterprise client. It is a live teaching product.</li>
          <li>That you can finish this on a phone between lectures.</li>
        </ul>
      </motion.div>
      <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
        <Button size="lg" onClick={() => openEnroll("3m")}>
          Apply for a seat
        </Button>
        <ButtonLink href={BLOG_PATH} size="lg">
          Read the floor notes
        </ButtonLink>
      </div>
      <p className="text-center font-mono text-xs text-on-surface-muted">
        {ADMISSIONS_EMAIL}
      </p>
    </Container>
  );
};

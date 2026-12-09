"use client";

import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";

import { fadeMotion, fadeUp } from "@/animations/fade";
import { TRACKS } from "@/constants/tracks";
import { Button } from "@/components/button";
import { ButtonLink } from "@/components/button-link";
import { Card } from "@/components/card";
import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import { SYLLABUS_PATH } from "@/constants/site";
import { useEnroll } from "@/providers/enroll-context";

import type { ProgramTrack } from "@/constants/tracks";

export const TracksSection = () => {
  return (
    <section id="tracks" className="py-24">
      <Container className="space-y-12">
        <SectionHeading
          align="center"
          eyebrow="Choose your acceleration"
          eyebrowClassName="text-secondary"
          title="Tracks that match real hiring, not syllabus tourism"
          description="Same floor, same PR rules. 3 months ships a SaaS. 6 months adds systems and an AI feature with evals."
        />
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-2">
          {TRACKS.map((track) => (
            <TrackCard key={track.id} track={track} />
          ))}
        </div>
      </Container>
    </section>
  );
};

interface TrackCardProps {
  track: ProgramTrack;
}

const TrackCard = ({ track }: TrackCardProps) => {
  const { openEnroll } = useEnroll();
  const featuredClass = track.featured
    ? "border-2 border-primary/40 shadow-[var(--shadow-cta)]"
    : "";

  return (
    <motion.div {...fadeMotion} variants={fadeUp} className="h-full">
      <Card className={`relative flex h-full flex-col justify-between space-y-8 p-8 ${featuredClass}`}>
        {track.featured ? (
          <span className="absolute -top-3.5 right-8 rounded-full bg-gradient-to-r from-primary-strong to-secondary px-3 py-1 font-mono text-[11px] font-bold uppercase text-on-primary">
            Most recommended
          </span>
        ) : null}
        <div className="space-y-6">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
              {track.eyebrow}
            </p>
            <h3 className="mt-1 font-sans text-2xl font-bold">{track.title}</h3>
            <p className="mt-2 text-sm text-on-surface-muted">{track.blurb}</p>
          </div>
          <ul className="space-y-3">
            {track.features.map((feature) => (
              <li key={feature.id} className="flex items-center gap-3 text-sm">
                <CheckCircle2 size={18} strokeWidth={2} className="shrink-0 text-secondary" />
                {feature.label}
              </li>
            ))}
          </ul>
        </div>
        <div className="space-y-4 border-t border-outline-subtle pt-6">
          <div className="flex items-center justify-between font-mono text-xs text-on-surface-muted">
            <span>{track.footerNote}</span>
            <ButtonLink href={SYLLABUS_PATH} variant="ghost" size="sm">
              PDF
            </ButtonLink>
          </div>
          <Button
            variant={track.featured ? "primary" : "secondary"}
            className="w-full"
            onClick={() => openEnroll(track.id)}
          >
            Enroll in {track.id === "3m" ? "3-month" : "6-month"}
            <ArrowRight size={16} strokeWidth={2} />
          </Button>
        </div>
      </Card>
    </motion.div>
  );
};

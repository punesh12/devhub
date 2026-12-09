"use client";

import { motion } from "framer-motion";
import { Briefcase, MessagesSquare, Speech } from "lucide-react";

import { fadeMotion } from "@/animations/fade";
import { staggerContainer, staggerItem } from "@/animations/stagger";
import { PLACEMENT_PILLARS } from "@/constants/placement";
import { Card } from "@/components/card";
import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";

import type { LucideIcon } from "lucide-react";
import type { PlacementPillar } from "@/constants/placement";

const PILLAR_ICONS: Record<PlacementPillar["id"], LucideIcon> = {
  support: Briefcase,
  mocks: MessagesSquare,
  soft: Speech,
};

export const PlacementSection = () => {
  return (
    <section id="placement" className="py-24">
      <Container className="space-y-12">
        <SectionHeading
          align="center"
          eyebrow="Land the company you want"
          eyebrowClassName="text-secondary"
          title="Placement support, mocks, and soft skills on top of the code"
          description="We help you walk into Infosys, a GCC, or a product team with a story they can hire. We do not guarantee an offer. We do train the rounds that decide it."
        />
        <motion.ul
          {...fadeMotion}
          variants={staggerContainer}
          className="grid grid-cols-1 gap-6 lg:grid-cols-3"
        >
          {PLACEMENT_PILLARS.map((pillar) => {
            const Icon = PILLAR_ICONS[pillar.id];
            return (
              <motion.li key={pillar.id} variants={staggerItem}>
                <Card className="flex h-full flex-col space-y-4 p-8">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-secondary/20 bg-secondary/10 text-secondary">
                    <Icon size={22} strokeWidth={2} />
                  </div>
                  <p className="font-mono text-xs font-semibold uppercase tracking-wider text-secondary">
                    {pillar.eyebrow}
                  </p>
                  <h3 className="font-sans text-xl font-bold">{pillar.title}</h3>
                  <p className="text-sm leading-relaxed text-on-surface-muted">{pillar.copy}</p>
                  <ul className="space-y-2 border-t border-outline-subtle pt-4">
                    {pillar.points.map((point) => (
                      <li key={point.id} className="text-sm leading-relaxed text-on-surface">
                        {point.label}
                      </li>
                    ))}
                  </ul>
                </Card>
              </motion.li>
            );
          })}
        </motion.ul>
      </Container>
    </section>
  );
};

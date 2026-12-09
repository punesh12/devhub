"use client";

import { motion } from "framer-motion";
import { ArrowRight, SlidersHorizontal } from "lucide-react";

import { heroContainer, heroItem } from "@/animations/hero";
import { Button } from "@/components/button";
import { ButtonLink } from "@/components/button-link";
import { Container } from "@/components/container";
import { HeroGridDrift } from "@/components/hero-grid-drift";
import { ScrollIndicator } from "@/components/scroll-indicator";
import { StatusBadge } from "@/components/status-badge";
import { useEnroll } from "@/providers/enroll-context";
import { useParallax } from "@/hooks/use-parallax";

export const HeroSection = () => {
  const { openEnroll } = useEnroll();
  const shift = useParallax({ speed: 0.08 });

  return (
    <section
      id="top"
      className="relative flex min-h-svh flex-col overflow-hidden pt-28 mesh-glow"
    >
      <HeroGridDrift />
      <div
        className="pointer-events-none absolute left-1/2 top-10 h-[550px] w-[min(900px,100%)] -translate-x-1/2 rounded-full bg-primary-strong/15 blur-[160px]"
        style={{ transform: `translate(-50%, ${shift * 0.15}px)` }}
        aria-hidden="true"
      />
      <motion.div
        variants={heroContainer}
        initial="hidden"
        animate="visible"
        className="relative flex flex-1 flex-col"
      >
        <Container className="flex flex-1 flex-col items-center justify-center text-center">
          <div className="flex flex-col items-center">
            <motion.div variants={heroItem}>
              <StatusBadge
                tone="success"
                label="Batch 01 enrollment • 16–20 seats • laptop required"
              />
            </motion.div>
            <motion.h1
              variants={heroItem}
              className="mt-6 max-w-5xl font-sans text-[2rem] font-extrabold leading-[1.15] tracking-tight sm:text-4xl md:text-5xl lg:text-6xl"
            >
              <span className="block md:whitespace-nowrap">
                Graduate as a working engineer.
              </span>
              <span className="mt-2 block bg-gradient-to-r from-primary via-primary-strong to-secondary bg-clip-text text-transparent md:whitespace-nowrap">
                Walk into hiring with proof.
              </span>
            </motion.h1>
            <motion.p
              variants={heroItem}
              className="mt-6 max-w-2xl text-base leading-relaxed text-on-surface-muted md:text-lg"
            >
              A simulated production team where you ship enterprise software to real users. Use AI to build faster, but own every line you write. Blind copy-pasting gets rejected. Zero fluff. Job-ready execution.
            </motion.p>
            <motion.div
              variants={heroItem}
              className="mt-10 flex w-full flex-col items-center justify-center gap-4 sm:flex-row"
            >
              <Button size="lg" onClick={() => openEnroll("3m")} className="w-full sm:w-auto">
                Become industry ready
                <ArrowRight size={18} strokeWidth={2} />
              </Button>
              <ButtonLink href="#tracks" size="lg" className="w-full sm:w-auto">
                <SlidersHorizontal size={18} strokeWidth={2} />
                Explore 3 & 6 month programs
              </ButtonLink>
            </motion.div>
          </div>
        </Container>
        <motion.div variants={heroItem} className="pb-6">
          <ScrollIndicator />
        </motion.div>
      </motion.div>
    </section>
  );
};

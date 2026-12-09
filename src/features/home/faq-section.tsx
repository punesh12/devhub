"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

import { fadeMotion, fadeUp } from "@/animations/fade";
import { FAQ_ITEMS } from "@/constants/faq";
import { Container } from "@/components/container";

interface AccordionItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}

const AccordionItem = ({
  question,
  answer,
  isOpen,
  onToggle,
}: AccordionItemProps) => {
  return (
    <li className="rounded-2xl border border-outline-subtle bg-surface-low">
      <button
        type="button"
        className="flex min-h-16 w-full items-center justify-between gap-6 px-6 py-4 text-left"
        aria-expanded={isOpen}
        onClick={onToggle}
      >
        <span className="font-sans text-sm font-semibold text-on-surface sm:text-base">
          {question}
        </span>
        <ChevronDown
          size={20}
          strokeWidth={2}
          className={`shrink-0 text-on-surface-muted transition-transform duration-200 ease-out ${isOpen ? "rotate-180" : ""
            }`}
        />
      </button>
      <div
        className={`grid transition-[grid-template-rows] duration-200 ease-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
          }`}
      >
        <div className="overflow-hidden">
          <p className="px-6 pb-5 text-sm leading-relaxed text-on-surface-muted">
            {answer}
          </p>
        </div>
      </div>
    </li>
  );
};

export const FaqSection = () => {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section id="faq" className="py-24">
      <Container className="flex flex-col items-center gap-12">
        <motion.div
          {...fadeMotion}
          variants={fadeUp}
          className="space-y-3 text-center"
        >
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-primary">
            FREQUENTLY ASKED QUESTIONS
          </p>
          <h2 className="font-sans text-2xl font-extrabold tracking-tight md:text-4xl">
            Everything you need to know
          </h2>
        </motion.div>
        <motion.ul
          {...fadeMotion}
          variants={fadeUp}
          className="w-full space-y-3 lg:w-1/2"
        >
          {FAQ_ITEMS.map((item) => (
            <AccordionItem
              key={item.id}
              question={item.question}
              answer={item.answer}
              isOpen={openId === item.id}
              onToggle={() => setOpenId(openId === item.id ? null : item.id)}
            />
          ))}
        </motion.ul>
      </Container>
    </section>
  );
};

"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";

import { TRACKS, formatInr } from "@/constants/tracks";
import { Button } from "@/components/button";
import { Card } from "@/components/card";
import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import { useEnroll } from "@/providers/enroll-context";

import type { TrackId } from "@/types/site";
import type { ReactNode } from "react";

export const PricingSection = () => {
  const { openEnroll } = useEnroll();
  const [trackId, setTrackId] = useState<TrackId>("3m");
  const [isGroup, setIsGroup] = useState(false);
  const track = TRACKS.find((item) => item.id === trackId) ?? TRACKS[0];
  const total = isGroup ? track.groupPrice : track.listPrice;
  const save = track.listPrice - track.groupPrice;

  return (
    <section id="pricing" className="py-24">
      <Container className="space-y-12">
        <SectionHeading
          align="center"
          title="Invest once. Ship for the semester."
          eyebrow="Transparent tuition"
          description="GST-inclusive list prices. Group of 3+ gets the group rate. No placement guarantee. Full refund within 7 days of payment if you email us."
        />
        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
          <ToggleGroup
            options={TRACKS.map((item) => ({
              id: item.id,
              label: `${item.id === "3m" ? "3-month" : "6-month"} (${formatInr(item.listPrice)})`,
            }))}
            value={trackId}
            onChange={setTrackId}
          />
          <div className="flex items-center gap-1 rounded-xl border border-outline-subtle bg-surface-low p-1.5">
            <Chip active={!isGroup} onClick={() => setIsGroup(false)}>
              Individual
            </Chip>
            <Chip active={isGroup} onClick={() => setIsGroup(true)}>
              Group of 3+ · save {formatInr(save)}
            </Chip>
          </div>
        </div>
        <Card className="mx-auto max-w-2xl space-y-6 p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-mono text-xs font-semibold uppercase text-secondary">
                Final estimate
              </p>
              <h3 className="mt-1 font-sans text-2xl font-bold">{track.title}</h3>
              <p className="font-mono text-xs text-on-surface-muted">
                {isGroup ? "Group of 3+ rate" : "Individual admission"}
              </p>
            </div>
            <p className="font-sans text-4xl font-extrabold text-secondary">{formatInr(total)}</p>
          </div>
          <ul className="space-y-3 border-t border-outline-subtle pt-6 font-mono text-sm text-on-surface-muted">
            <li className="flex justify-between">
              <span>Base tuition</span>
              <span className="text-on-surface">{formatInr(track.listPrice)}</span>
            </li>
            {isGroup ? (
              <li className="flex justify-between text-secondary">
                <span>Group scholarship</span>
                <span>-{formatInr(save)}</span>
              </li>
            ) : null}
            <li className="flex justify-between">
              <span>Certificate + GitHub org + Discord floor</span>
              <span className="text-secondary">Included</span>
            </li>
            <li className="flex justify-between">
              <span>7-day refund (email us)</span>
              <span className="text-secondary">Included</span>
            </li>
          </ul>
          <Button className="w-full" onClick={() => openEnroll(trackId)}>
            Proceed with enrollment
            <ArrowRight size={16} strokeWidth={2} />
          </Button>
        </Card>
      </Container>
    </section>
  );
};

interface ChipProps {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
}

const Chip = ({ active, onClick, children }: ChipProps) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`min-h-11 rounded-lg px-4 py-1.5 text-xs font-semibold transition-colors duration-200 ${
        active
          ? "bg-surface-container text-on-surface"
          : "text-on-surface-muted hover:text-on-surface"
      }`}
    >
      {children}
    </button>
  );
};

interface ToggleGroupProps {
  options: { id: TrackId; label: string }[];
  value: TrackId;
  onChange: (id: TrackId) => void;
}

const ToggleGroup = ({ options, value, onChange }: ToggleGroupProps) => {
  return (
    <div className="flex items-center gap-1 rounded-xl border border-outline-subtle bg-surface-low p-1.5">
      {options.map((option) => (
        <Chip
          key={option.id}
          active={value === option.id}
          onClick={() => onChange(option.id)}
        >
          {option.label}
        </Chip>
      ))}
    </div>
  );
};

"use client";

import { METRICS } from "@/constants/metrics";
import { Card } from "@/components/card";
import { Container } from "@/components/container";
import { CountUp } from "@/components/count-up";
import { SectionHeading } from "@/components/section-heading";

export const InstitutionsSection = () => {
  return (
    <section id="metrics" className="border-y border-outline-subtle bg-surface-dim py-14">
      <Container className="space-y-10">
        <SectionHeading
          align="center"
          eyebrow="The floor in numbers"
          title="Small cohorts. Named work. Real hours."
          description="Pilot size on purpose. Review quality dies if we pack 60 people on one call."
        />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {METRICS.map((metric) => (
            <Card key={metric.id} className="flex min-h-32 flex-col justify-center p-6 text-center">
              <CountUp
                value={metric.value}
                suffix={metric.suffix}
                decimals={metric.decimals}
              />
              <p className="mt-2 text-xs text-on-surface-muted">{metric.label}</p>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
};

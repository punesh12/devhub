import { CheckCircle2 } from "lucide-react";

import { SYLLABUS_SEO } from "@/constants/seo";
import { TRACKS, formatInr } from "@/constants/tracks";
import { Container } from "@/components/container";
import { JsonLd } from "@/components/json-ld";
import { SectionHeading } from "@/components/section-heading";
import { breadcrumbJsonLd } from "@/lib/json-ld";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata(SYLLABUS_SEO);

export default function SyllabusPage() {
  return (
    <Container className="space-y-12 py-28">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Syllabus", path: SYLLABUS_SEO.path },
        ])}
      />
      <SectionHeading
        eyebrow="Curriculum"
        title="What 12 and 24 weeks actually contain"
        description="Full week-by-week detail lives in the program documents. This page is the public summary you can send a TPO."
      />
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {TRACKS.map((track) => (
          <article
            key={track.id}
            className="space-y-4 rounded-2xl border border-outline-subtle bg-surface-low p-8"
          >
            <p className="font-mono text-xs uppercase text-primary">{track.eyebrow}</p>
            <h2 className="font-sans text-2xl font-bold">{track.title}</h2>
            <p className="text-sm text-on-surface-muted">{track.blurb}</p>
            <p className="font-mono text-sm">
              {formatInr(track.listPrice)} · group {formatInr(track.groupPrice)}
            </p>
            <ul className="space-y-2">
              {track.features.map((feature) => (
                <li key={feature.id} className="flex items-center gap-2 text-sm">
                  <CheckCircle2 size={16} strokeWidth={2} className="text-secondary" />
                  {feature.label}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Container>
  );
}

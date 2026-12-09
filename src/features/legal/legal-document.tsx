import { ContentSections } from "@/components/content-sections";
import { Container } from "@/components/container";
import { PageHero } from "@/components/page-hero";
import { LEGAL_CONTACT, LEGAL_EFFECTIVE_DATE, LEGAL_VERSION } from "@/constants/legal";

import type { ContentSection } from "@/components/content-sections";

interface LegalDocumentProps {
  eyebrow: string;
  title: string;
  description: string;
  sections: ContentSection[];
}

export const LegalDocument = ({
  eyebrow,
  title,
  description,
  sections,
}: LegalDocumentProps) => {
  return (
    <Container className="space-y-12 py-28">
      <PageHero eyebrow={eyebrow} title={title} description={description} />
      <p className="mx-auto max-w-3xl text-center font-mono text-xs text-on-surface-muted">
        Version {LEGAL_VERSION} · Effective {LEGAL_EFFECTIVE_DATE} · Controlling language: English ·{" "}
        {LEGAL_CONTACT}
      </p>
      <div className="mx-auto grid max-w-5xl grid-cols-1 gap-12 lg:grid-cols-[minmax(0,14rem)_1fr]">
        <nav aria-label="Contents" className="lg:sticky lg:top-24 lg:self-start">
          <p className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-on-surface-muted">
            Contents
          </p>
          <ol className="space-y-2 text-sm text-on-surface-muted">
            {sections.map((section, index) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="transition-colors duration-200 hover:text-on-surface"
                >
                  {index + 1}. {section.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <article>
          <ContentSections sections={sections} />
        </article>
      </div>
    </Container>
  );
};

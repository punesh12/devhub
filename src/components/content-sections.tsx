export interface ContentSection {
  id: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
}

interface ContentSectionsProps {
  sections: ContentSection[];
}

export const ContentSections = ({ sections }: ContentSectionsProps) => {
  return (
    <div className="space-y-10">
      {sections.map((section, index) => (
        <section key={section.id} id={section.id} className="space-y-4 scroll-mt-24">
          <h2 className="font-sans text-xl font-bold tracking-tight">
            {index + 1}. {section.title}
          </h2>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph} className="text-sm leading-relaxed text-on-surface-muted md:text-base">
              {paragraph}
            </p>
          ))}
          {section.bullets ? (
            <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-on-surface-muted md:text-base">
              {section.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          ) : null}
        </section>
      ))}
    </div>
  );
};

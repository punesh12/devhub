interface PageHeroProps {
  eyebrow: string;
  title: string;
  description?: string;
}

export const PageHero = ({ eyebrow, title, description }: PageHeroProps) => {
  return (
    <header className="mx-auto max-w-3xl space-y-4 text-center">
      <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-primary">
        {eyebrow}
      </p>
      <h1 className="font-sans text-3xl font-extrabold tracking-tight md:text-5xl">{title}</h1>
      {description ? (
        <p className="text-base leading-relaxed text-on-surface-muted md:text-lg">{description}</p>
      ) : null}
    </header>
  );
};

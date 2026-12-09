interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  eyebrowClassName?: string;
}

export const SectionHeading = ({
  eyebrow,
  title,
  description,
  align = "left",
  eyebrowClassName = "text-primary",
}: SectionHeadingProps) => {
  const alignment = align === "center" ? "text-center mx-auto" : "";

  return (
    <div className={`max-w-3xl space-y-3 ${alignment}`}>
      <p
        className={`font-mono text-[11px] font-semibold uppercase tracking-[0.06em] ${eyebrowClassName}`}
      >
        {eyebrow}
      </p>
      <h2 className="font-sans text-xl font-extrabold tracking-tight text-on-surface md:text-3xl">
        {title}
      </h2>
      {description ? (
        <p className="text-sm text-on-surface-muted md:text-base">{description}</p>
      ) : null}
    </div>
  );
};

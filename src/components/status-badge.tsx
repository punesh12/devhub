interface StatusBadgeProps {
  label: string;
  tone?: "success" | "info" | "neutral";
}

const TONE_CLASS = {
  success: "border-secondary/25 bg-secondary/10 text-secondary",
  info: "border-primary/25 bg-primary/10 text-primary",
  neutral: "border-outline-subtle bg-surface-container text-on-surface-muted",
} as const;

export const StatusBadge = ({ label, tone = "neutral" }: StatusBadgeProps) => {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-2.5 py-1 font-mono text-[11px] font-medium ${TONE_CLASS[tone]}`}
    >
      {tone === "success" ? (
        <span className="h-1.5 w-1.5 rounded-full bg-secondary" />
      ) : null}
      {label}
    </span>
  );
};

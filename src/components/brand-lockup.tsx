import { SITE_NAME } from "@/constants/site";
import { BrandMark } from "@/components/brand-mark";

interface BrandLockupProps {
  compact?: boolean;
  wordmarkClassName?: string;
}

export const BrandLockup = ({
  compact = false,
  wordmarkClassName = "",
}: BrandLockupProps) => {
  const size = compact ? "h-8 w-8" : "h-10 w-10";

  return (
    <span className="flex items-center gap-3">
      <span className={`${size} shrink-0 rounded-xl`}>
        <BrandMark className="h-full w-full" uid={compact ? "lockup-sm" : "lockup"} />
      </span>
      <span
        className={`font-sans text-base font-semibold tracking-tight text-on-surface ${wordmarkClassName}`}
      >
        DevHub <span className="font-normal text-primary">Academy</span>
      </span>
      <span className="sr-only">{SITE_NAME}</span>
    </span>
  );
};

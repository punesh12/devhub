"use client";

import { Button } from "@/components/button";

interface ErrorFallbackProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export const ErrorFallback = ({ error, reset }: ErrorFallbackProps) => {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4 px-4 text-center">
      <p className="font-mono text-xs uppercase tracking-wider text-error">
        Something broke
      </p>
      <p className="max-w-md text-sm text-on-surface-muted">{error.message}</p>
      <Button onClick={reset}>Try again</Button>
    </div>
  );
};

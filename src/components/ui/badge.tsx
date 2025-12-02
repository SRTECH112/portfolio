import * as React from "react";

import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: "subtle" | "accent";
}

export function Badge({ className, tone = "subtle", ...props }: BadgeProps) {
  const base =
    "inline-flex items-center justify-center rounded-full border px-3 py-1 text-xs font-medium tracking-tight transition-all duration-300";
  const palette =
    tone === "accent"
      ? "border-primary/40 bg-primary/15 text-primary/95 shadow-[0_0_40px_rgba(168,85,247,0.55)]"
      : "border-white/12 bg-white/4 text-white/80 hover:border-white/35";

  return <span className={cn(base, palette, className)} {...props} />;
}

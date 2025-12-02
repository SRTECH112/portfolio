import * as React from "react";

import { cn } from "@/lib/utils";

export interface CardProps
  extends React.HTMLAttributes<HTMLDivElement> {}

export function Card({ className, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 bg-gradient-to-b from-white/4 via-white/3 to-white/1 backdrop-blur-2xl shadow-[0_18px_60px_rgba(0,0,0,0.65)]",
        "before:pointer-events-none before:absolute before:-inset-[1px] before:rounded-[inherit] before:border before:border-white/8 before:bg-gradient-to-b before:from-white/15 before:via-white/3 before:to-transparent before:opacity-80 before:mix-blend-screen",
        className
      )}
      {...props}
    />
  );
}

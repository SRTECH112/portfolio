import * as React from "react";

import { cn } from "@/lib/utils";

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        className={cn(
          "flex min-h-[140px] w-full rounded-2xl border border-white/12 bg-white/3 px-3 py-2 text-sm text-white/90 shadow-[0_0_0_1px_rgba(255,255,255,0.02)]",
          "placeholder:text-white/40 outline-none transition-colors focus-visible:border-primary/70 focus-visible:bg-white/6 focus-visible:ring-0",
          className
        )}
        {...props}
      />
    );
  }
);

Textarea.displayName = "Textarea";

import * as React from "react";

import { cn } from "@/lib/utils";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        ref={ref}
        type={type}
        className={cn(
          "flex h-11 w-full rounded-2xl border border-white/12 bg-white/3 px-3 text-sm text-white/90 shadow-[0_0_0_1px_rgba(255,255,255,0.02)]",
          "placeholder:text-white/40 outline-none transition-colors focus-visible:border-primary/70 focus-visible:bg-white/6 focus-visible:ring-0",
          className
        )}
        {...props}
      />
    );
  }
);

Input.displayName = "Input";

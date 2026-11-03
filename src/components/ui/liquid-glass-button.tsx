"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface LiquidGlassButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean;
  size?: "sm" | "default" | "lg";
}

export const LiquidGlassButton = React.forwardRef<
  HTMLButtonElement,
  LiquidGlassButtonProps
>(({ className, active = false, size = "default", children, ...props }, ref) => {
  return (
    <button
      ref={ref}
      className={cn(
        "relative inline-flex items-center justify-center gap-2 rounded-full font-sans transition-all duration-200 select-none",
        size === "sm" && "h-8 px-3 text-xs",
        size === "default" && "h-9 px-3.5 text-xs font-medium",
        size === "lg" && "h-11 px-6 text-sm font-semibold",
        active
          ? "text-slate-900 font-semibold"
          : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/50",
        className
      )}
      {...props}
    >
      <span className="relative z-10 flex items-center gap-1.5">{children}</span>
    </button>
  );
});

LiquidGlassButton.displayName = "LiquidGlassButton";
export default LiquidGlassButton;


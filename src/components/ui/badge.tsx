import * as React from "react"
import { cn } from "@/lib/utils"

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "secondary" | "destructive" | "outline"
}

function Badge({ className, variant = "default", ...props }: BadgeProps) {
  const variantStyles = {
    default: "border-transparent bg-neutral-900 text-neutral-50 shadow hover:bg-neutral-900/80",
    secondary: "border-transparent bg-neutral-100 text-neutral-800 hover:bg-neutral-200/80",
    destructive: "border-transparent bg-red-500 text-neutral-50 shadow hover:bg-red-500/80",
    outline: "border-neutral-200 text-neutral-700 bg-neutral-50/80",
  }

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-neutral-950 focus:ring-offset-2",
        variantStyles[variant],
        className
      )}
      {...props}
    />
  )
}

export { Badge }


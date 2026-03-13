import * as React from "react"
import { cva } from "class-variance-authority"
import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium transition-all duration-300 cursor-default",
  {
    variants: {
      variant: {
        default:
          "border-indigo-500/20 bg-indigo-500/10 text-indigo-300 hover:bg-indigo-500/20 hover:scale-105",
        purple:
          "border-purple-500/20 bg-purple-500/10 text-purple-300 hover:bg-purple-500/20 hover:scale-105",
        pink:
          "border-pink-500/20 bg-pink-500/10 text-pink-300 hover:bg-pink-500/20 hover:scale-105",
        amber:
          "border-amber-500/20 bg-amber-500/10 text-amber-300 hover:bg-amber-500/20 hover:scale-105",
        teal:
          "border-teal-500/20 bg-teal-500/10 text-teal-300 hover:bg-teal-500/20 hover:scale-105",
        green:
          "border-emerald-500/20 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20 hover:scale-105",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Badge({ className, variant, ...props }) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}

export { Badge, badgeVariants }

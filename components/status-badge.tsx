import type React from "react"
import { cn } from "@/lib/utils"

interface StatusBadgeProps {
  status: "complete" | "processing" | "rejected" | "pending"
  children: React.ReactNode
}

export function StatusBadge({ status, children }: StatusBadgeProps) {
  return (
    <span
      className={cn("inline-flex items-center rounded-full px-3 py-1 text-xs font-medium", {
        "bg-emerald-500/10 text-emerald-400": status === "complete",
        "bg-purple-500/10 text-purple-400": status === "processing",
        "bg-red-500/10 text-red-400": status === "rejected",
        "bg-orange-500/10 text-orange-400": status === "pending",
      })}
    >
      {children}
    </span>
  )
}

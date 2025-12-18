"use client"

import type React from "react"
import { cn } from "@/lib/utils"

interface InteractiveHoverButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  text?: string
}

export function InteractiveHoverButton({ text = "Hover Me", className, ...props }: InteractiveHoverButtonProps) {
  return (
    <button
      className={cn(
        "group relative inline-flex items-center justify-center overflow-hidden rounded-md bg-neutral-950 px-6 py-3 font-medium text-neutral-50 transition-all duration-300 dark:bg-neutral-50 dark:text-neutral-950",
        className,
      )}
      {...props}
    >
      <span className="absolute inset-0 z-0 origin-top-left bg-neutral-900 transition-all duration-300 group-hover:scale-110 dark:bg-neutral-100"></span>
      <span className="relative z-10 flex items-center gap-2">{text}</span>
      <svg
        className="relative z-10 ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        viewBox="0 0 24 24"
      >
        <path d="M5 12h14M12 5l7 7-7 7"></path>
      </svg>
    </button>
  )
}

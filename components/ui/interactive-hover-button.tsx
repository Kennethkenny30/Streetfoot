"use client"

import type React from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface InteractiveHoverButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  text?: string
}

export function InteractiveHoverButton({ text = "Button", className, ...props }: InteractiveHoverButtonProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={cn(
        "group relative inline-flex items-center justify-center overflow-hidden rounded-lg bg-gradient-to-br from-royal-blue to-light-blue px-7 py-3 font-medium text-white transition-all duration-300 hover:shadow-xl hover:shadow-light-blue/50",
        className,
      )}
      {...props}
    >
      <span className="relative z-10 flex items-center gap-2">
        {text}
        <motion.span initial={{ x: 0 }} whileHover={{ x: 5 }} transition={{ duration: 0.3 }}>
          →
        </motion.span>
      </span>
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-light-blue to-royal-blue opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        initial={false}
      />
    </motion.button>
  )
}

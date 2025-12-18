"use client"

import { useState, useRef, useEffect } from "react"
import { motion, useMotionValue, useTransform, type PanInfo } from "framer-motion"
import { ChevronRight, Power } from "lucide-react"
import { cn } from "@/lib/utils"

interface PowerOffSlideProps {
  onSlideComplete?: () => void
  text?: string
  className?: string
}

export function PowerOffSlide({ onSlideComplete, text = "Slide to confirm", className }: PowerOffSlideProps) {
  const [isComplete, setIsComplete] = useState(false)
  const constraintsRef = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const [maxDrag, setMaxDrag] = useState(0)

  useEffect(() => {
    if (constraintsRef.current) {
      const containerWidth = constraintsRef.current.offsetWidth
      const buttonWidth = 60
      setMaxDrag(containerWidth - buttonWidth - 8)
    }
  }, [])

  const background = useTransform(x, [0, maxDrag], ["0%", "100%"])
  const opacity = useTransform(x, [0, maxDrag * 0.5, maxDrag], [1, 0.5, 0])

  const handleDragEnd = (_: any, info: PanInfo) => {
    if (info.offset.x > maxDrag * 0.8) {
      setIsComplete(true)
      setTimeout(() => {
        onSlideComplete?.()
      }, 300)
    } else {
      x.set(0)
    }
  }

  return (
    <div
      ref={constraintsRef}
      className={cn("relative h-16 w-full overflow-hidden rounded-full bg-muted border-2 border-border", className)}
    >
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-royal-blue to-light-blue"
        style={{
          width: background,
        }}
      />

      <motion.div className="absolute inset-0 flex items-center justify-center pointer-events-none" style={{ opacity }}>
        <span className="text-sm font-medium text-foreground loading-shimmer">{text}</span>
      </motion.div>

      <motion.div
        drag="x"
        dragConstraints={{ left: 0, right: maxDrag }}
        dragElastic={0.1}
        onDragEnd={handleDragEnd}
        className="absolute left-1 top-1 h-14 w-14 cursor-grab active:cursor-grabbing rounded-full bg-background shadow-lg flex items-center justify-center z-10"
        style={{ x }}
        whileTap={{ scale: 0.95 }}
      >
        {isComplete ? (
          <Power className="h-6 w-6 text-royal-blue" />
        ) : (
          <ChevronRight className="h-6 w-6 text-royal-blue" />
        )}
      </motion.div>
    </div>
  )
}

"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"

interface LoadingState {
  text: string
}

interface MultiStepLoaderProps {
  loading: boolean
  loadingStates: LoadingState[]
  duration?: number
}

export function MultiStepLoader({ loading, loadingStates, duration = 2000 }: MultiStepLoaderProps) {
  const [currentState, setCurrentState] = useState(0)

  useEffect(() => {
    if (!loading) {
      setCurrentState(0)
      return
    }

    const interval = setInterval(() => {
      setCurrentState((prev) => {
        if (prev >= loadingStates.length - 1) {
          return prev
        }
        return prev + 1
      })
    }, duration)

    return () => clearInterval(interval)
  }, [loading, loadingStates.length, duration])

  return (
    <AnimatePresence mode="wait">
      {loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
        >
          <div className="relative">
            <div className="flex flex-col items-center space-y-8">
              {/* Spinner */}
              <div className="relative">
                <div className="h-24 w-24 rounded-full border-4 border-gray-200/20" />
                <motion.div
                  className="absolute inset-0 h-24 w-24 rounded-full border-4 border-t-primary border-r-transparent border-b-transparent border-l-transparent"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                />
              </div>

              {/* Loading states */}
              <div className="flex flex-col items-center space-y-2">
                {loadingStates.map((state, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{
                      opacity: index <= currentState ? 1 : 0.3,
                      y: 0,
                    }}
                    className={cn(
                      "flex items-center space-x-2 text-sm",
                      index === currentState ? "text-primary font-medium" : "text-gray-400",
                    )}
                  >
                    {index < currentState && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="h-4 w-4 rounded-full bg-primary flex items-center justify-center"
                      >
                        <svg className="h-3 w-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </motion.div>
                    )}
                    {index === currentState && (
                      <motion.div
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 0.5, repeat: Number.POSITIVE_INFINITY }}
                        className="h-4 w-4 rounded-full bg-primary"
                      />
                    )}
                    {index > currentState && <div className="h-4 w-4 rounded-full border-2 border-gray-400" />}
                    <span>{state.text}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

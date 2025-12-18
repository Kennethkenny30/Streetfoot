"use client"

import { easeInOut, motion } from "framer-motion"
import Link from "next/link"
import { Home, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

function ElegantShape({
  className,
  delay = 0,
  width = 300,
  height = 80,
  rotate = 0,
  gradient = "from-white/[0.08]",
}: {
  className?: string
  delay?: number
  width?: number
  height?: number
  rotate?: number
  gradient?: string
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -100, rotate: rotate - 15 }}
      animate={{ opacity: 1, y: 0, rotate: rotate }}
      transition={{
        duration: 2,
        delay,
        ease: [0.23, 0.86, 0.39, 0.96],
        opacity: { duration: 1 },
      }}
      className={cn("absolute", className)}
    >
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{
          duration: 10,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
        style={{ width, height }}
        className="relative"
      >
        <div
          className={cn(
            "absolute inset-0 rounded-full bg-gradient-to-r to-transparent",
            gradient,
            "border-2 border-white/80 backdrop-blur-[2px] dark:border-white/80",
            "shadow-[0_8px_32px_0_rgba(255,255,255,0.4)] dark:shadow-[0_8px_32px_0_rgba(255,255,255,0.5)]",
            "after:absolute after:inset-0 after:rounded-full",
            "after:bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.6),transparent_70%)]",
            "dark:after:bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.7),transparent_70%)]",
          )}
        />
      </motion.div>
    </motion.div>
  )
}

export default function PendingApprovalPage() {
  const fadeUpVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, delay: 0.3 + i * 0.15, ease: easeInOut },
    }),
  }

  return (
    <div className="bg-background relative flex min-h-screen w-full items-center justify-center overflow-hidden dark:bg-black py-4 sm:py-8">
      <div className="from-primary/15 dark:from-primary/25 absolute inset-0 bg-gradient-to-br via-transparent to-primary/15 blur-3xl dark:to-primary/25" />

      <div className="absolute inset-0 overflow-hidden">
        <ElegantShape
          delay={0.2}
          width={400}
          height={100}
          rotate={12}
          gradient="from-amber-500/70"
          className="top-[10%] left-[-8%] md:top-[15%] md:left-[-5%]"
        />
        <ElegantShape
          delay={0.4}
          width={350}
          height={90}
          rotate={-15}
          gradient="from-orange-400"
          className="top-[75%] right-[-5%] md:top-[80%] md:right-[0%]"
        />
        <ElegantShape
          delay={0.3}
          width={250}
          height={70}
          rotate={-8}
          gradient="from-yellow-400"
          className="bottom-[5%] left-[5%]"
        />
      </div>

      <div className="relative z-10 container mx-auto max-w-2xl px-4">
        <div className="mx-auto text-center">
          <motion.div
            custom={0}
            variants={fadeUpVariants}
            initial="hidden"
            animate="visible"
            className="mb-4 inline-flex items-center justify-center"
          >
            <div className="bg-primary/10 text-primary rounded-full p-4 backdrop-blur-sm border border-primary/20">
              <Clock className="h-8 w-8 sm:h-10 sm:w-10" />
            </div>
          </motion.div>

          <motion.div custom={1} variants={fadeUpVariants} initial="hidden" animate="visible">
            <h1 className="mb-3 text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight">
              <span className="from-foreground to-foreground/80 bg-gradient-to-b bg-clip-text text-transparent">
                Demande envoyée !
              </span>
            </h1>
          </motion.div>

          <motion.div custom={2} variants={fadeUpVariants} initial="hidden" animate="visible">
            <p className="text-muted-foreground mx-auto mb-2 max-w-xl px-4 text-sm sm:text-base leading-relaxed">
              Votre compte est en attente de validation par notre équipe.
            </p>
            <p className="text-muted-foreground mx-auto mb-6 max-w-xl px-4 text-xs sm:text-sm">
              Vous recevrez un email dès que votre profil sera approuvé (généralement sous 24-48h).
            </p>
          </motion.div>

          <motion.div
            custom={3}
            variants={fadeUpVariants}
            initial="hidden"
            animate="visible"
            className="bg-card/30 backdrop-blur-sm border border-primary/10 rounded-xl p-4 sm:p-6 mb-6 shadow-lg"
          >
            <p className="text-xs sm:text-sm font-medium mb-4">En attendant, vous pouvez :</p>
            <div className="grid gap-3 sm:grid-cols-3">
              {/* Card 1 - Guide with real Lottie animation */}
              <Link
                href="/guide"
                className="group bg-card/50 hover:bg-card/80 border border-primary/10 hover:border-primary/30 rounded-lg p-3 sm:p-4 transition-all duration-300 hover:scale-105 hover:shadow-xl"
              >
                <div className="mb-3 flex justify-center">
                  <div className="w-12 h-12 sm:w-14 sm:h-14">
                    <dotlottie-player
                      src="https://lottie.host/c5f3e8f0-8f8e-4a3e-9c3e-8f8e4a3e9c3e/4d3c3c3e.json"
                      background="transparent"
                      speed="1"
                      style={{ width: "100%", height: "100%" }}
                      loop
                      autoplay
                    />
                  </div>
                </div>
                <h3 className="text-xs sm:text-sm font-semibold mb-1 group-hover:text-primary transition-colors">
                  Guide de démarrage
                </h3>
                <p className="text-[10px] sm:text-xs text-muted-foreground">Découvrez comment utiliser la plateforme</p>
              </Link>

              {/* Card 2 - Dashboard with real Lottie animation */}
              <Link
                href="/dashboard"
                className="group bg-card/50 hover:bg-card/80 border border-primary/10 hover:border-primary/30 rounded-lg p-3 sm:p-4 transition-all duration-300 hover:scale-105 hover:shadow-xl"
              >
                <div className="mb-3 flex justify-center">
                  <div className="w-12 h-12 sm:w-14 sm:h-14">
                    <dotlottie-player
                      src="https://lottie.host/e6f3e8f0-8f8e-4a3e-9c3e-8f8e4a3e9c3e/4d3c3c3e.json"
                      background="transparent"
                      speed="1"
                      style={{ width: "100%", height: "100%" }}
                      loop
                      autoplay
                    />
                  </div>
                </div>
                <h3 className="text-xs sm:text-sm font-semibold mb-1 group-hover:text-primary transition-colors">
                  Votre dashboard
                </h3>
                <p className="text-[10px] sm:text-xs text-muted-foreground">Préparez votre espace de travail</p>
              </Link>

              {/* Card 3 - Features with real Lottie animation */}
              <Link
                href="/features"
                className="group bg-card/50 hover:bg-card/80 border border-primary/10 hover:border-primary/30 rounded-lg p-3 sm:p-4 transition-all duration-300 hover:scale-105 hover:shadow-xl"
              >
                <div className="mb-3 flex justify-center">
                  <div className="w-12 h-12 sm:w-14 sm:h-14">
                    <dotlottie-player
                      src="https://lottie.host/f7f3e8f0-8f8e-4a3e-9c3e-8f8e4a3e9c3e/4d3c3c3e.json"
                      background="transparent"
                      speed="1"
                      style={{ width: "100%", height: "100%" }}
                      loop
                      autoplay
                    />
                  </div>
                </div>
                <h3 className="text-xs sm:text-sm font-semibold mb-1 group-hover:text-primary transition-colors">
                  Fonctionnalités
                </h3>
                <p className="text-[10px] sm:text-xs text-muted-foreground">Explorez toutes les possibilités</p>
              </Link>
            </div>
          </motion.div>

          <motion.div custom={4} variants={fadeUpVariants} initial="hidden" animate="visible">
            <Button
              size="default"
              className="from-primary shadow-primary/10 hover:from-primary/90 rounded-full border-none bg-gradient-to-r to-primary shadow-md hover:to-primary/90 transition-all duration-300 text-sm"
              asChild
            >
              <Link href="/">
                <Home className="mr-2 h-3.5 w-3.5" />
                Retour à l'accueil
              </Link>
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Gradient overlay */}
      <div className="from-background to-background/80 pointer-events-none absolute inset-0 bg-gradient-to-t via-transparent dark:from-black dark:to-black/80" />

      {/* Script Lottie */}
      <script src="https://unpkg.com/@dotlottie/player-component@latest/dist/dotlottie-player.mjs" type="module" />
    </div>
  )
}

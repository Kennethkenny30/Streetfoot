"use client"

import { easeInOut, motion } from "framer-motion"
import Link from "next/link"
import { Home, PartyPopper } from "lucide-react"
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

export default function WelcomePage() {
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
          gradient="from-green-500/70"
          className="top-[10%] left-[-8%] md:top-[15%] md:left-[-5%]"
        />
        <ElegantShape
          delay={0.4}
          width={350}
          height={90}
          rotate={-15}
          gradient="from-emerald-400"
          className="top-[75%] right-[-5%] md:top-[80%] md:right-[0%]"
        />
        <ElegantShape
          delay={0.3}
          width={250}
          height={70}
          rotate={-8}
          gradient="from-teal-400"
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
              <PartyPopper className="h-8 w-8 sm:h-10 sm:w-10" />
            </div>
          </motion.div>

          <motion.div custom={1} variants={fadeUpVariants} initial="hidden" animate="visible">
            <h1 className="mb-3 text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight">
              <span className="from-foreground to-foreground/80 bg-gradient-to-b bg-clip-text text-transparent">
                Bienvenue !
              </span>
            </h1>
          </motion.div>

          <motion.div custom={2} variants={fadeUpVariants} initial="hidden" animate="visible">
            <p className="text-muted-foreground mx-auto mb-6 max-w-xl px-4 text-sm sm:text-base leading-relaxed">
              Votre compte équipe est créé. Pour participer à un tournoi :
            </p>
          </motion.div>

          <motion.div
            custom={3}
            variants={fadeUpVariants}
            initial="hidden"
            animate="visible"
            className="bg-card/30 backdrop-blur-sm border border-primary/10 rounded-xl p-4 sm:p-6 mb-6 shadow-lg"
          >
            <div className="space-y-3">
              {/* Step 1 - Team completion */}
              <div className="flex items-start gap-3 text-left group hover:bg-card/50 p-3 rounded-lg transition-all duration-300">
                <div className="bg-primary/10 text-primary flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold border border-primary/20">
                  1
                </div>
                <div className="flex-1 space-y-0.5">
                  <p className="text-xs sm:text-sm font-semibold group-hover:text-primary transition-colors">
                    Complétez votre effectif
                  </p>
                  <p className="text-muted-foreground text-[10px] sm:text-xs">Ajoutez vos joueurs et leurs documents</p>
                </div>
                <div className="w-10 h-10 shrink-0">
                  <dotlottie-player
                    src="https://lottie.host/d4c3e8f0-8f8e-4a3e-9c3e-8f8e4a3e9c3e/4d3c3c3e.json"
                    background="transparent"
                    speed="1"
                    style={{ width: "100%", height: "100%" }}
                    loop
                    autoplay
                  />
                </div>
              </div>

              {/* Step 2 - Browse tournaments */}
              <div className="flex items-start gap-3 text-left group hover:bg-card/50 p-3 rounded-lg transition-all duration-300">
                <div className="bg-primary/10 text-primary flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold border border-primary/20">
                  2
                </div>
                <div className="flex-1 space-y-0.5">
                  <p className="text-xs sm:text-sm font-semibold group-hover:text-primary transition-colors">
                    Parcourez les tournois disponibles
                  </p>
                  <p className="text-muted-foreground text-[10px] sm:text-xs">
                    Trouvez la compétition qui vous convient
                  </p>
                </div>
                <div className="w-10 h-10 shrink-0">
                  <dotlottie-player
                    src="https://lottie.host/a8f3e8f0-8f8e-4a3e-9c3e-8f8e4a3e9c3e/4d3c3c3e.json"
                    background="transparent"
                    speed="1"
                    style={{ width: "100%", height: "100%" }}
                    loop
                    autoplay
                  />
                </div>
              </div>

              {/* Step 3 - Register */}
              <div className="flex items-start gap-3 text-left group hover:bg-card/50 p-3 rounded-lg transition-all duration-300">
                <div className="bg-primary/10 text-primary flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold border border-primary/20">
                  3
                </div>
                <div className="flex-1 space-y-0.5">
                  <p className="text-xs sm:text-sm font-semibold group-hover:text-primary transition-colors">
                    Inscrivez-vous à une compétition
                  </p>
                  <p className="text-muted-foreground text-[10px] sm:text-xs">Validez votre participation</p>
                </div>
                <div className="w-10 h-10 shrink-0">
                  <dotlottie-player
                    src="https://lottie.host/b7f3e8f0-8f8e-4a3e-9c3e-8f8e4a3e9c3e/4d3c3c3e.json"
                    background="transparent"
                    speed="1"
                    style={{ width: "100%", height: "100%" }}
                    loop
                    autoplay
                  />
                </div>
              </div>
            </div>

            <p className="text-muted-foreground text-xs sm:text-sm mt-4">⚡ Tout se fait depuis votre dashboard !</p>
          </motion.div>

          <motion.div
            custom={4}
            variants={fadeUpVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col sm:flex-row justify-center gap-3"
          >
            <Button
              size="default"
              className="from-primary shadow-primary/10 hover:from-primary/90 rounded-full border-none bg-gradient-to-r to-primary shadow-md hover:to-primary/90 transition-all duration-300 text-sm"
              asChild
            >
              <Link href="/dashboard">Accéder au dashboard</Link>
            </Button>
            <Button
              size="default"
              variant="outline"
              className="border-primary/30 hover:bg-primary/5 rounded-full shadow-sm transition-all duration-300 bg-transparent text-sm"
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

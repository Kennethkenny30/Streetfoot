"use client"

import { Zap, Users, BarChart3, Trophy, Ticket, MessageSquare, type LucideIcon } from "lucide-react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

// Define the step item type
type StepItem = {
  icon: LucideIcon
  title: string
  description: string
  position?: "left" | "right"
  cornerStyle?: string
}

const leftSteps: StepItem[] = [
  {
    icon: Zap,
    title: "Configuration Rapide",
    description: "Créez votre tournoi en quelques clics avec toutes les options de personnalisation.",
    position: "left",
    cornerStyle: "sm:translate-x-4 sm:rounded-br-[2px]",
  },
  {
    icon: Users,
    title: "Gérez les Inscriptions",
    description: "Validez les équipes, gérez les documents et collectez les paiements simplement.",
    position: "left",
    cornerStyle: "sm:-translate-x-4 sm:rounded-br-[2px]",
  },
  {
    icon: BarChart3,
    title: "Temps Réel & Analytics",
    description: "Saisissez les résultats en direct et accédez à des statistiques complètes instantanément.",
    position: "left",
    cornerStyle: "sm:translate-x-4 sm:rounded-tr-[2px]",
  },
]

const rightSteps: StepItem[] = [
  {
    icon: Trophy,
    title: "Inscrivez votre Équipe",
    description: "Remplissez le formulaire et téléchargez les documents requis en toute sécurité.",
    position: "right",
    cornerStyle: "sm:-translate-x-4 sm:rounded-bl-[2px]",
  },
  {
    icon: Ticket,
    title: "Suivez vos Matchs",
    description: "Recevez les calendriers, les compositions et les résultats en temps réel.",
    position: "right",
    cornerStyle: "sm:translate-x-4 sm:rounded-bl-[2px]",
  },
  {
    icon: MessageSquare,
    title: "Communiquez Directement",
    description: "Échangez avec le promoteur et les arbitres via la messagerie intégrée.",
    position: "right",
    cornerStyle: "sm:-translate-x-4 sm:rounded-tl-[2px]",
  },
]

// Step card component - exactly matching feature3 design
const StepCard = ({ step }: { step: StepItem }) => {
  const Icon = step.icon

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", damping: 25 }}
      viewport={{ once: true }}
    >
      <div
        className={cn(
          "group relative rounded-xl px-6 pt-6 pb-8 overflow-hidden",
          "bg-background border border-primary/10",
          "transition-all duration-500 hover:border-primary/30 hover:shadow-lg",
          step.cornerStyle,
        )}
      >
        <div className="absolute top-0 -right-1/2 z-0 size-full bg-[linear-gradient(to_right,hsl(var(--primary)/0.06)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--primary)/0.06)_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] bg-[size:24px_24px]" />

        <div className="absolute right-2 bottom-2 scale-[5] text-primary/5 transition-all duration-700 group-hover:scale-[5.5] group-hover:text-primary/10">
          <Icon className="size-6" />
        </div>

        <div className="relative z-10 flex flex-col gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 shadow shadow-primary/10 transition-all duration-500 group-hover:bg-primary/20 group-hover:shadow-primary/20">
            <Icon className="h-6 w-6 text-primary" />
          </div>

          <div>
            <h3 className="text-lg sm:text-xl font-semibold tracking-tight mb-2">{step.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-primary to-primary/30 blur-2xl transition-all duration-500 group-hover:blur-lg opacity-60" />
      </div>
    </motion.div>
  )
}

export function HowItWorksSection() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.12,
      },
    },
  }

  return (
    <section id="how-it-works" className="py-16 sm:py-20 md:py-24 bg-muted/30">
      <div className="container mx-auto px-3 sm:px-6 lg:px-8">
        <div className="mb-8 sm:mb-12 md:hidden text-center">
          <div className="bg-background text-foreground border border-primary/10 relative mx-auto mb-4 w-fit rounded-full px-3 py-2 text-xs">
            <span className="relative z-1 flex items-center gap-2">Comment ça marche</span>
            <span className="from-primary/0 via-primary to-primary/0 absolute -bottom-px left-1/2 h-px w-2/5 -translate-x-1/2 bg-gradient-to-r"></span>
            <span className="absolute inset-0 bg-[radial-gradient(30%_40%_at_50%_100%,hsl(var(--primary)/0.15)_0%,transparent_100%)]"></span>
          </div>
          <h2 className="text-foreground mb-2 text-2xl font-bold">Trois Étapes Essentielles</h2>
          <p className="text-muted-foreground mx-auto max-w-xs text-center text-xs leading-relaxed">
            Découvrez comment Petit Camps Manager simplifie la gestion de vos tournois
          </p>
        </div>

        <motion.div
          className="flex flex-col gap-6 sm:gap-8 md:gap-12 md:grid md:grid-cols-3 max-w-6xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.div className="flex flex-col gap-3 sm:gap-4 md:gap-6 md:order-1">
            {leftSteps.map((step, index) => (
              <StepCard key={`left-step-${index}`} step={step} />
            ))}
          </motion.div>

          <motion.div className="hidden md:order-2 md:mb-0 md:self-center md:flex md:flex-col md:items-center px-3 sm:px-4">
            <div className="bg-background text-foreground border border-primary/10 relative mx-auto mb-4 sm:mb-6 w-fit rounded-full px-3 sm:px-4 py-2 text-xs sm:text-sm">
              <span className="relative z-1 flex items-center gap-2">Comment ça marche</span>
              <span className="from-primary/0 via-primary to-primary/0 absolute -bottom-px left-1/2 h-px w-2/5 -translate-x-1/2 bg-gradient-to-r"></span>
              <span className="absolute inset-0 bg-[radial-gradient(30%_40%_at_50%_100%,hsl(var(--primary)/0.15)_0%,transparent_100%)]"></span>
            </div>
            <h2 className="text-foreground mb-2 sm:mb-3 text-center text-xl sm:text-3xl md:text-4xl font-bold">
              Six Étapes Essentielles
            </h2>
            <p className="text-muted-foreground mx-auto max-w-xs text-center text-xs sm:text-base leading-relaxed">
              Découvrez comment Petit Camps Manager simplifie la gestion de vos tournois
            </p>
          </motion.div>

          <motion.div className="flex flex-col gap-3 sm:gap-4 md:gap-6 md:order-3">
            {rightSteps.map((step, index) => (
              <StepCard key={`right-step-${index}`} step={step} />
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

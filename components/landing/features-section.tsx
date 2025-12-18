"use client"

import type React from "react"

import { Trophy, Users, Video, BarChart3, Ticket, MessageSquare, ArrowRight } from "lucide-react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface Feature {
  icon: React.ComponentType<{ className?: string }>
  title: string
  description: string
  size: "small" | "medium" | "large"
}

const features: Feature[] = [
  {
    icon: Trophy,
    title: "Gestion de tournois",
    description:
      "Créez et gérez vos compétitions avec des outils professionnels : poules, calendriers, classements en temps réel.",
    size: "large",
  },
  {
    icon: Users,
    title: "Inscription des équipes",
    description: "Simplifiez les inscriptions avec validation automatique des documents et paiements sécurisés.",
    size: "small",
  },
  {
    icon: Video,
    title: "Live streaming",
    description: "Diffusez vos matchs en direct avec chat interactif et replays disponibles instantanément.",
    size: "medium",
  },
  {
    icon: BarChart3,
    title: "Statistiques avancées",
    description: "Suivez les performances avec des stats détaillées : buteurs, passeurs, cartons, et bien plus.",
    size: "medium",
  },
  {
    icon: Ticket,
    title: "Billetterie intégrée",
    description: "Vendez vos places en ligne avec plan de stade interactif et QR codes sécurisés.",
    size: "small",
  },
  {
    icon: MessageSquare,
    title: "Réseau social",
    description: "Créez une communauté autour de vos tournois avec publications, commentaires et interactions.",
    size: "large",
  },
]

interface FeatureCardProps {
  feature: Feature
  className?: string
}

const FeatureCard = ({ feature, className }: FeatureCardProps) => {
  const Icon = feature.icon

  const variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring" as const, damping: 25 },
    },
  }

  return (
    <motion.div
      variants={variants}
      className={cn(
        "group relative flex h-full cursor-pointer flex-col justify-between overflow-hidden rounded-xl border border-primary/10 bg-background px-6 pt-6 pb-10 shadow-md transition-all duration-500 hover:border-primary/30",
        className,
      )}
    >
      {/* Grid pattern background */}
      <div className="absolute top-0 -right-1/2 z-0 size-full cursor-pointer bg-[linear-gradient(to_right,#3d16165e_1px,transparent_1px),linear-gradient(to_bottom,#3d16165e_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] bg-[size:24px_24px]" />

      {/* Large icon background */}
      <div className="absolute right-1 bottom-3 scale-[6] text-primary/5 transition-all duration-700 group-hover:scale-[6.2] group-hover:text-primary/10">
        <Icon className="size-6" />
      </div>

      <div className="relative z-10 flex h-full flex-col justify-between">
        <div>
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 shadow shadow-primary/10 transition-all duration-500 group-hover:bg-primary/20 group-hover:shadow-primary/20">
            <Icon className="h-6 w-6 text-primary" />
          </div>
          <h3 className="mb-2 text-xl font-semibold tracking-tight">{feature.title}</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
        </div>
        <div className="mt-4 flex items-center text-sm text-primary">
          <span className="mr-1">En savoir plus</span>
          <ArrowRight className="size-4 transition-all duration-500 group-hover:translate-x-2" />
        </div>
      </div>

      {/* Bottom gradient blur */}
      <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-primary to-primary/30 blur-2xl transition-all duration-500 group-hover:blur-lg" />
    </motion.div>
  )
}

export function FeaturesSection() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1,
      },
    },
  }

  return (
    <section id="features" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Tout ce dont vous avez besoin</h2>
          <p className="text-xl text-muted-foreground text-pretty">
            Une plateforme complète pour professionnaliser vos compétitions de football amateur
          </p>
        </div>

        <motion.div
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-6 max-w-6xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              feature={feature}
              className={cn(
                feature.size === "large"
                  ? "col-span-1 sm:col-span-2 md:col-span-4"
                  : feature.size === "medium"
                    ? "col-span-1 sm:col-span-1 md:col-span-3"
                    : "col-span-1 sm:col-span-1 md:col-span-2",
                "h-full",
              )}
            />
          ))}
        </motion.div>
      </div>
    </section>
  )
}

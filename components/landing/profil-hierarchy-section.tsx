"use client"

import CardFlip from "@/components/ui/card-flip"
import { Trophy, Users, Eye } from "lucide-react"
import { motion } from "framer-motion"

export default function ProfileHierarchySection() {
  const profiles = [
    {
      title: "Promoteur",
      subtitle: "Organisation des tournois",
      description:
        "Créez et gérez vos tournois de A à Z : configuration, inscriptions, calendrier, arbitres, billetterie et diffusion en direct.",
      features: [
        "Création de tournois",
        "Gestion des inscriptions",
        "Calendrier et matchs",
        "Billetterie et streaming",
      ],
      icon: Trophy,
      ctaText: "Organiser un tournoi",
    },
    {
      title: "Équipes",
      subtitle: "Participation aux compétitions",
      description:
        "Inscrivez votre équipe aux tournois, gérez vos joueurs, suivez vos matchs en temps réel et consultez vos statistiques.",
      features: ["Inscription aux tournois", "Gestion des joueurs", "Suivi des matchs", "Statistiques d'équipe"],
      icon: Users,
      ctaText: "Rejoindre un tournoi",
    },
    {
      title: "Utilisateurs",
      subtitle: "Consultation et suivi",
      description:
        "Découvrez les tournois, achetez vos billets, regardez les matchs en direct, suivez vos équipes favorites et interagissez avec la communauté.",
      features: ["Découverte des tournois", "Achat de billets", "Live streaming", "Suivi des favoris"],
      icon: Eye,
      ctaText: "Explorer les tournois",
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        damping: 20,
        stiffness: 100,
      },
    },
  }

  return (
    <section className="relative overflow-hidden bg-background py-24 sm:py-32">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/4 h-96 w-96 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute right-1/4 bottom-0 h-96 w-96 rounded-full bg-blue-500/5 blur-3xl" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="mx-auto mb-16 max-w-3xl text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Hiérarchie des profils
          </h2>
          <p className="text-lg text-muted-foreground">
            Trois types de profils pour une gestion complète de vos tournois de football
          </p>
        </motion.div>

        <motion.div
          className="mx-auto grid max-w-7xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {profiles.map((profile) => (
            <motion.div key={profile.title} variants={itemVariants} className="flex justify-center">
              <CardFlip
                title={profile.title}
                subtitle={profile.subtitle}
                description={profile.description}
                features={profile.features}
                icon={profile.icon}
                ctaText={profile.ctaText}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}


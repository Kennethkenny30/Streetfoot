"use client"

import { buttonVariants } from "@/components/ui/button"
import { useEffect } from "react"
import { Check, Star } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"
import { useState, useRef } from "react"
import confetti from "canvas-confetti"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { useMediaQuery } from "@/hooks/use-media-query"
import { cn } from "@/lib/utils"

function AnimatedPrice({ value }: { value: number }) {
  const [displayValue, setDisplayValue] = useState(value)
  const prevValueRef = useRef(value)

  useEffect(() => {
    const duration = 500
    const startTime = Date.now()
    const startValue = displayValue

    const animate = () => {
      const elapsed = Date.now() - startTime
      const progress = Math.min(elapsed / duration, 1)
      const newValue = startValue + (value - startValue) * progress

      setDisplayValue(Math.round(newValue))

      if (progress < 1) {
        requestAnimationFrame(animate)
      }
    }

    requestAnimationFrame(animate)
  }, [value])

  return displayValue
}

const plans = [
  {
    name: "Basique",
    price: "0",
    yearlyPrice: "0",
    period: "gratuit",
    features: [
      "1 tournoi maximum",
      "Jusqu'à 16 équipes",
      "Gestion des matchs",
      "Classements en temps réel",
      "Support par email",
    ],
    description: "Pour découvrir la plateforme",
    buttonText: "Commencer",
    href: "/register",
    isPopular: false,
  },
  {
    name: "Standard",
    price: "29",
    yearlyPrice: "290",
    period: "par mois",
    features: [
      "Tournois illimités",
      "Jusqu'à 32 équipes",
      "Billetterie intégrée",
      "Live streaming SD",
      "Statistiques avancées",
      "Support prioritaire",
    ],
    description: "Pour les organisateurs réguliers",
    buttonText: "Essayer gratuitement",
    href: "/register",
    isPopular: true,
  },
  {
    name: "Premium",
    price: "99",
    yearlyPrice: "990",
    period: "par mois",
    features: [
      "Tout illimité",
      "Live streaming 4K",
      "Multi-caméras",
      "Analytics avancés",
      "Personnalisation complète",
      "Support dédié 24/7",
      "Formation incluse",
    ],
    description: "Pour les professionnels",
    buttonText: "Contactez-nous",
    href: "/contact",
    isPopular: false,
  },
]

interface PricingPlan {
  name: string
  price: string
  yearlyPrice: string
  period: string
  features: string[]
  description: string
  buttonText: string
  href: string
  isPopular: boolean
}

export function PricingSection() {
  const [isMonthly, setIsMonthly] = useState(true)
  const isDesktop = useMediaQuery("(min-width: 768px)")
  const switchRef = useRef<HTMLButtonElement>(null)

  const handleToggle = (checked: boolean) => {
    setIsMonthly(!checked)
    if (checked && switchRef.current) {
      const rect = switchRef.current.getBoundingClientRect()
      const x = rect.left + rect.width / 2
      const y = rect.top + rect.height / 2

      confetti({
        particleCount: 50,
        spread: 60,
        origin: {
          x: x / window.innerWidth,
          y: y / window.innerHeight,
        },
        colors: ["hsl(var(--primary))", "hsl(var(--accent))", "hsl(var(--secondary))", "hsl(var(--muted))"],
        ticks: 200,
        gravity: 1.2,
        decay: 0.94,
        startVelocity: 30,
        shapes: ["circle"],
      })
    }
  }

  return (
    <section id="pricing" className="py-16 sm:py-20 md:py-24">
      <div className="container mx-auto px-3 sm:px-6 lg:px-8">
        <div className="mb-8 sm:mb-12 space-y-3 sm:space-y-4 text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">Tarifs simples et transparents</h2>
          <p className="text-muted-foreground text-base sm:text-lg">Choisissez le plan qui correspond à vos besoins</p>
        </div>

        <div className="mb-8 sm:mb-10 flex flex-col sm:flex-row sm:items-center sm:justify-center gap-2 sm:gap-4">
          <label className="relative inline-flex cursor-pointer items-center">
            <Label>
              <Switch ref={switchRef as any} checked={!isMonthly} onCheckedChange={handleToggle} className="relative" />
            </Label>
          </label>
          <span className="text-sm sm:text-base font-semibold flex flex-wrap items-center justify-center sm:justify-start">
            Facturation annuelle <span className="w-full sm:w-auto sm:ml-1 text-primary">(Économisez 2%)</span>
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-3 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ y: 50, opacity: 1 }}
              whileInView={
                isDesktop
                  ? {
                      y: plan.isPopular ? -20 : 0,
                      opacity: 1,
                      x: index === 2 ? -30 : index === 0 ? 30 : 0,
                      scale: index === 0 || index === 2 ? 0.94 : 1.0,
                    }
                  : {}
              }
              viewport={{ once: true }}
              transition={{
                duration: 1.6,
                type: "spring",
                stiffness: 100,
                damping: 30,
                delay: 0.4,
                opacity: { duration: 0.5 },
              }}
              className={cn(
                `bg-background relative rounded-xl sm:rounded-2xl border-[1px] p-4 sm:p-6 text-center lg:flex lg:flex-col lg:justify-center`,
                plan.isPopular ? "border-primary border-2" : "border-border",
                "flex flex-col",
                !plan.isPopular && "mt-0 sm:mt-5",
                index === 0 || index === 2
                  ? "z-0 translate-x-0 translate-y-0 -translate-z-[50px] rotate-y-[10deg] transform"
                  : "z-10",
                index === 0 && "origin-right",
                index === 2 && "origin-left",
              )}
            >
              {plan.isPopular && (
                <div className="bg-primary absolute top-0 right-0 flex items-center rounded-tr-xl rounded-bl-lg sm:rounded-bl-xl px-2 py-0.5 text-xs sm:text-sm">
                  <Star className="text-primary-foreground h-3 sm:h-4 w-3 sm:w-4 fill-current" />
                  <span className="text-primary-foreground ml-1 font-sans font-semibold">Populaire</span>
                </div>
              )}

              <div className="flex flex-1 flex-col">
                <p className="text-muted-foreground text-sm sm:text-base font-semibold">{plan.name}</p>

                <div className="mt-4 sm:mt-6 flex items-center justify-center gap-x-2">
                  <span className="text-foreground text-4xl sm:text-5xl font-bold tracking-tight">
                    {plan.price === "0" ? (
                      "Gratuit"
                    ) : (
                      <>
                        <AnimatedPrice value={isMonthly ? Number(plan.price) : Number(plan.yearlyPrice)} />€
                      </>
                    )}
                  </span>
                  {plan.period !== "gratuit" && (
                    <span className="text-muted-foreground text-xs sm:text-sm leading-6 font-semibold tracking-wide">
                      / {plan.period}
                    </span>
                  )}
                </div>

                {plan.price !== "0" && (
                  <p className="text-muted-foreground text-xs leading-5">
                    {isMonthly ? "facturé mensuellement" : "facturé annuellement"}
                  </p>
                )}

                <ul className="mt-4 sm:mt-5 flex flex-col gap-2 text-sm">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Check className="text-primary mt-0.5 h-4 w-4 flex-shrink-0" />
                      <span className="text-left text-xs sm:text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <hr className="my-3 sm:my-4 w-full" />

                <Link
                  prefetch={false}
                  href={plan.href}
                  className={cn(
                    buttonVariants({
                      variant: "outline",
                    }),
                    "group relative w-full gap-2 overflow-hidden text-base sm:text-lg font-semibold tracking-tighter",
                    "hover:bg-primary hover:text-primary-foreground hover:ring-primary transform-gpu ring-offset-current transition-all duration-300 ease-out hover:ring-2 hover:ring-offset-1",
                    plan.isPopular ? "bg-primary text-primary-foreground" : "bg-background text-foreground",
                  )}
                >
                  {plan.buttonText}
                </Link>

                <p className="text-muted-foreground mt-4 sm:mt-6 text-xs leading-5">{plan.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

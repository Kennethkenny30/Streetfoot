"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { mockDashboardStats } from "@/lib/mock-data/admin-data"
import { Users, Trophy, DollarSign, TrendingUp, UserCheck, Clock } from "lucide-react"
import { motion } from "framer-motion"

export function StatsCards() {
  const stats = mockDashboardStats

  const cards = [
    {
      title: "Utilisateurs totaux",
      value: stats.totalUsers.toLocaleString(),
      subtitle: `${stats.activeUsers} actifs`,
      icon: Users,
      color: "text-blue-500",
      bgColor: "bg-blue-500/10",
    },
    {
      title: "Tournois",
      value: stats.totalTournaments.toLocaleString(),
      subtitle: `${stats.activeTournaments} en cours`,
      icon: Trophy,
      color: "text-yellow-500",
      bgColor: "bg-yellow-500/10",
    },
    {
      title: "Revenus mensuels",
      value: `${(stats.monthlyRevenue / 1000000).toFixed(1)}M FCFA`,
      subtitle: `Total: ${(stats.totalRevenue / 1000000).toFixed(1)}M`,
      icon: DollarSign,
      color: "text-green-500",
      bgColor: "bg-green-500/10",
    },
    {
      title: "Croissance",
      value: `+${stats.growthRate}%`,
      subtitle: "Ce mois",
      icon: TrendingUp,
      color: "text-purple-500",
      bgColor: "bg-purple-500/10",
    },
    {
      title: "Utilisateurs actifs",
      value: stats.activeUsers.toLocaleString(),
      subtitle: `${((stats.activeUsers / stats.totalUsers) * 100).toFixed(1)}% du total`,
      icon: UserCheck,
      color: "text-cyan-500",
      bgColor: "bg-cyan-500/10",
    },
    {
      title: "En attente",
      value: stats.pendingApprovals.toLocaleString(),
      subtitle: "Validations requises",
      icon: Clock,
      color: "text-orange-500",
      bgColor: "bg-orange-500/10",
    },
  ]

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {cards.map((card, index) => (
        <motion.div
          key={card.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
        >
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{card.title}</CardTitle>
              <div className={`p-2 rounded-lg ${card.bgColor}`}>
                <card.icon className={`h-4 w-4 ${card.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{card.value}</div>
              <p className="text-xs text-muted-foreground mt-1">{card.subtitle}</p>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  )
}

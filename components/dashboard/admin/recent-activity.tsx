"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { UserPlus, Trophy, DollarSign, Shield } from "lucide-react"

const activities = [
  {
    id: "1",
    type: "user",
    message: "Nouvel utilisateur inscrit",
    user: "Kwame Adebayo",
    time: "Il y a 5 minutes",
    icon: UserPlus,
    color: "text-blue-500",
  },
  {
    id: "2",
    type: "tournament",
    message: "Nouveau tournoi créé",
    user: "Amina Diallo",
    time: "Il y a 15 minutes",
    icon: Trophy,
    color: "text-yellow-500",
  },
  {
    id: "3",
    type: "payment",
    message: "Paiement reçu",
    user: "Chukwudi Okafor",
    time: "Il y a 1 heure",
    icon: DollarSign,
    color: "text-green-500",
  },
  {
    id: "4",
    type: "admin",
    message: "Compte promoteur validé",
    user: "Système",
    time: "Il y a 2 heures",
    icon: Shield,
    color: "text-purple-500",
  },
]

export function RecentActivity() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Activité récente</CardTitle>
        <CardDescription>Dernières actions sur la plateforme</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity) => (
            <div key={activity.id} className="flex items-start gap-3">
              <div className={`p-2 rounded-lg bg-muted ${activity.color}`}>
                <activity.icon className="h-4 w-4" />
              </div>
              <div className="flex-1 space-y-1">
                <p className="text-sm font-medium">{activity.message}</p>
                <p className="text-xs text-muted-foreground">
                  {activity.user} • {activity.time}
                </p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

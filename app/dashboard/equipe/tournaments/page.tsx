"use client"

import { useState } from "react"
import { ProtectedRoute } from "@/components/auth/protected-route"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { mockAvailableTournaments } from "@/lib/mock-data/equipe-data"
import { Search, Calendar, MapPin, DollarSign, Users, CheckCircle2 } from "lucide-react"
import { motion } from "framer-motion"

export default function TournamentsPage() {
  const [searchQuery, setSearchQuery] = useState("")

  const filteredTournaments = mockAvailableTournaments.filter((tournament) =>
    tournament.tournamentName.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const getStatusBadge = (status: string) => {
    const variants: Record<string, { className: string; label: string }> = {
      open: { className: "bg-green-500/10 text-green-500", label: "Ouvert" },
      closed: { className: "bg-red-500/10 text-red-500", label: "Fermé" },
      full: { className: "bg-yellow-500/10 text-yellow-500", label: "Complet" },
    }
    return variants[status] || variants.open
  }

  return (
    <ProtectedRoute allowedRoles={["EQUIPE"]}>
      <DashboardLayout role="equipe">
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold">Tournois disponibles</h1>
            <p className="text-muted-foreground">Inscrivez votre équipe aux compétitions</p>
          </div>

          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Rechercher un tournoi..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredTournaments.map((tournament, index) => {
              const statusBadge = getStatusBadge(tournament.status)
              return (
                <motion.div
                  key={tournament.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-start justify-between mb-2">
                        <Badge variant="secondary" className="bg-blue-500/10 text-blue-500">
                          {tournament.type}
                        </Badge>
                        <Badge variant="secondary" className={statusBadge.className}>
                          {statusBadge.label}
                        </Badge>
                      </div>
                      <CardTitle className="line-clamp-2">{tournament.tournamentName}</CardTitle>
                      <CardDescription>Organisé par {tournament.organizer}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2 text-sm">
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <MapPin className="h-4 w-4" />
                          {tournament.location}
                        </div>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Calendar className="h-4 w-4" />
                          {new Date(tournament.startDate).toLocaleDateString("fr-FR")} -{" "}
                          {new Date(tournament.endDate).toLocaleDateString("fr-FR")}
                        </div>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <DollarSign className="h-4 w-4" />
                          {tournament.registrationFee.toLocaleString()} FCFA
                        </div>
                      </div>

                      {tournament.registered ? (
                        <Button className="w-full" disabled>
                          <CheckCircle2 className="mr-2 h-4 w-4" />
                          Déjà inscrit
                        </Button>
                      ) : tournament.status === "open" ? (
                        <Button className="w-full">
                          <Users className="mr-2 h-4 w-4" />
                          S'inscrire
                        </Button>
                      ) : (
                        <Button className="w-full bg-transparent" variant="outline" disabled>
                          Inscription {tournament.status === "closed" ? "fermée" : "complète"}
                        </Button>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </div>

          {filteredTournaments.length === 0 && (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <Search className="h-12 w-12 text-muted-foreground mb-4" />
                <p className="text-lg font-medium mb-2">Aucun tournoi trouvé</p>
                <p className="text-sm text-muted-foreground">Essayez une autre recherche</p>
              </CardContent>
            </Card>
          )}
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  )
}

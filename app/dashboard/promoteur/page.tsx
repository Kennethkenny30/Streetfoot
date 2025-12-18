"use client"

import { ProtectedRoute } from "@/components/auth/protected-route"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { mockTournaments, mockRegistrations, mockMatches } from "@/lib/mock-data/promoteur-data"
import { Trophy, Users, DollarSign, Calendar, Plus, ArrowRight } from "lucide-react"
import { motion } from "framer-motion"
import Link from "next/link"
import Image from "next/image"

export default function PromoteurDashboardPage() {
  const activeTournaments = mockTournaments.filter((t) => t.status === "ongoing" || t.status === "upcoming")
  const pendingRegistrations = mockRegistrations.filter((r) => r.status === "pending")
  const upcomingMatches = mockMatches.filter((m) => m.status === "scheduled").slice(0, 3)

  const totalRevenue = mockTournaments.reduce((sum, t) => sum + t.revenue, 0)
  const totalTeams = mockTournaments.reduce((sum, t) => sum + t.teamsRegistered, 0)

  return (
    <ProtectedRoute allowedRoles={["PROMOTEUR"]}>
      <DashboardLayout role="promoteur">
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">Tableau de bord promoteur</h1>
              <p className="text-muted-foreground">Gérez vos tournois et compétitions</p>
            </div>
            <Button asChild>
              <Link href="/dashboard/promoteur/tournaments/create">
                <Plus className="mr-2 h-4 w-4" />
                Créer un tournoi
              </Link>
            </Button>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Tournois actifs</CardTitle>
                  <Trophy className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{activeTournaments.length}</div>
                  <p className="text-xs text-muted-foreground mt-1">{mockTournaments.length} au total</p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Équipes inscrites</CardTitle>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{totalTeams}</div>
                  <p className="text-xs text-muted-foreground mt-1">{pendingRegistrations.length} en attente</p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Revenus totaux</CardTitle>
                  <DollarSign className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{(totalRevenue / 1000000).toFixed(1)}M FCFA</div>
                  <p className="text-xs text-muted-foreground mt-1">Tous les tournois</p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Matchs à venir</CardTitle>
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{upcomingMatches.length}</div>
                  <p className="text-xs text-muted-foreground mt-1">Cette semaine</p>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Mes tournois</CardTitle>
                    <CardDescription>Tournois actifs et à venir</CardDescription>
                  </div>
                  <Button variant="ghost" size="sm" asChild>
                    <Link href="/dashboard/promoteur/tournaments">
                      Voir tout
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {activeTournaments.map((tournament) => (
                  <div
                    key={tournament.id}
                    className="flex items-center gap-4 p-3 rounded-lg border border-border hover:bg-muted/50 transition-colors"
                  >
                    <Image
                      src={tournament.image || "/placeholder.svg"}
                      alt={tournament.name}
                      width={80}
                      height={60}
                      className="rounded-md object-cover"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate">{tournament.name}</p>
                      <p className="text-sm text-muted-foreground">{tournament.location}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge
                          variant="secondary"
                          className={
                            tournament.status === "ongoing"
                              ? "bg-green-500/10 text-green-500"
                              : "bg-blue-500/10 text-blue-500"
                          }
                        >
                          {tournament.status === "ongoing" ? "En cours" : "À venir"}
                        </Badge>
                        <span className="text-xs text-muted-foreground">
                          {tournament.teamsRegistered}/{tournament.teamsMax} équipes
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Inscriptions en attente</CardTitle>
                    <CardDescription>Demandes à valider</CardDescription>
                  </div>
                  <Button variant="ghost" size="sm" asChild>
                    <Link href="/dashboard/promoteur/registrations">
                      Voir tout
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {pendingRegistrations.length > 0 ? (
                  pendingRegistrations.map((registration) => (
                    <div
                      key={registration.id}
                      className="flex items-center justify-between p-3 rounded-lg border border-border"
                    >
                      <div>
                        <p className="font-medium">{registration.teamName}</p>
                        <p className="text-sm text-muted-foreground">{registration.captain}</p>
                        <p className="text-xs text-muted-foreground mt-1">{registration.tournament}</p>
                      </div>
                      <Badge variant="secondary" className="bg-yellow-500/10 text-yellow-500">
                        En attente
                      </Badge>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8 text-muted-foreground">Aucune inscription en attente</div>
                )}
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Prochains matchs</CardTitle>
              <CardDescription>Matchs programmés cette semaine</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {upcomingMatches.map((match) => (
                  <div
                    key={match.id}
                    className="flex items-center justify-between p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <span className="font-medium">{match.homeTeam}</span>
                        <span className="text-muted-foreground">vs</span>
                        <span className="font-medium">{match.awayTeam}</span>
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">{match.stadium}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">{new Date(match.date).toLocaleDateString("fr-FR")}</p>
                      <p className="text-sm text-muted-foreground">{match.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  )
}

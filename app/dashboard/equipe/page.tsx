"use client"

import { ProtectedRoute } from "@/components/auth/protected-route"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { mockTeamInfo, mockTeamMatches, mockTeamPlayers } from "@/lib/mock-data/equipe-data"
import { Trophy, Users, Target, Calendar, ArrowRight, Shield } from "lucide-react"
import { motion } from "framer-motion"
import Link from "next/link"
import Image from "next/image"

export default function EquipeDashboardPage() {
  const upcomingMatches = mockTeamMatches.filter((m) => m.status === "upcoming")
  const winRate = ((mockTeamInfo.wins / (mockTeamInfo.wins + mockTeamInfo.losses + mockTeamInfo.draws)) * 100).toFixed(
    1,
  )
  const totalGoals = mockTeamPlayers.reduce((sum, p) => sum + p.goals, 0)

  return (
    <ProtectedRoute allowedRoles={["EQUIPE"]}>
      <DashboardLayout role="equipe">
        <div className="space-y-6">
          <div className="flex items-center gap-4">
            <Image
              src={mockTeamInfo.logo || "/placeholder.svg"}
              alt={mockTeamInfo.name}
              width={80}
              height={80}
              className="rounded-lg"
            />
            <div className="flex-1">
              <h1 className="text-3xl font-bold">{mockTeamInfo.name}</h1>
              <p className="text-muted-foreground">Capitaine: {mockTeamInfo.captain}</p>
            </div>
            <Button asChild>
              <Link href="/dashboard/equipe/tournaments">
                <Trophy className="mr-2 h-4 w-4" />
                S'inscrire à un tournoi
              </Link>
            </Button>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Victoires</CardTitle>
                  <Trophy className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{mockTeamInfo.wins}</div>
                  <p className="text-xs text-muted-foreground mt-1">Taux: {winRate}%</p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Joueurs</CardTitle>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{mockTeamInfo.players}</div>
                  <p className="text-xs text-muted-foreground mt-1">Effectif actuel</p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Buts marqués</CardTitle>
                  <Target className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{totalGoals}</div>
                  <p className="text-xs text-muted-foreground mt-1">Cette saison</p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Prochains matchs</CardTitle>
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{upcomingMatches.length}</div>
                  <p className="text-xs text-muted-foreground mt-1">À venir</p>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Prochains matchs</CardTitle>
                    <CardDescription>Calendrier des rencontres</CardDescription>
                  </div>
                  <Button variant="ghost" size="sm" asChild>
                    <Link href="/dashboard/equipe/matches">
                      Voir tout
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {upcomingMatches.length > 0 ? (
                  upcomingMatches.map((match) => (
                    <div
                      key={match.id}
                      className="flex items-center justify-between p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-1">
                          <Shield className="h-4 w-4 text-primary" />
                          <span className="font-medium">vs {match.opponent}</span>
                        </div>
                        <p className="text-sm text-muted-foreground">{match.tournament}</p>
                        <p className="text-xs text-muted-foreground mt-1">{match.stadium}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium">{new Date(match.date).toLocaleDateString("fr-FR")}</p>
                        <p className="text-sm text-muted-foreground">{match.time}</p>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8 text-muted-foreground">Aucun match programmé</div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Meilleurs joueurs</CardTitle>
                    <CardDescription>Top buteurs de l'équipe</CardDescription>
                  </div>
                  <Button variant="ghost" size="sm" asChild>
                    <Link href="/dashboard/equipe/team">
                      Voir tout
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {mockTeamPlayers
                  .sort((a, b) => b.goals - a.goals)
                  .slice(0, 3)
                  .map((player, index) => (
                    <div key={player.id} className="flex items-center gap-4">
                      <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary font-bold">
                        {index + 1}
                      </div>
                      <Avatar>
                        <AvatarImage src={player.avatar || "/placeholder.svg"} />
                        <AvatarFallback>{player.name[0]}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <p className="font-medium">{player.name}</p>
                        <p className="text-sm text-muted-foreground">{player.position}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-lg">{player.goals}</p>
                        <p className="text-xs text-muted-foreground">buts</p>
                      </div>
                    </div>
                  ))}
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Statistiques de l'équipe</CardTitle>
              <CardDescription>Performance globale</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-3">
                <div className="flex items-center justify-between p-4 rounded-lg bg-green-500/10 border border-green-500/20">
                  <div>
                    <p className="text-sm text-muted-foreground">Victoires</p>
                    <p className="text-2xl font-bold text-green-500">{mockTeamInfo.wins}</p>
                  </div>
                  <Trophy className="h-8 w-8 text-green-500" />
                </div>
                <div className="flex items-center justify-between p-4 rounded-lg bg-gray-500/10 border border-gray-500/20">
                  <div>
                    <p className="text-sm text-muted-foreground">Nuls</p>
                    <p className="text-2xl font-bold text-gray-500">{mockTeamInfo.draws}</p>
                  </div>
                  <Shield className="h-8 w-8 text-gray-500" />
                </div>
                <div className="flex items-center justify-between p-4 rounded-lg bg-red-500/10 border border-red-500/20">
                  <div>
                    <p className="text-sm text-muted-foreground">Défaites</p>
                    <p className="text-2xl font-bold text-red-500">{mockTeamInfo.losses}</p>
                  </div>
                  <Target className="h-8 w-8 text-red-500" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  )
}

"use client"
import { ProtectedRoute } from "@/components/auth/protected-route"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { mockTeamMatches } from "@/lib/mock-data/equipe-data"
import { Calendar, MapPin, Trophy, Target } from "lucide-react"
import { motion } from "framer-motion"

export default function MatchesPage() {
  const upcomingMatches = mockTeamMatches.filter((m) => m.status === "upcoming")
  const completedMatches = mockTeamMatches.filter((m) => m.status === "completed")

  const getResultBadge = (result?: string) => {
    const variants: Record<string, string> = {
      win: "bg-green-500/10 text-green-500",
      loss: "bg-red-500/10 text-red-500",
      draw: "bg-yellow-500/10 text-yellow-500",
    }
    const labels: Record<string, string> = {
      win: "Victoire",
      loss: "Défaite",
      draw: "Nul",
    }
    return result ? { className: variants[result], label: labels[result] } : null
  }

  return (
    <ProtectedRoute allowedRoles={["EQUIPE"]}>
      <DashboardLayout role="equipe">
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold">Calendrier des matchs</h1>
            <p className="text-muted-foreground">Historique et matchs à venir</p>
          </div>

          <Tabs defaultValue="upcoming" className="space-y-4">
            <TabsList>
              <TabsTrigger value="upcoming">À venir ({upcomingMatches.length})</TabsTrigger>
              <TabsTrigger value="completed">Terminés ({completedMatches.length})</TabsTrigger>
            </TabsList>

            <TabsContent value="upcoming" className="space-y-4">
              {upcomingMatches.length > 0 ? (
                upcomingMatches.map((match, index) => (
                  <motion.div
                    key={match.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card>
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <div>
                            <CardTitle className="text-xl">vs {match.opponent}</CardTitle>
                            <CardDescription className="flex items-center gap-2 mt-1">
                              <Trophy className="h-3 w-3" />
                              {match.tournament}
                            </CardDescription>
                          </div>
                          <Badge variant="secondary" className="bg-blue-500/10 text-blue-500">
                            À venir
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="grid gap-3 sm:grid-cols-3">
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Calendar className="h-4 w-4" />
                            {new Date(match.date).toLocaleDateString("fr-FR", {
                              weekday: "long",
                              day: "numeric",
                              month: "long",
                            })}
                          </div>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Target className="h-4 w-4" />
                            {match.time}
                          </div>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <MapPin className="h-4 w-4" />
                            {match.stadium}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))
              ) : (
                <Card>
                  <CardContent className="flex flex-col items-center justify-center py-12">
                    <Calendar className="h-12 w-12 text-muted-foreground mb-4" />
                    <p className="text-lg font-medium mb-2">Aucun match programmé</p>
                    <p className="text-sm text-muted-foreground">Inscrivez-vous à un tournoi pour jouer</p>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="completed" className="space-y-4">
              {completedMatches.map((match, index) => {
                const resultBadge = getResultBadge(match.result)
                return (
                  <motion.div
                    key={match.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card>
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <div>
                            <CardTitle className="text-xl">vs {match.opponent}</CardTitle>
                            <CardDescription className="flex items-center gap-2 mt-1">
                              <Trophy className="h-3 w-3" />
                              {match.tournament}
                            </CardDescription>
                          </div>
                          {resultBadge && (
                            <Badge variant="secondary" className={resultBadge.className}>
                              {resultBadge.label}
                            </Badge>
                          )}
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="flex items-center justify-between mb-4">
                          <div className="text-center flex-1">
                            <p className="text-sm text-muted-foreground mb-1">Nous</p>
                            <p className="text-4xl font-bold">{match.score?.us}</p>
                          </div>
                          <div className="text-2xl font-bold text-muted-foreground px-4">-</div>
                          <div className="text-center flex-1">
                            <p className="text-sm text-muted-foreground mb-1">{match.opponent}</p>
                            <p className="text-4xl font-bold">{match.score?.them}</p>
                          </div>
                        </div>
                        <div className="grid gap-3 sm:grid-cols-3 pt-4 border-t">
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Calendar className="h-4 w-4" />
                            {new Date(match.date).toLocaleDateString("fr-FR")}
                          </div>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Target className="h-4 w-4" />
                            {match.time}
                          </div>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <MapPin className="h-4 w-4" />
                            {match.stadium}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                )
              })}
            </TabsContent>
          </Tabs>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  )
}

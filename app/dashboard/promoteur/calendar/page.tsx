"use client"

import { useState } from "react"
import { ProtectedRoute } from "@/components/auth/protected-route"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { mockMatches, mockTournaments } from "@/lib/mock-data/promoteur-data"
import { CalendarIcon, ChevronLeft, ChevronRight, Plus } from "lucide-react"
import { motion } from "framer-motion"

export default function CalendarPage() {
  const [selectedTournament, setSelectedTournament] = useState("all")
  const [currentDate, setCurrentDate] = useState(new Date())

  const filteredMatches = mockMatches.filter((match) => {
    if (selectedTournament === "all") return true
    return match.tournament === selectedTournament
  })

  const groupedMatches = filteredMatches.reduce(
    (acc, match) => {
      const date = match.date
      if (!acc[date]) acc[date] = []
      acc[date].push(match)
      return acc
    },
    {} as Record<string, typeof mockMatches>,
  )

  const sortedDates = Object.keys(groupedMatches).sort()

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      scheduled: "bg-blue-500/10 text-blue-500 border-blue-500/20",
      live: "bg-green-500/10 text-green-500 border-green-500/20",
      completed: "bg-gray-500/10 text-gray-500 border-gray-500/20",
    }
    return colors[status] || colors.scheduled
  }

  return (
    <ProtectedRoute allowedRoles={["PROMOTEUR"]}>
      <DashboardLayout role="promoteur">
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">Calendrier des matchs</h1>
              <p className="text-muted-foreground">Planifiez et gérez vos matchs</p>
            </div>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Ajouter un match
            </Button>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Select value={selectedTournament} onValueChange={setSelectedTournament}>
              <SelectTrigger className="w-full sm:w-[280px]">
                <SelectValue placeholder="Sélectionner un tournoi" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tous les tournois</SelectItem>
                {mockTournaments.map((tournament) => (
                  <SelectItem key={tournament.id} value={tournament.name}>
                    {tournament.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <div className="flex items-center gap-2 ml-auto">
              <Button
                variant="outline"
                size="icon"
                onClick={() => {
                  const newDate = new Date(currentDate)
                  newDate.setMonth(newDate.getMonth() - 1)
                  setCurrentDate(newDate)
                }}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <div className="px-4 py-2 border rounded-md min-w-[140px] text-center">
                {currentDate.toLocaleDateString("fr-FR", { month: "long", year: "numeric" })}
              </div>
              <Button
                variant="outline"
                size="icon"
                onClick={() => {
                  const newDate = new Date(currentDate)
                  newDate.setMonth(newDate.getMonth() + 1)
                  setCurrentDate(newDate)
                }}
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="space-y-6">
            {sortedDates.length > 0 ? (
              sortedDates.map((date, index) => (
                <motion.div
                  key={date}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card>
                    <CardHeader>
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-primary/10">
                          <CalendarIcon className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <CardTitle>
                            {new Date(date).toLocaleDateString("fr-FR", {
                              weekday: "long",
                              day: "numeric",
                              month: "long",
                              year: "numeric",
                            })}
                          </CardTitle>
                          <CardDescription>{groupedMatches[date].length} match(s)</CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {groupedMatches[date].map((match) => (
                          <div
                            key={match.id}
                            className="flex items-center justify-between p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors"
                          >
                            <div className="flex-1">
                              <div className="flex items-center gap-3 mb-2">
                                <Badge variant="outline" className={getStatusColor(match.status)}>
                                  {match.status === "scheduled"
                                    ? "Programmé"
                                    : match.status === "live"
                                      ? "En direct"
                                      : "Terminé"}
                                </Badge>
                                <span className="text-sm text-muted-foreground">{match.time}</span>
                              </div>
                              <div className="flex items-center gap-3">
                                <span className="font-medium">{match.homeTeam}</span>
                                {match.score ? (
                                  <span className="text-lg font-bold">
                                    {match.score.home} - {match.score.away}
                                  </span>
                                ) : (
                                  <span className="text-muted-foreground">vs</span>
                                )}
                                <span className="font-medium">{match.awayTeam}</span>
                              </div>
                              <p className="text-sm text-muted-foreground mt-1">{match.stadium}</p>
                            </div>
                            <Button variant="outline" size="sm">
                              Gérer
                            </Button>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))
            ) : (
              <Card>
                <CardContent className="flex flex-col items-center justify-center py-12">
                  <CalendarIcon className="h-12 w-12 text-muted-foreground mb-4" />
                  <p className="text-lg font-medium mb-2">Aucun match programmé</p>
                  <p className="text-sm text-muted-foreground mb-4">
                    Commencez par ajouter des matchs à votre calendrier
                  </p>
                  <Button>
                    <Plus className="mr-2 h-4 w-4" />
                    Ajouter un match
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  )
}

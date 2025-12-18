"use client"

import { ProtectedRoute } from "@/components/auth/protected-route"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { mockTournaments } from "@/lib/mock-data/promoteur-data"
import { Line, Bar, Doughnut } from "react-chartjs-2"
import { Trophy, Users, Target, TrendingUp } from "lucide-react"
import { motion } from "framer-motion"
import { useState } from "react"

const matchesData = {
  labels: ["Sem 1", "Sem 2", "Sem 3", "Sem 4"],
  datasets: [
    {
      label: "Matchs joués",
      data: [8, 12, 15, 10],
      borderColor: "rgb(59, 130, 246)",
      backgroundColor: "rgba(59, 130, 246, 0.1)",
      fill: true,
      tension: 0.4,
    },
  ],
}

const goalsData = {
  labels: ["Équipe A", "Équipe B", "Équipe C", "Équipe D", "Équipe E"],
  datasets: [
    {
      label: "Buts marqués",
      data: [24, 19, 16, 14, 12],
      backgroundColor: "rgba(34, 197, 94, 0.8)",
      borderRadius: 8,
    },
  ],
}

const attendanceData = {
  labels: ["0-50", "51-100", "101-150", "151-200", "200+"],
  datasets: [
    {
      data: [5, 12, 18, 8, 2],
      backgroundColor: [
        "rgba(239, 68, 68, 0.8)",
        "rgba(251, 146, 60, 0.8)",
        "rgba(234, 179, 8, 0.8)",
        "rgba(34, 197, 94, 0.8)",
        "rgba(59, 130, 246, 0.8)",
      ],
      borderWidth: 0,
    },
  ],
}

export default function StatisticsPage() {
  const [selectedTournament, setSelectedTournament] = useState(mockTournaments[0]?.name || "")

  return (
    <ProtectedRoute allowedRoles={["PROMOTEUR"]}>
      <DashboardLayout role="promoteur">
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold">Statistiques</h1>
            <p className="text-muted-foreground">Analyses détaillées de vos tournois</p>
          </div>

          <Select value={selectedTournament} onValueChange={setSelectedTournament}>
            <SelectTrigger className="w-full sm:w-[280px]">
              <SelectValue placeholder="Sélectionner un tournoi" />
            </SelectTrigger>
            <SelectContent>
              {mockTournaments.map((tournament) => (
                <SelectItem key={tournament.id} value={tournament.name}>
                  {tournament.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Matchs joués</CardTitle>
                  <Trophy className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">45</div>
                  <p className="text-xs text-muted-foreground mt-1">Sur 48 programmés</p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Buts marqués</CardTitle>
                  <Target className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">127</div>
                  <p className="text-xs text-muted-foreground mt-1">Moyenne: 2.8 par match</p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Spectateurs</CardTitle>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">6,842</div>
                  <p className="text-xs text-muted-foreground mt-1">Moyenne: 152 par match</p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Taux de complétion</CardTitle>
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">93.8%</div>
                  <p className="text-xs text-muted-foreground mt-1">Matchs terminés</p>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          <Tabs defaultValue="matches" className="space-y-4">
            <TabsList>
              <TabsTrigger value="matches">Matchs</TabsTrigger>
              <TabsTrigger value="teams">Équipes</TabsTrigger>
              <TabsTrigger value="attendance">Affluence</TabsTrigger>
            </TabsList>

            <TabsContent value="matches" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Évolution des matchs</CardTitle>
                  <CardDescription>Nombre de matchs joués par semaine</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[300px]">
                    <Line
                      data={matchesData}
                      options={{
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: { legend: { display: false } },
                      }}
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="teams" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Meilleures attaques</CardTitle>
                  <CardDescription>Top 5 des équipes avec le plus de buts</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[300px]">
                    <Bar
                      data={goalsData}
                      options={{
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: { legend: { display: false } },
                      }}
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="attendance" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Distribution de l'affluence</CardTitle>
                  <CardDescription>Nombre de spectateurs par match</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[300px] flex items-center justify-center">
                    <Doughnut
                      data={attendanceData}
                      options={{
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: {
                          legend: {
                            position: "bottom",
                          },
                        },
                      }}
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  )
}

"use client"

import { useState } from "react"
import { ProtectedRoute } from "@/components/auth/protected-route"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { mockTournaments } from "@/lib/mock-data/promoteur-data"
import { Ticket, DollarSign, Users, TrendingUp, Download, Settings } from "lucide-react"
import { motion } from "framer-motion"

const ticketCategories = [
  { name: "Standard", price: 2000, sold: 145, total: 200, revenue: 290000 },
  { name: "VIP", price: 5000, sold: 28, total: 50, revenue: 140000 },
  { name: "Tribune Nord", price: 1500, sold: 89, total: 150, revenue: 133500 },
  { name: "Tribune Sud", price: 1500, sold: 76, total: 150, revenue: 114000 },
]

const recentSales = [
  { id: "1", buyer: "Kofi Mensah", category: "VIP", quantity: 2, amount: 10000, date: "2024-01-20T14:30:00Z" },
  { id: "2", buyer: "Amina Diallo", category: "Standard", quantity: 4, amount: 8000, date: "2024-01-20T13:15:00Z" },
  {
    id: "3",
    buyer: "Chukwudi Okafor",
    category: "Tribune Nord",
    quantity: 3,
    amount: 4500,
    date: "2024-01-20T11:45:00Z",
  },
]

export default function TicketsPage() {
  const [selectedTournament, setSelectedTournament] = useState(mockTournaments[0]?.name || "")

  const totalSold = ticketCategories.reduce((sum, cat) => sum + cat.sold, 0)
  const totalCapacity = ticketCategories.reduce((sum, cat) => sum + cat.total, 0)
  const totalRevenue = ticketCategories.reduce((sum, cat) => sum + cat.revenue, 0)
  const fillRate = ((totalSold / totalCapacity) * 100).toFixed(1)

  return (
    <ProtectedRoute allowedRoles={["PROMOTEUR"]}>
      <DashboardLayout role="promoteur">
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">Billetterie</h1>
              <p className="text-muted-foreground">Gérez les ventes de billets</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline">
                <Download className="mr-2 h-4 w-4" />
                Exporter
              </Button>
              <Button>
                <Settings className="mr-2 h-4 w-4" />
                Configurer
              </Button>
            </div>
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
                  <CardTitle className="text-sm font-medium">Billets vendus</CardTitle>
                  <Ticket className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{totalSold}</div>
                  <p className="text-xs text-muted-foreground mt-1">sur {totalCapacity} disponibles</p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Revenus</CardTitle>
                  <DollarSign className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{(totalRevenue / 1000).toFixed(0)}K FCFA</div>
                  <p className="text-xs text-muted-foreground mt-1">Billetterie totale</p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Taux de remplissage</CardTitle>
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{fillRate}%</div>
                  <p className="text-xs text-muted-foreground mt-1">Capacité utilisée</p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Prix moyen</CardTitle>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{(totalRevenue / totalSold).toFixed(0)} FCFA</div>
                  <p className="text-xs text-muted-foreground mt-1">Par billet</p>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          <Tabs defaultValue="categories" className="space-y-4">
            <TabsList>
              <TabsTrigger value="categories">Catégories</TabsTrigger>
              <TabsTrigger value="sales">Ventes récentes</TabsTrigger>
              <TabsTrigger value="analytics">Analyses</TabsTrigger>
            </TabsList>

            <TabsContent value="categories" className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                {ticketCategories.map((category, index) => (
                  <motion.div
                    key={category.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card>
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <CardTitle>{category.name}</CardTitle>
                          <Badge variant="secondary">{category.price.toLocaleString()} FCFA</Badge>
                        </div>
                        <CardDescription>
                          {category.sold} / {category.total} vendus
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-muted-foreground">Progression</span>
                            <span className="font-medium">{((category.sold / category.total) * 100).toFixed(0)}%</span>
                          </div>
                          <div className="h-2 bg-muted rounded-full overflow-hidden">
                            <div
                              className="h-full bg-primary transition-all"
                              style={{ width: `${(category.sold / category.total) * 100}%` }}
                            />
                          </div>
                        </div>
                        <div className="flex items-center justify-between pt-2 border-t">
                          <span className="text-sm text-muted-foreground">Revenus</span>
                          <span className="font-semibold">{(category.revenue / 1000).toFixed(0)}K FCFA</span>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="sales" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Ventes récentes</CardTitle>
                  <CardDescription>Dernières transactions de billetterie</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {recentSales.map((sale) => (
                      <div
                        key={sale.id}
                        className="flex items-center justify-between p-4 rounded-lg border border-border"
                      >
                        <div>
                          <p className="font-medium">{sale.buyer}</p>
                          <p className="text-sm text-muted-foreground">
                            {sale.quantity}x {sale.category}
                          </p>
                          <p className="text-xs text-muted-foreground mt-1">
                            {new Date(sale.date).toLocaleString("fr-FR")}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold">{sale.amount.toLocaleString()} FCFA</p>
                          <Badge variant="secondary" className="bg-green-500/10 text-green-500 mt-1">
                            Payé
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="analytics" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Analyses de vente</CardTitle>
                  <CardDescription>Statistiques détaillées</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 rounded-lg bg-muted">
                      <span className="text-sm font-medium">Catégorie la plus vendue</span>
                      <span className="font-semibold">Standard</span>
                    </div>
                    <div className="flex items-center justify-between p-4 rounded-lg bg-muted">
                      <span className="text-sm font-medium">Revenu moyen par transaction</span>
                      <span className="font-semibold">7,500 FCFA</span>
                    </div>
                    <div className="flex items-center justify-between p-4 rounded-lg bg-muted">
                      <span className="text-sm font-medium">Heure de pointe des ventes</span>
                      <span className="font-semibold">14h - 16h</span>
                    </div>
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

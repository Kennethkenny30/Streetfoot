"use client"

import { ProtectedRoute } from "@/components/auth/protected-route"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { DollarSign, TrendingUp, CreditCard, Download, ArrowUpRight, ArrowDownRight } from "lucide-react"
import { motion } from "framer-motion"

const transactions = [
  {
    id: "1",
    type: "subscription",
    promoter: "Amina Diallo",
    amount: 25000,
    status: "completed",
    date: "2024-01-20T10:30:00Z",
  },
  {
    id: "2",
    type: "ticket",
    user: "Chukwudi Okafor",
    amount: 5000,
    status: "completed",
    date: "2024-01-20T09:15:00Z",
  },
  {
    id: "3",
    type: "subscription",
    promoter: "Kwame Adebayo",
    amount: 50000,
    status: "pending",
    date: "2024-01-19T16:45:00Z",
  },
  {
    id: "4",
    type: "refund",
    user: "Yao Kouassi",
    amount: -3000,
    status: "completed",
    date: "2024-01-19T14:20:00Z",
  },
]

const subscriptionPlans = [
  { name: "Basique", active: 45, revenue: 0, color: "text-gray-500" },
  { name: "Standard", active: 28, revenue: 700000, color: "text-blue-500" },
  { name: "Premium", active: 12, revenue: 600000, color: "text-purple-500" },
]

export default function FinancesPage() {
  return (
    <ProtectedRoute allowedRoles={["ADMIN_SITE"]}>
      <DashboardLayout role="admin">
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">Gestion financière</h1>
              <p className="text-muted-foreground">Suivi des revenus et transactions</p>
            </div>
            <Button>
              <Download className="mr-2 h-4 w-4" />
              Exporter
            </Button>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Revenus totaux</CardTitle>
                  <DollarSign className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">45.7M FCFA</div>
                  <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                    <ArrowUpRight className="h-3 w-3 text-green-500" />
                    <span className="text-green-500">+12.5%</span> ce mois
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Abonnements</CardTitle>
                  <CreditCard className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">1.3M FCFA</div>
                  <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                    <ArrowUpRight className="h-3 w-3 text-green-500" />
                    <span className="text-green-500">+8.2%</span> ce mois
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Billetterie</CardTitle>
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">3.8M FCFA</div>
                  <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                    <ArrowUpRight className="h-3 w-3 text-green-500" />
                    <span className="text-green-500">+23.1%</span> ce mois
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Streaming</CardTitle>
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">2.6M FCFA</div>
                  <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                    <ArrowDownRight className="h-3 w-3 text-red-500" />
                    <span className="text-red-500">-3.4%</span> ce mois
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          <Tabs defaultValue="transactions" className="space-y-4">
            <TabsList>
              <TabsTrigger value="transactions">Transactions</TabsTrigger>
              <TabsTrigger value="subscriptions">Abonnements</TabsTrigger>
              <TabsTrigger value="payouts">Versements</TabsTrigger>
            </TabsList>

            <TabsContent value="transactions" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Transactions récentes</CardTitle>
                  <CardDescription>Historique des paiements et remboursements</CardDescription>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Type</TableHead>
                        <TableHead>Utilisateur</TableHead>
                        <TableHead>Montant</TableHead>
                        <TableHead>Statut</TableHead>
                        <TableHead>Date</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {transactions.map((transaction) => (
                        <TableRow key={transaction.id}>
                          <TableCell className="font-medium capitalize">{transaction.type}</TableCell>
                          <TableCell>{"promoter" in transaction ? transaction.promoter : transaction.user}</TableCell>
                          <TableCell className={transaction.amount < 0 ? "text-red-500" : "text-green-500"}>
                            {transaction.amount > 0 ? "+" : ""}
                            {transaction.amount.toLocaleString()} FCFA
                          </TableCell>
                          <TableCell>
                            <Badge
                              variant="secondary"
                              className={
                                transaction.status === "completed"
                                  ? "bg-green-500/10 text-green-500"
                                  : "bg-yellow-500/10 text-yellow-500"
                              }
                            >
                              {transaction.status}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-muted-foreground">
                            {new Date(transaction.date).toLocaleString("fr-FR")}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="subscriptions" className="space-y-4">
              <div className="grid gap-4 md:grid-cols-3">
                {subscriptionPlans.map((plan, index) => (
                  <motion.div
                    key={plan.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card>
                      <CardHeader>
                        <CardTitle className={plan.color}>{plan.name}</CardTitle>
                        <CardDescription>{plan.active} abonnés actifs</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">
                          {plan.revenue > 0 ? `${(plan.revenue / 1000).toFixed(0)}K FCFA` : "Gratuit"}
                        </div>
                        <p className="text-xs text-muted-foreground mt-1">Revenus mensuels</p>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="payouts" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Versements aux promoteurs</CardTitle>
                  <CardDescription>Paiements effectués aux organisateurs de tournois</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-12 text-muted-foreground">Aucun versement en attente</div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  )
}

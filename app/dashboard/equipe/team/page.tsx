"use client"

import { ProtectedRoute } from "@/components/auth/protected-route"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { mockTeamPlayers, mockTeamInfo } from "@/lib/mock-data/equipe-data"
import { UserPlus, Target, UsersIcon } from "lucide-react"
import { motion } from "framer-motion"

export default function TeamPage() {
  return (
    <ProtectedRoute allowedRoles={["EQUIPE"]}>
      <DashboardLayout role="equipe">
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">Effectif de l'équipe</h1>
              <p className="text-muted-foreground">{mockTeamInfo.players} joueurs actifs</p>
            </div>
            <Button>
              <UserPlus className="mr-2 h-4 w-4" />
              Ajouter un joueur
            </Button>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Buts totaux</CardTitle>
                  <Target className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{mockTeamPlayers.reduce((sum, p) => sum + p.goals, 0)}</div>
                  <p className="text-xs text-muted-foreground mt-1">Cette saison</p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Passes décisives</CardTitle>
                  <UsersIcon className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{mockTeamPlayers.reduce((sum, p) => sum + p.assists, 0)}</div>
                  <p className="text-xs text-muted-foreground mt-1">Cette saison</p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Cartons</CardTitle>
                  <div className="flex gap-1">
                    <div className="w-3 h-4 bg-yellow-500 rounded-sm" />
                    <div className="w-3 h-4 bg-red-500 rounded-sm" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {mockTeamPlayers.reduce((sum, p) => sum + p.yellowCards + p.redCards, 0)}
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    {mockTeamPlayers.reduce((sum, p) => sum + p.yellowCards, 0)} jaunes,{" "}
                    {mockTeamPlayers.reduce((sum, p) => sum + p.redCards, 0)} rouges
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="border rounded-lg">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Joueur</TableHead>
                  <TableHead>Position</TableHead>
                  <TableHead className="text-center">N°</TableHead>
                  <TableHead className="text-center">Buts</TableHead>
                  <TableHead className="text-center">Passes</TableHead>
                  <TableHead className="text-center">Cartons</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockTeamPlayers.map((player) => (
                  <TableRow key={player.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar>
                          <AvatarImage src={player.avatar || "/placeholder.svg"} />
                          <AvatarFallback>{player.name[0]}</AvatarFallback>
                        </Avatar>
                        <span className="font-medium">{player.name}</span>
                      </div>
                    </TableCell>
                    <TableCell>{player.position}</TableCell>
                    <TableCell className="text-center">
                      <Badge variant="outline">{player.number}</Badge>
                    </TableCell>
                    <TableCell className="text-center font-semibold">{player.goals}</TableCell>
                    <TableCell className="text-center font-semibold">{player.assists}</TableCell>
                    <TableCell className="text-center">
                      <div className="flex items-center justify-center gap-2">
                        {player.yellowCards > 0 && (
                          <Badge variant="secondary" className="bg-yellow-500/10 text-yellow-500">
                            {player.yellowCards}
                          </Badge>
                        )}
                        {player.redCards > 0 && (
                          <Badge variant="secondary" className="bg-red-500/10 text-red-500">
                            {player.redCards}
                          </Badge>
                        )}
                        {player.yellowCards === 0 && player.redCards === 0 && (
                          <span className="text-muted-foreground">-</span>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </motion.div>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  )
}

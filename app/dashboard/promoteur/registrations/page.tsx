"use client"

import { useState } from "react"
import { ProtectedRoute } from "@/components/auth/protected-route"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { mockRegistrations, type TeamRegistration } from "@/lib/mock-data/promoteur-data"
import { Search, Check, X, Eye, Mail, Phone } from "lucide-react"
import { motion } from "framer-motion"

export default function RegistrationsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [selectedRegistration, setSelectedRegistration] = useState<TeamRegistration | null>(null)
  const [dialogOpen, setDialogOpen] = useState(false)

  const filteredRegistrations = mockRegistrations.filter((registration) => {
    const matchesSearch =
      registration.teamName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      registration.captain.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === "all" || registration.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const getStatusBadge = (status: string) => {
    const variants: Record<string, string> = {
      pending: "bg-yellow-500/10 text-yellow-500",
      approved: "bg-green-500/10 text-green-500",
      rejected: "bg-red-500/10 text-red-500",
    }
    const labels: Record<string, string> = {
      pending: "En attente",
      approved: "Approuvée",
      rejected: "Refusée",
    }
    return { className: variants[status], label: labels[status] }
  }

  const handleViewDetails = (registration: TeamRegistration) => {
    setSelectedRegistration(registration)
    setDialogOpen(true)
  }

  return (
    <ProtectedRoute allowedRoles={["PROMOTEUR"]}>
      <DashboardLayout role="promoteur">
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold">Inscriptions des équipes</h1>
            <p className="text-muted-foreground">Gérez les demandes d'inscription aux tournois</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Rechercher une équipe..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue placeholder="Statut" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tous les statuts</SelectItem>
                <SelectItem value="pending">En attente</SelectItem>
                <SelectItem value="approved">Approuvée</SelectItem>
                <SelectItem value="rejected">Refusée</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="border rounded-lg">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Équipe</TableHead>
                  <TableHead>Capitaine</TableHead>
                  <TableHead>Tournoi</TableHead>
                  <TableHead>Joueurs</TableHead>
                  <TableHead>Statut</TableHead>
                  <TableHead>Paiement</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredRegistrations.map((registration) => {
                  const statusBadge = getStatusBadge(registration.status)
                  return (
                    <TableRow key={registration.id}>
                      <TableCell className="font-medium">{registration.teamName}</TableCell>
                      <TableCell>{registration.captain}</TableCell>
                      <TableCell className="text-muted-foreground">{registration.tournament}</TableCell>
                      <TableCell>{registration.playersCount}</TableCell>
                      <TableCell>
                        <Badge variant="secondary" className={statusBadge.className}>
                          {statusBadge.label}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant="secondary"
                          className={
                            registration.paymentStatus === "paid"
                              ? "bg-green-500/10 text-green-500"
                              : "bg-yellow-500/10 text-yellow-500"
                          }
                        >
                          {registration.paymentStatus === "paid" ? "Payé" : "En attente"}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button variant="ghost" size="icon" onClick={() => handleViewDetails(registration)}>
                            <Eye className="h-4 w-4" />
                          </Button>
                          {registration.status === "pending" && (
                            <>
                              <Button variant="ghost" size="icon" className="text-green-500">
                                <Check className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="icon" className="text-red-500">
                                <X className="h-4 w-4" />
                              </Button>
                            </>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </motion.div>
        </div>

        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Détails de l'inscription</DialogTitle>
              <DialogDescription>Informations complètes de l'équipe</DialogDescription>
            </DialogHeader>
            {selectedRegistration && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold mb-2">{selectedRegistration.teamName}</h3>
                  <p className="text-sm text-muted-foreground">{selectedRegistration.tournament}</p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1">
                    <p className="text-sm font-medium">Capitaine</p>
                    <p className="text-sm text-muted-foreground">{selectedRegistration.captain}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-medium">Nombre de joueurs</p>
                    <p className="text-sm text-muted-foreground">{selectedRegistration.playersCount}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-medium flex items-center gap-2">
                      <Mail className="h-4 w-4" />
                      Email
                    </p>
                    <p className="text-sm text-muted-foreground">{selectedRegistration.email}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-medium flex items-center gap-2">
                      <Phone className="h-4 w-4" />
                      Téléphone
                    </p>
                    <p className="text-sm text-muted-foreground">{selectedRegistration.phone}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-medium">Date de soumission</p>
                    <p className="text-sm text-muted-foreground">
                      {new Date(selectedRegistration.submittedAt).toLocaleString("fr-FR")}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-medium">Statut du paiement</p>
                    <Badge
                      variant="secondary"
                      className={
                        selectedRegistration.paymentStatus === "paid"
                          ? "bg-green-500/10 text-green-500"
                          : "bg-yellow-500/10 text-yellow-500"
                      }
                    >
                      {selectedRegistration.paymentStatus === "paid" ? "Payé" : "En attente"}
                    </Badge>
                  </div>
                </div>
              </div>
            )}
            <DialogFooter>
              {selectedRegistration?.status === "pending" && (
                <>
                  <Button variant="outline" onClick={() => setDialogOpen(false)}>
                    <X className="mr-2 h-4 w-4" />
                    Refuser
                  </Button>
                  <Button onClick={() => setDialogOpen(false)}>
                    <Check className="mr-2 h-4 w-4" />
                    Approuver
                  </Button>
                </>
              )}
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </DashboardLayout>
    </ProtectedRoute>
  )
}

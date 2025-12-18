"use client"

import { useState } from "react"
import { ProtectedRoute } from "@/components/auth/protected-route"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { mockPendingPromoters, type PendingPromoter } from "@/lib/mock-data/admin-data"
import { Check, X, Eye, FileText, Phone, Mail, MapPin } from "lucide-react"
import { motion } from "framer-motion"

export default function PromotersPage() {
  const [selectedPromoter, setSelectedPromoter] = useState<PendingPromoter | null>(null)
  const [dialogOpen, setDialogOpen] = useState(false)

  const handleViewDetails = (promoter: PendingPromoter) => {
    setSelectedPromoter(promoter)
    setDialogOpen(true)
  }

  const handleApprove = (id: string) => {
    console.log("[v0] Approving promoter:", id)
    // Handle approval logic
  }

  const handleReject = (id: string) => {
    console.log("[v0] Rejecting promoter:", id)
    // Handle rejection logic
  }

  return (
    <ProtectedRoute allowedRoles={["ADMIN_SITE"]}>
      <DashboardLayout role="admin">
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold">Validation des promoteurs</h1>
            <p className="text-muted-foreground">Examiner et valider les demandes de compte promoteur</p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {mockPendingPromoters.map((promoter, index) => (
              <motion.div
                key={promoter.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-12 w-12">
                          <AvatarFallback>
                            {promoter.firstName[0]}
                            {promoter.lastName[0]}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <CardTitle className="text-lg">
                            {promoter.firstName} {promoter.lastName}
                          </CardTitle>
                          <CardDescription className="text-xs">
                            {new Date(promoter.requestedAt).toLocaleDateString("fr-FR")}
                          </CardDescription>
                        </div>
                      </div>
                      <Badge variant="secondary" className="bg-yellow-500/10 text-yellow-500">
                        En attente
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Mail className="h-4 w-4" />
                        {promoter.email}
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Phone className="h-4 w-4" />
                        {promoter.phone}
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <MapPin className="h-4 w-4" />
                        {promoter.city}, {promoter.country}
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <FileText className="h-4 w-4" />
                        {promoter.documents.businessLicense ? "2" : "1"} document(s)
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1 bg-transparent"
                        onClick={() => handleViewDetails(promoter)}
                      >
                        <Eye className="mr-2 h-4 w-4" />
                        Détails
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="text-green-500 hover:text-green-600 bg-transparent"
                        onClick={() => handleApprove(promoter.id)}
                      >
                        <Check className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="text-red-500 hover:text-red-600 bg-transparent"
                        onClick={() => handleReject(promoter.id)}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Détails de la demande</DialogTitle>
              <DialogDescription>Examinez les informations du promoteur avant validation</DialogDescription>
            </DialogHeader>
            {selectedPromoter && (
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <Avatar className="h-16 w-16">
                    <AvatarFallback className="text-lg">
                      {selectedPromoter.firstName[0]}
                      {selectedPromoter.lastName[0]}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="text-xl font-semibold">
                      {selectedPromoter.firstName} {selectedPromoter.lastName}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Demande soumise le {new Date(selectedPromoter.requestedAt).toLocaleDateString("fr-FR")}
                    </p>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1">
                    <p className="text-sm font-medium">Email</p>
                    <p className="text-sm text-muted-foreground">{selectedPromoter.email}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-medium">Téléphone</p>
                    <p className="text-sm text-muted-foreground">{selectedPromoter.phone}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-medium">Ville</p>
                    <p className="text-sm text-muted-foreground">{selectedPromoter.city}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-medium">Pays</p>
                    <p className="text-sm text-muted-foreground">{selectedPromoter.country}</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-sm font-medium">Documents fournis</p>
                  <div className="space-y-2">
                    <Button variant="outline" className="w-full justify-start bg-transparent" asChild>
                      <a href={selectedPromoter.documents.idCard} target="_blank" rel="noreferrer">
                        <FileText className="mr-2 h-4 w-4" />
                        Carte d'identité
                      </a>
                    </Button>
                    {selectedPromoter.documents.businessLicense && (
                      <Button variant="outline" className="w-full justify-start bg-transparent" asChild>
                        <a href={selectedPromoter.documents.businessLicense} target="_blank" rel="noreferrer">
                          <FileText className="mr-2 h-4 w-4" />
                          Licence commerciale
                        </a>
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            )}
            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => {
                  if (selectedPromoter) handleReject(selectedPromoter.id)
                  setDialogOpen(false)
                }}
              >
                <X className="mr-2 h-4 w-4" />
                Refuser
              </Button>
              <Button
                onClick={() => {
                  if (selectedPromoter) handleApprove(selectedPromoter.id)
                  setDialogOpen(false)
                }}
              >
                <Check className="mr-2 h-4 w-4" />
                Approuver
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </DashboardLayout>
    </ProtectedRoute>
  )
}

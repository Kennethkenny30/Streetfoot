"use client"

import { ProtectedRoute } from "@/components/auth/protected-route"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { Save, AlertTriangle } from "lucide-react"
import { motion } from "framer-motion"

export default function SettingsPage() {
  return (
    <ProtectedRoute allowedRoles={["ADMIN_SITE"]}>
      <DashboardLayout role="admin">
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold">Paramètres système</h1>
            <p className="text-muted-foreground">Configuration globale de la plateforme</p>
          </div>

          <Tabs defaultValue="general" className="space-y-4">
            <TabsList>
              <TabsTrigger value="general">Général</TabsTrigger>
              <TabsTrigger value="payments">Paiements</TabsTrigger>
              <TabsTrigger value="notifications">Notifications</TabsTrigger>
              <TabsTrigger value="security">Sécurité</TabsTrigger>
            </TabsList>

            <TabsContent value="general" className="space-y-4">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <Card>
                  <CardHeader>
                    <CardTitle>Informations de la plateforme</CardTitle>
                    <CardDescription>Paramètres généraux du système</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="platform-name">Nom de la plateforme</Label>
                      <Input id="platform-name" defaultValue="Petit Camps Manager" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="support-email">Email de support</Label>
                      <Input id="support-email" type="email" defaultValue="support@petitcamps.com" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="max-tournaments">Nombre max de tournois simultanés</Label>
                      <Input id="max-tournaments" type="number" defaultValue="50" />
                    </div>
                    <Separator />
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Inscriptions ouvertes</Label>
                        <p className="text-sm text-muted-foreground">Autoriser les nouvelles inscriptions</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Mode maintenance</Label>
                        <p className="text-sm text-muted-foreground">Désactiver temporairement la plateforme</p>
                      </div>
                      <Switch />
                    </div>
                    <Button className="w-full">
                      <Save className="mr-2 h-4 w-4" />
                      Enregistrer les modifications
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            </TabsContent>

            <TabsContent value="payments" className="space-y-4">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <Card>
                  <CardHeader>
                    <CardTitle>Configuration des paiements</CardTitle>
                    <CardDescription>Paramètres de facturation et commissions</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="commission-tickets">Commission billetterie (%)</Label>
                      <Input id="commission-tickets" type="number" defaultValue="5" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="commission-streaming">Commission streaming (%)</Label>
                      <Input id="commission-streaming" type="number" defaultValue="15" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="subscription-basic">Prix abonnement Standard (FCFA)</Label>
                      <Input id="subscription-basic" type="number" defaultValue="25000" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="subscription-premium">Prix abonnement Premium (FCFA)</Label>
                      <Input id="subscription-premium" type="number" defaultValue="50000" />
                    </div>
                    <Separator />
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Paiements Mobile Money</Label>
                        <p className="text-sm text-muted-foreground">Activer les paiements mobiles</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    <Button className="w-full">
                      <Save className="mr-2 h-4 w-4" />
                      Enregistrer les modifications
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            </TabsContent>

            <TabsContent value="notifications" className="space-y-4">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <Card>
                  <CardHeader>
                    <CardTitle>Notifications système</CardTitle>
                    <CardDescription>Gérer les notifications automatiques</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Notifications email</Label>
                        <p className="text-sm text-muted-foreground">Envoyer des emails aux utilisateurs</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Notifications push</Label>
                        <p className="text-sm text-muted-foreground">Notifications mobiles en temps réel</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Notifications SMS</Label>
                        <p className="text-sm text-muted-foreground">Alertes par SMS pour événements importants</p>
                      </div>
                      <Switch />
                    </div>
                    <Separator />
                    <div className="space-y-2">
                      <Label htmlFor="notification-frequency">Fréquence des résumés</Label>
                      <Input id="notification-frequency" defaultValue="Quotidien" />
                    </div>
                    <Button className="w-full">
                      <Save className="mr-2 h-4 w-4" />
                      Enregistrer les modifications
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            </TabsContent>

            <TabsContent value="security" className="space-y-4">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <Card>
                  <CardHeader>
                    <CardTitle>Sécurité et confidentialité</CardTitle>
                    <CardDescription>Paramètres de sécurité de la plateforme</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Authentification à deux facteurs</Label>
                        <p className="text-sm text-muted-foreground">Exiger 2FA pour les administrateurs</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Validation manuelle des promoteurs</Label>
                        <p className="text-sm text-muted-foreground">Approuver manuellement chaque demande</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="session-timeout">Délai d'expiration de session (minutes)</Label>
                      <Input id="session-timeout" type="number" defaultValue="60" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="password-min">Longueur minimale du mot de passe</Label>
                      <Input id="password-min" type="number" defaultValue="8" />
                    </div>
                    <Separator />
                    <div className="rounded-lg border border-yellow-500/50 bg-yellow-500/10 p-4">
                      <div className="flex gap-3">
                        <AlertTriangle className="h-5 w-5 text-yellow-500 flex-shrink-0 mt-0.5" />
                        <div className="space-y-1">
                          <p className="text-sm font-medium">Zone dangereuse</p>
                          <p className="text-sm text-muted-foreground">Les actions ci-dessous sont irréversibles</p>
                          <Button variant="destructive" size="sm" className="mt-2">
                            Réinitialiser toutes les données
                          </Button>
                        </div>
                      </div>
                    </div>
                    <Button className="w-full">
                      <Save className="mr-2 h-4 w-4" />
                      Enregistrer les modifications
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            </TabsContent>
          </Tabs>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  )
}

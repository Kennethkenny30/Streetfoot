"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { mockPendingPromoters } from "@/lib/mock-data/admin-data"
import { Check, X, Eye } from "lucide-react"
import Link from "next/link"

export function PendingApprovals() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Validations en attente</CardTitle>
        <CardDescription>Demandes de compte promoteur à valider</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {mockPendingPromoters.slice(0, 3).map((promoter) => (
            <div
              key={promoter.id}
              className="flex items-center justify-between p-3 rounded-lg border border-border hover:bg-muted/50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <Avatar>
                  <AvatarFallback>
                    {promoter.firstName[0]}
                    {promoter.lastName[0]}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium text-sm">
                    {promoter.firstName} {promoter.lastName}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {promoter.city}, {promoter.country}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button size="icon" variant="ghost" className="h-8 w-8">
                  <Eye className="h-4 w-4" />
                </Button>
                <Button size="icon" variant="ghost" className="h-8 w-8 text-green-500">
                  <Check className="h-4 w-4" />
                </Button>
                <Button size="icon" variant="ghost" className="h-8 w-8 text-red-500">
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
        <Button variant="outline" className="w-full mt-4 bg-transparent" asChild>
          <Link href="/dashboard/admin/promoters">Voir toutes les demandes</Link>
        </Button>
      </CardContent>
    </Card>
  )
}

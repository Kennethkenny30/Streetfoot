"use client"

import { ProtectedRoute } from "@/components/auth/protected-route"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { StatsCards } from "@/components/dashboard/admin/stats-cards"
import { RevenueChart } from "@/components/dashboard/admin/revenue-chart"
import { UserGrowthChart } from "@/components/dashboard/admin/user-growth-chart"
import { PendingApprovals } from "@/components/dashboard/admin/pending-approvals"
import { RecentActivity } from "@/components/dashboard/admin/recent-activity"

export default function AdminDashboardPage() {
  return (
    <ProtectedRoute allowedRoles={["ADMIN_SITE"]}>
      <DashboardLayout role="admin">
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold">Tableau de bord administrateur</h1>
            <p className="text-muted-foreground">Vue d'ensemble de la plateforme et gestion globale</p>
          </div>

          <StatsCards />

          <div className="grid gap-6 md:grid-cols-2">
            <RevenueChart />
            <UserGrowthChart />
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <PendingApprovals />
            <RecentActivity />
          </div>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  )
}

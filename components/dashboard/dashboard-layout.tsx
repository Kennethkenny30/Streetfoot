"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { ThemeToggle } from "@/components/theme-toggle"
import { LanguageSwitcher } from "@/components/auth/language-switcher"
import { useAuthStore } from "@/lib/stores/auth-store"
import {
  LayoutDashboard,
  Users,
  Trophy,
  Settings,
  LogOut,
  Menu,
  X,
  UserCog,
  DollarSign,
  BarChart3,
  Calendar,
  MessageSquare,
  Bell,
} from "lucide-react"
import { cn } from "@/lib/utils"

interface DashboardLayoutProps {
  children: React.ReactNode
  role: "admin" | "promoteur" | "equipe" | "utilisateur"
}

const navigationByRole = {
  admin: [
    { name: "Vue d'ensemble", href: "/dashboard/admin", icon: LayoutDashboard },
    { name: "Utilisateurs", href: "/dashboard/admin/users", icon: Users },
    { name: "Promoteurs", href: "/dashboard/admin/promoters", icon: UserCog },
    { name: "Finances", href: "/dashboard/admin/finances", icon: DollarSign },
    { name: "Statistiques", href: "/dashboard/admin/statistics", icon: BarChart3 },
    { name: "Paramètres", href: "/dashboard/admin/settings", icon: Settings },
  ],
  promoteur: [
    { name: "Vue d'ensemble", href: "/dashboard/promoteur", icon: LayoutDashboard },
    { name: "Mes tournois", href: "/dashboard/promoteur/tournaments", icon: Trophy },
    { name: "Inscriptions", href: "/dashboard/promoteur/registrations", icon: Users },
    { name: "Calendrier", href: "/dashboard/promoteur/calendar", icon: Calendar },
    { name: "Billetterie", href: "/dashboard/promoteur/tickets", icon: DollarSign },
    { name: "Statistiques", href: "/dashboard/promoteur/statistics", icon: BarChart3 },
  ],
  equipe: [
    { name: "Vue d'ensemble", href: "/dashboard/equipe", icon: LayoutDashboard },
    { name: "Mon équipe", href: "/dashboard/equipe/team", icon: Users },
    { name: "Matchs", href: "/dashboard/equipe/matches", icon: Trophy },
    { name: "Calendrier", href: "/dashboard/equipe/calendar", icon: Calendar },
    { name: "Statistiques", href: "/dashboard/equipe/statistics", icon: BarChart3 },
  ],
  utilisateur: [
    { name: "Vue d'ensemble", href: "/dashboard/utilisateur", icon: LayoutDashboard },
    { name: "Mes billets", href: "/dashboard/utilisateur/tickets", icon: DollarSign },
    { name: "Tournois suivis", href: "/dashboard/utilisateur/following", icon: Trophy },
    { name: "Social", href: "/dashboard/utilisateur/social", icon: MessageSquare },
  ],
}

export function DashboardLayout({ children, role }: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const pathname = usePathname()
  const router = useRouter()
  const { user, logout } = useAuthStore()

  const navigation = navigationByRole[role]

  const handleLogout = () => {
    logout()
    router.push("/login")
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Mobile sidebar backdrop */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 bg-black/50 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed top-0 left-0 z-50 h-full w-64 bg-card border-r border-border transition-transform duration-300 lg:translate-x-0",
          sidebarOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex h-full flex-col">
          {/* Logo */}
          <div className="flex h-16 items-center gap-2 border-b border-border px-6">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-xl">⚽</span>
            </div>
            <span className="font-bold text-lg">PCM</span>
            <Button variant="ghost" size="icon" className="ml-auto lg:hidden" onClick={() => setSidebarOpen(false)}>
              <X className="h-5 w-5" />
            </Button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 space-y-1 p-4 overflow-y-auto">
            {navigation.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground",
                  )}
                  onClick={() => setSidebarOpen(false)}
                >
                  <item.icon className="h-5 w-5" />
                  {item.name}
                </Link>
              )
            })}
          </nav>

          {/* User section */}
          <div className="border-t border-border p-4">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="w-full justify-start gap-3 px-2">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={user?.avatar || "/placeholder.svg"} />
                    <AvatarFallback>
                      {user?.firstName?.[0]}
                      {user?.lastName?.[0]}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col items-start text-sm">
                    <span className="font-medium">
                      {user?.firstName} {user?.lastName}
                    </span>
                    <span className="text-xs text-muted-foreground">{user?.email}</span>
                  </div>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>Mon compte</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <Settings className="mr-2 h-4 w-4" />
                  Paramètres
                </DropdownMenuItem>
                <DropdownMenuItem onClick={handleLogout}>
                  <LogOut className="mr-2 h-4 w-4" />
                  Déconnexion
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className="lg:pl-64">
        {/* Top bar */}
        <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 px-6">
          <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setSidebarOpen(true)}>
            <Menu className="h-5 w-5" />
          </Button>

          <div className="flex-1" />

          <LanguageSwitcher />
          <ThemeToggle />

          <Button variant="ghost" size="icon" className="relative">
            <Bell className="h-5 w-5" />
            <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-red-500" />
          </Button>
        </header>

        {/* Page content */}
        <main className="p-6">{children}</main>
      </div>
    </div>
  )
}

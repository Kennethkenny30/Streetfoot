"use client"

import type React from "react"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuthStore } from "@/lib/stores/auth-store"
import type { User } from "@/lib/mock-data/auth"

interface ProtectedRouteProps {
  children: React.ReactNode
  allowedRoles?: User["role"][]
}

export function ProtectedRoute({ children, allowedRoles }: ProtectedRouteProps) {
  const router = useRouter()
  const { user, isAuthenticated } = useAuthStore()

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login")
      return
    }

    if (allowedRoles && user && !allowedRoles.includes(user.role)) {
      // Redirect to appropriate dashboard based on role
      switch (user.role) {
        case "ADMIN_SITE":
          router.push("/dashboard/admin")
          break
        case "PROMOTEUR":
          router.push("/dashboard/promoteur")
          break
        case "EQUIPE":
          router.push("/dashboard/equipe")
          break
        case "USER":
          router.push("/dashboard/utilisateur")
          break
      }
    }
  }, [isAuthenticated, user, allowedRoles, router])

  if (!isAuthenticated || (allowedRoles && user && !allowedRoles.includes(user.role))) {
    return null
  }

  return <>{children}</>
}

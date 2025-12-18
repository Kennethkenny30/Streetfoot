"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler"
import { Menu } from "lucide-react"
import { useState } from "react"

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
      <nav className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
            <span className="text-2xl">⚽</span>
          </div>
          <span className="font-bold text-xl hidden sm:inline">Petit Camps Manager</span>
        </Link>

        <div className="hidden md:flex items-center gap-6">
          <Link href="#features" className="text-sm font-medium hover:text-primary transition-colors">
            Fonctionnalités
          </Link>
          <Link href="#pricing" className="text-sm font-medium hover:text-primary transition-colors">
            Tarifs
          </Link>
          <Link href="#how-it-works" className="text-sm font-medium hover:text-primary transition-colors">
            Comment ça marche
          </Link>
        </div>

        <div className="flex items-center gap-3">
          <AnimatedThemeToggler />
          <Link href="/login" className="hidden sm:inline">
            <Button variant="ghost" size="sm">
              Connexion
            </Button>
          </Link>
          <Link href="/register">
            <Button size="sm" className="bg-primary hover:bg-primary/90">
              Commencer
            </Button>
          </Link>
          <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </nav>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-border bg-background/95 backdrop-blur-lg">
          <div className="container mx-auto px-4 py-4 flex flex-col gap-3">
            <Link href="#features" className="text-sm font-medium hover:text-primary transition-colors py-2">
              Fonctionnalités
            </Link>
            <Link href="#pricing" className="text-sm font-medium hover:text-primary transition-colors py-2">
              Tarifs
            </Link>
            <Link href="#how-it-works" className="text-sm font-medium hover:text-primary transition-colors py-2">
              Comment ça marche
            </Link>
            <Link href="/login" className="sm:hidden">
              <Button variant="ghost" size="sm" className="w-full">
                Connexion
              </Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}

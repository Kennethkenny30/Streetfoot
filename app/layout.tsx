import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { ThemeProvider } from "@/components/theme-provider"
import { PWAInstallPrompt } from "@/components/pwa-install-prompt"
import { OfflineIndicator } from "@/components/offline-indicator"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Petit Camps Manager - Gestion de Tournois de Football",
  description: "Plateforme SaaS pour digitaliser et gérer vos compétitions de football amateur",
  generator: "v0.app",
  manifest: "/manifest.json",
  themeColor: "#1A3E8C",
  viewport: "width=device-width, initial-scale=1, maximum-scale=5",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Petit Camps Manager",
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "https://petit-camps-manager.vercel.app",
    title: "Petit Camps Manager - Gestion de Tournois de Football",
    description: "Plateforme SaaS pour digitaliser et gérer vos compétitions de football amateur",
    siteName: "Petit Camps Manager",
  },
  twitter: {
    card: "summary_large_image",
    title: "Petit Camps Manager",
    description: "Plateforme SaaS pour digitaliser et gérer vos compétitions de football amateur",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <head>
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="PCM" />
        <link rel="apple-touch-icon" href="/icon-192.jpg" />
      </head>
      <body className={`font-sans antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          {children}
          <PWAInstallPrompt />
          <OfflineIndicator />
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}

"use client"

import { Button } from "@/components/ui/button"
import { useLanguageStore } from "@/lib/stores/language-store"
import { Languages } from "lucide-react"

export function LanguageSwitcher() {
  const { language, setLanguage } = useLanguageStore()

  return (
    <Button variant="ghost" size="sm" onClick={() => setLanguage(language === "fr" ? "en" : "fr")} className="gap-2">
      <Languages className="h-4 w-4" />
      {language === "fr" ? "FR" : "EN"}
    </Button>
  )
}

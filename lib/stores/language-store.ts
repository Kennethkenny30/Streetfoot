import { create } from "zustand"
import { persist } from "zustand/middleware"
import { translations, type Language } from "@/lib/i18n/translations"

interface LanguageState {
  language: Language
  setLanguage: (lang: Language) => void
  t: (section: keyof typeof translations.en, key: string) => string
}

export const useLanguageStore = create<LanguageState>()(
  persist(
    (set, get) => ({
      language: "fr",
      setLanguage: (lang) => set({ language: lang }),
      t: (section, key) => {
        const lang = get().language
        return (translations[lang][section] as any)?.[key] || key
      },
    }),
    {
      name: "language-storage",
    },
  ),
)

export const useLanguage = useLanguageStore

import Link from "next/link"
import { InteractiveHoverButton } from "@/components/magicui/interactive-hover-button"

export function CTASection() {
  return (
    <section className="py-16 sm:py-24 md:py-32 relative overflow-hidden">
      <div
        className="absolute inset-0 z-0 bg-cover bg-center blur-sm"
        style={{
          backgroundImage:
            "url('https://hebbkx1anhila5yf.public.blob.vercel-storage.com/soccer1-ui8geGNXX9YGM7ERV0FlwqR9wjNBqk.jpg')",
        }}
      />
      {/* Dark overlay for text readability */}
      <div className="absolute inset-0 bg-black/50 z-1" />

      <div className="container mx-auto px-3 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-6xl mx-auto text-center text-white">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6 text-balance">
            Prêt à révolutionner vos tournois ?
          </h2>
          <p className="text-base sm:text-lg md:text-xl mb-6 sm:mb-8 opacity-90 text-pretty max-w-2xl mx-auto">
            Rejoignez des centaines d'organisateurs qui ont déjà digitalisé leurs compétitions
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            <Link href="/register" className="w-full sm:w-auto">
              <InteractiveHoverButton
                text="Mon compte gratuit"
                className="w-full sm:w-auto text-xs sm:text-base"
              />
            </Link>
            <Link href="#pricing" className="w-full sm:w-auto">
              <InteractiveHoverButton
                text="Voir les tarifs"
                className="w-full sm:w-auto text-xs sm:text-base dark:text-white"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

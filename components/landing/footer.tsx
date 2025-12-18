"use client"

export function Footer() {
  return (
    <footer className="relative z-10 mt-8 w-full overflow-hidden pt-16 pb-8">
      <style jsx global>{`
        .glass {
          backdrop-filter: blur(3px) saturate(180%);
          background: radial-gradient(circle, #fff9 0%, #dce6ff4d 60%, #f2f4f9 100%);
          border: 1px solid #96b4ff1a;
          justify-content: center;
          align-items: center;
          transition: all .3s;
          display: flex;
        }
        .glass:where(.dark, .dark *) {
          display: flex;
          backdrop-filter: blur(2px) !important;
          background: radial-gradient(circle, #ffffff1a 0%, #1e001f1a 60%, #0e1a2a 100%) !important;
          border: 1px solid #ffffff0d !important;
          border-radius: 16px !important;
          justify-content: center !important;
          align-items: center !important;
        }
      `}</style>
      <div className="pointer-events-none absolute top-0 left-1/2 z-0 h-full w-full -translate-x-1/2 select-none">
        <div className="absolute -top-32 left-1/4 h-72 w-72 rounded-full bg-blue-600/20 blur-3xl"></div>
        <div className="absolute right-1/4 -bottom-24 h-80 w-80 rounded-full bg-blue-600/20 blur-3xl"></div>
      </div>

      <div className="glass relative mx-auto flex max-w-6xl flex-col items-center gap-8 rounded-2xl px-6 py-10 md:flex-row md:items-start md:justify-between md:gap-12">
        <div className="flex flex-col items-center md:items-start">
          <a href="#" className="mb-4 flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-blue-400 to-blue-700 text-2xl font-extrabold text-white shadow-md">
              ⚽
            </span>
            <span className="bg-gradient-to-br from-blue-200 to-blue-500 bg-clip-text text-xl font-semibold tracking-tight text-transparent">
              Petit Camps Manager
            </span>
          </a>
          <p className="text-foreground mb-6 max-w-xs text-center text-sm md:text-left">
            La plateforme de référence pour la gestion de tournois de football amateur en Afrique.
          </p>
          <div className="mt-2 flex gap-3 text-blue-400">
            <a href="#" aria-label="Facebook" className="hover:text-foreground transition">
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </a>
            <a href="#" aria-label="Twitter" className="hover:text-foreground transition">
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19.633 7.997c.013.176.013.353.013.53 0 5.387-4.099 11.605-11.604 11.605A11.561 11.561 0 010 18.29c.373.044.734.074 1.12.074a8.189 8.189 0 005.065-1.737 4.102 4.102 0 01-3.834-2.85c.25.04.5.065.765.065.37 0 .734-.049 1.08-.147A4.092 4.092 0 01.8 8.582v-.05a4.119 4.119 0 001.853.522A4.099 4.099 0 01.812 5.847c0-.02 0-.042.002-.062a11.653 11.653 0 008.457 4.287A4.62 4.62 0 0122 5.924a8.215 8.215 0 002.018-.559 4.108 4.108 0 01-1.803 2.268 8.233 8.233 0 002.368-.648 8.897 8.897 0 01-2.062 2.112z" />
              </svg>
            </a>
            <a href="#" aria-label="Instagram" className="hover:text-foreground transition">
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.205.643c-.656.306-1.287.717-1.860 1.290-.576.585-.984 1.249-1.260 1.860-.309.696-.51 1.537-.571 2.804C.147 8.333.134 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.571 2.848.306.656.717 1.337 1.290 1.910.576.576 1.249.984 1.860 1.260.696.309 1.537.51 2.804.571 1.280.06 1.687.072 4.947.072s3.667-.015 4.947-.072c1.280-.06 2.148-.261 2.848-.571.656-.306 1.337-.717 1.910-1.290.576-.576.984-1.249 1.260-1.860.309-.696.51-1.537.571-2.804.06-1.280.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.261-2.148-.571-2.848-.306-.656-.717-1.337-1.290-1.910-.576-.576-1.249-.984-1.860-1.260-.696-.309-1.537-.51-2.804-.571-1.280-.06-1.687-.072-4.947-.072zm0 2.16c3.203 0 3.585.009 4.849.070 1.171.054 1.804.244 2.227.408.561.217 1.003.480 1.443.923.443.440.706.882.923 1.443.164.423.354 1.056.408 2.227.061 1.264.07 1.646.07 4.849s-.009 3.585-.070 4.849c-.054 1.171-.244 1.804-.408 2.227-.217.561-.480 1.003-.923 1.443-.440.443-.882.706-1.443.923-.423.164-1.056.354-2.227.408-1.264.061-1.646.07-4.849.07s-3.585-.009-4.849-.070c-1.171-.054-1.804-.244-2.227-.408-.561-.217-1.003-.480-1.443-.923-.443-.440-.706-.882-.923-1.443-.164-.423-.354-1.056-.408-2.227-.061-1.264-.07-1.646-.07-4.849s.009-3.585.070-4.849c.054-1.171.244-1.804.408-2.227.217-.561.480-1.003.923-1.443.440-.443.882-.706 1.443-.923.423-.164 1.056-.354 2.227-.408 1.264-.061 1.646-.07 4.849-.07z" />
                <circle cx="12" cy="12" r="3.6" />
              </svg>
            </a>
            <a href="#" aria-label="YouTube" className="hover:text-foreground transition">
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
            </a>
          </div>
        </div>

        <nav className="flex w-full flex-col gap-9 text-center md:w-auto md:flex-row md:justify-end md:text-left">
          <div>
            <div className="mb-3 text-xs font-semibold tracking-widest text-blue-400 uppercase">Produit</div>
            <ul className="space-y-2">
              <li>
                <a href="#features" className="text-foreground/70 hover:text-foreground transition">
                  Fonctionnalités
                </a>
              </li>
              <li>
                <a href="#pricing" className="text-foreground/70 hover:text-foreground transition">
                  Tarifs
                </a>
              </li>
              <li>
                <a href="#" className="text-foreground/70 hover:text-foreground transition">
                  Intégrations
                </a>
              </li>
              <li>
                <a href="#" className="text-foreground/70 hover:text-foreground transition">
                  Mises à jour
                </a>
              </li>
            </ul>
          </div>
          <div>
            <div className="mb-3 text-xs font-semibold tracking-widest text-blue-400 uppercase">Entreprise</div>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-foreground/70 hover:text-foreground transition">
                  À propos
                </a>
              </li>
              <li>
                <a href="#" className="text-foreground/70 hover:text-foreground transition">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="text-foreground/70 hover:text-foreground transition">
                  Contact
                </a>
              </li>
              <li>
                <a href="#" className="text-foreground/70 hover:text-foreground transition">
                  Support
                </a>
              </li>
            </ul>
          </div>
          <div>
            <div className="mb-3 text-xs font-semibold tracking-widest text-blue-400 uppercase">Ressources</div>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-foreground/70 hover:text-foreground transition">
                  Documentation
                </a>
              </li>
              <li>
                <a href="#" className="text-foreground/70 hover:text-foreground transition">
                  Communauté
                </a>
              </li>
              <li>
                <a href="#" className="text-foreground/70 hover:text-foreground transition">
                  Conditions
                </a>
              </li>
              <li>
                <a href="#" className="text-foreground/70 hover:text-foreground transition">
                  Confidentialité
                </a>
              </li>
            </ul>
          </div>
        </nav>
      </div>

      <div className="text-foreground relative z-10 mt-10 text-center text-xs">
        <span>&copy; 2025 Petit Camps Manager. Tous droits réservés.</span>
      </div>
    </footer>
  )
}

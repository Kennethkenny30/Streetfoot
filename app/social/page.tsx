import { AlertCircle } from "lucide-react"
import { Card } from "@/components/ui/card"

export default function SocialPage() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <div className="flex flex-col items-center justify-center p-12 text-center space-y-4">
          <AlertCircle className="h-16 w-16 text-muted-foreground" />
          <h1 className="text-3xl font-bold">Bientôt disponible</h1>
          <p className="text-muted-foreground">
            La section communauté et interactions sociales sera disponible très prochainement. Revenez bientôt pour
            découvrir les actualités, les compétitions en direct et les publications de la communauté Petit Camps
            Manager.
          </p>
          <div className="pt-4">
            <p className="text-sm text-muted-foreground">Créez un compte pour être notifié du lancement</p>
          </div>
        </div>
      </Card>
    </div>
  )
}

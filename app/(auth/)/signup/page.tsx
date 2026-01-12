import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import Link from "next/link"

export default function SignupPage() {
  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center bg-muted/40 p-4">
      <div className="w-full max-w-4xl rounded-lg border bg-card shadow-sm">
        <div className="grid gap-6 p-6 md:grid-cols-2">
          <div className="space-y-6">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold">Créez votre compte</h1>
              <p className="text-muted-foreground">
                Rejoignez des centaines de professionnels de santé qui utilisent déjà ClinicFlow
              </p>
            </div>

            <form className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="first-name">Prénom</Label>
                  <Input id="first-name" placeholder="Jean" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="last-name">Nom</Label>
                  <Input id="last-name" placeholder="Dupont" required />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input 
                  id="email" 
                  type="email" 
                  placeholder="votre@email.com" 
                  required 
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Mot de passe</Label>
                <Input 
                  id="password" 
                  type="password" 
                  required 
                  minLength={8} 
                />
                <p className="text-xs text-muted-foreground">
                  Minimum 8 caractères, avec au moins une majuscule et un chiffre
                </p>
              </div>

              <div className="space-y-2">
                <Label>Type de compte</Label>
                <RadioGroup 
                  defaultValue="doctor" 
                  className="grid grid-cols-2 gap-4"
                >
                  <div>
                    <RadioGroupItem value="doctor" id="doctor" className="peer sr-only" />
                    <Label
                      htmlFor="doctor"
                      className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        className="mb-3 h-6 w-6"
                      >
                        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                      </svg>
                      Professionnel de santé
                    </Label>
                  </div>
                  <div>
                    <RadioGroupItem value="clinic" id="clinic" className="peer sr-only" />
                    <Label
                      htmlFor="clinic"
                      className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        className="mb-3 h-6 w-6"
                      >
                        <rect width="20" height="14" x="2" y="5" rx="2" />
                        <path d="M2 10h20" />
                      </svg>
                      Établissement de santé
                    </Label>
                  </div>
                </RadioGroup>
              </div>

              <Button type="submit" className="w-full">
                Commencer l'essai gratuit
              </Button>

              <p className="px-8 text-center text-sm text-muted-foreground">
                En cliquant sur Continuer, vous acceptez nos{" "}
                <Link
                  href="/terms"
                  className="underline underline-offset-4 hover:text-primary"
                >
                  Conditions d'utilisation
                </Link>{" "}
                et notre{" "}
                <Link
                  href="/privacy"
                  className="underline underline-offset-4 hover:text-primary"
                >
                  Politique de confidentialité
                </Link>
                .
              </p>
            </form>
          </div>

          <div className="hidden flex-col justify-center space-y-6 p-8 md:flex">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="h-5 w-5 text-green-500" />
                <span>Essai gratuit de 14 jours</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="h-5 w-5 text-green-500" />
                <span>Aucune carte de crédit requise</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="h-5 w-5 text-green-500" />
                <span>Annulation à tout moment</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="h-5 w-5 text-green-500" />
                <span>Support client 7j/7</span>
              </div>
            </div>

            <div className="rounded-lg border p-6">
              <blockquote className="space-y-2">
                <p className="text-sm text-muted-foreground">
                  "ClinicFlow a transformé la gestion de mon cabinet. Tout est plus simple, plus rapide et mes patients adorent l'expérience de prise de rendez-vous en ligne."
                </p>
                <footer className="flex items-center space-x-2">
                  <div className="h-8 w-8 rounded-full bg-muted"></div>
                  <div>
                    <p className="text-sm font-medium">Dr. Sophie Martin</p>
                    <p className="text-xs text-muted-foreground">Médecin généraliste</p>
                  </div>
                </footer>
              </blockquote>
            </div>
          </div>
        </div>
      </div>
      
      <p className="mt-6 text-center text-sm text-muted-foreground">
        Vous avez déjà un compte ?{" "}
        <Link href="/login" className="text-primary hover:underline">
          Connectez-vous
        </Link>
      </p>
    </div>
  )
}

function CheckCircle2(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <path d="m9 11 3 3L22 4" />
    </svg>
  )
}

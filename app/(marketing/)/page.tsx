import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, CheckCircle2, Stethoscope, Calendar, FileText, Users, Zap, ShieldCheck } from 'lucide-react';

export default function Home() {
  const features = [
    {
      icon: <Calendar className="h-6 w-6 text-primary" />,
      title: 'Gestion des rendez-vous',
      description: 'Planifiez et gérez les rendez-vous de manière intuitive et efficace.'
    },
    {
      icon: <Users className="h-6 w-6 text-primary" />,
      title: 'Dossiers patients',
      description: 'Conservez et accédez facilement aux dossiers médicaux de vos patients.'
    },
    {
      icon: <FileText className="h-6 w-6 text-primary" />,
      title: 'Facturation simplifiée',
      description: 'Générez des factures professionnelles en quelques clics.'
    },
    {
      icon: <Stethoscope className="h-6 w-6 text-primary" />,
      title: 'Télémédecine',
      description: 'Consultez vos patients à distance de manière sécurisée.'
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48">
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
            <div className="flex flex-col justify-center space-y-4">
              <div className="space-y-2">
                <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl/none">
                  Gestion de cabinet médical <span className="text-primary">simplifiée</span>
                </h1>
                <p className="max-w-[600px] text-gray-500 md:text-xl dark:text-gray-400">
                  ClinicFlow est la solution tout-en-un pour gérer votre cabinet médical en toute simplicité.
                  Prenez rendez-vous, gérez les dossiers patients et plus encore, le tout depuis une seule plateforme.
                </p>
              </div>
              <div className="flex flex-col gap-2 min-[400px]:flex-row">
                <Button asChild size="lg" className="gap-2">
                  <Link href="/signup">
                    Essai gratuit 14 jours
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link href="#features">
                    En savoir plus
                  </Link>
                </Button>
              </div>
              <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                <div className="flex -space-x-2">
                  {[1, 2, 3].map((i) => (
                    <div 
                      key={i}
                      className="h-8 w-8 rounded-full border-2 border-background bg-muted"
                      style={{
                        backgroundImage: `url(https://i.pravatar.cc/150?img=${i + 10})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center'
                      }}
                    />
                  ))}
                </div>
                <div>
                  <span className="font-medium">+100 cabinets médicaux</span> nous font déjà confiance
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 blur-3xl" />
              <div className="relative rounded-xl border bg-card p-1 shadow-2xl">
                <div className="rounded-lg overflow-hidden border">
                  <div className="bg-muted p-2 flex items-center space-x-2">
                    <div className="h-3 w-3 rounded-full bg-red-500" />
                    <div className="h-3 w-3 rounded-full bg-yellow-500" />
                    <div className="h-3 w-3 rounded-full bg-green-500" />
                  </div>
                  <div className="p-4 bg-background">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {features.map((feature, i) => (
                        <div key={i} className="p-4 rounded-lg border">
                          <div className="flex items-start space-x-3">
                            <div className="p-1.5 rounded-full bg-primary/10">
                              {feature.icon}
                            </div>
                            <div>
                              <h3 className="font-medium">{feature.title}</h3>
                              <p className="text-sm text-muted-foreground">{feature.description}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="w-full py-12 md:py-24 lg:py-32 bg-muted/40">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">Fonctionnalités</div>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Tout ce dont vous avez besoin</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                ClinicFlow regroupe tous les outils essentiels pour gérer efficacement votre cabinet médical.
              </p>
            </div>
          </div>
          <div className="mx-auto grid max-w-5xl items-start gap-6 py-12 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: 'Prise de rendez-vous en ligne',
                description: 'Permettez à vos patients de prendre rendez-vous 24/7 depuis votre site web ou l\'application mobile.'
              },
              {
                title: 'Gestion des dossiers patients',
                description: 'Stockez et gérez les dossiers médicaux de manière sécurisée et conforme au RGPD.'
              },
              {
                title: 'Facturation et paiements',
                description: 'Générez des factures, gérez les remboursements et suivez les paiements en temps réel.'
              },
              {
                title: 'Télémédecine intégrée',
                description: 'Effectuez des consultations à distance via une solution sécurisée et conforme à la réglementation.'
              },
              {
                title: 'Gestion du stock',
                description: 'Suivez votre inventaire de médicaments et de fournitures médicales.'
              },
              {
                title: 'Rapports et analyses',
                description: 'Générez des rapports détaillés sur l\'activité de votre cabinet.'
              },
            ].map((feature, i) => (
              <div key={i} className="grid gap-2">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary" />
                  <h3 className="text-lg font-semibold">{feature.title}</h3>
                </div>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-primary/5">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <div className="inline-flex items-center rounded-lg bg-primary/10 px-3 py-1 text-sm text-primary">
                <Zap className="mr-2 h-4 w-4" />
                Essai gratuit
              </div>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Prêt à simplifier votre pratique ?</h2>
              <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Rejoignez des centaines de professionnels de santé qui font confiance à ClinicFlow pour gérer leur cabinet.
              </p>
            </div>
            <div className="flex flex-col gap-2 min-[400px]:flex-row">
              <Button size="lg" className="gap-2" asChild>
                <Link href="/signup">
                  Commencer l'essai gratuit
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="/demo">
                  Voir une démo
                </Link>
              </Button>
            </div>
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <ShieldCheck className="h-4 w-4" />
              <span>100% sécurisé et conforme RGPD</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

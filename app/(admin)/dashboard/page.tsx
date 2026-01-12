import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Users, Calendar, LineChart, CreditCard, Activity, Clock, FileText } from "lucide-react"

export default function AdminDashboard() {
  // Données factices pour la démo
  const stats = [
    { title: 'Utilisateurs actifs', value: '1,234', change: '+12%', icon: Users },
    { title: 'Rendez-vous ce mois', value: '156', change: '+5%', icon: Calendar },
    { title: 'Revenus mensuels', value: '€24,560', change: '+8%', icon: CreditCard },
    { title: 'Taux de remplissage', value: '78%', change: '+3%', icon: Activity },
  ]

  const recentActivity = [
    { id: 1, user: 'Dr. Sophie Martin', action: 'a créé un nouveau rendez-vous', time: 'Il y a 5 min' },
    { id: 2, user: 'Admin', action: 'a mis à jour les paramètres système', time: 'Il y a 1 heure' },
    { id: 3, user: 'Dr. Thomas Leroy', action: 'a téléchargé un rapport', time: 'Il y a 2 heures' },
    { id: 4, user: 'Infirmière Julie', action: 'a ajouté une nouvelle fiche patient', time: 'Il y a 3 heures' },
  ]

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Tableau de bord administrateur</h2>
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Vue d'ensemble</TabsTrigger>
          <TabsTrigger value="analytics">Analytiques</TabsTrigger>
          <TabsTrigger value="reports">Rapports</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat, i) => (
              <Card key={i}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    {stat.title}
                  </CardTitle>
                  <stat.icon className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stat.value}</div>
                  <p className="text-xs text-muted-foreground">
                    {stat.change} par rapport au mois dernier
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
            <Card className="col-span-4">
              <CardHeader>
                <CardTitle>Activité récente</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-8">
                  {recentActivity.map((activity) => (
                    <div key={activity.id} className="flex items-center">
                      <div className="space-y-1">
                        <p className="text-sm font-medium leading-none">
                          {activity.user} <span className="text-muted-foreground">{activity.action}</span>
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {activity.time}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
            
            <Card className="col-span-3">
              <CardHeader>
                <CardTitle>Statut du système</CardTitle>
                <CardDescription>Tous les systèmes fonctionnent normalement</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { name: 'Base de données', status: 'en ligne', value: '100%' },
                    { name: 'API', status: 'en ligne', value: '100%' },
                    { name: 'Stockage', status: '92% utilisé', value: '92%' },
                    { name: 'Temps de réponse', status: 'Rapide', value: '78ms' },
                  ].map((item, i) => (
                    <div key={i} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">{item.name}</span>
                        <span className="text-sm text-muted-foreground">{item.status}</span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-muted">
                        <div 
                          className={`h-full rounded-full ${
                            item.name === 'Stockage' && parseFloat(item.value) > 90 
                              ? 'bg-red-500' 
                              : 'bg-green-500'
                          }`}
                          style={{ width: item.name === 'Temps de réponse' ? '100%' : item.value }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Nouveaux utilisateurs
                </CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">+235</div>
                <p className="text-xs text-muted-foreground">
                  +12% par rapport au mois dernier
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Rendez-vous
                </CardTitle>
                <Calendar className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">+573</div>
                <p className="text-xs text-muted-foreground">
                  +8% par rapport au mois dernier
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Revenus
                </CardTitle>
                <CreditCard className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">+€12,345</div>
                <p className="text-xs text-muted-foreground">
                  +15% par rapport au mois dernier
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Temps moyen de consultation
                </CardTitle>
                <Clock className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">24min</div>
                <p className="text-xs text-muted-foreground">
                  -2% par rapport au mois dernier
                </p>
              </CardContent>
            </Card>
          </div>
          
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Activité des utilisateurs</CardTitle>
              </CardHeader>
              <CardContent className="h-[300px] flex items-center justify-center bg-muted/50 rounded-md">
                <p className="text-muted-foreground">Graphique d'activité</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Répartition des rendez-vous</CardTitle>
              </CardHeader>
              <CardContent className="h-[300px] flex items-center justify-center bg-muted/50 rounded-md">
                <p className="text-muted-foreground">Graphique en secteurs</p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="reports" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Rapports disponibles</CardTitle>
              <CardDescription>
                Générez et téléchargez des rapports détaillés sur l'activité de la plateforme.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { 
                    title: 'Rapport d\'activité mensuel', 
                    description: 'Vue d\'ensemble complète des activités du mois dernier',
                    icon: FileText,
                    lastGenerated: 'Généré il y a 2 jours'
                  },
                  { 
                    title: 'Rapport financier trimestriel', 
                    description: 'Analyse détaillée des revenus et dépenses',
                    icon: LineChart,
                    lastGenerated: 'Généré il y a 1 semaine'
                  },
                  { 
                    title: 'Rapport d\'utilisation des fonctionnalités', 
                    description: 'Statistiques d\'utilisation des différentes fonctionnalités',
                    icon: Activity,
                    lastGenerated: 'Généré il y a 3 jours'
                  },
                ].map((report, i) => (
                  <div key={i} className="flex items-center justify-between rounded-lg border p-4">
                    <div className="flex items-center space-x-4">
                      <div className="rounded-md bg-primary/10 p-2">
                        <report.icon className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-medium">{report.title}</h3>
                        <p className="text-sm text-muted-foreground">{report.description}</p>
                        <p className="text-xs text-muted-foreground mt-1">
                          Dernière génération: {report.lastGenerated}
                        </p>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm">
                        Télécharger
                      </Button>
                      <Button variant="outline" size="sm">
                        Personnaliser
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

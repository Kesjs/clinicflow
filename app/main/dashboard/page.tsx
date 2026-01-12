import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calendar, Clock, DollarSign, Users, Stethoscope, FileText, Activity, Bell } from "lucide-react"
import Link from "next/link"

export default function DashboardPage() {
  // Données factices pour la démo
  const todayAppointments = [
    { id: 1, time: '09:00', name: 'Martin Dupont', type: 'Consultation', status: 'confirmé' },
    { id: 2, time: '10:30', name: 'Sophie Martin', type: 'Suivi', status: 'confirmé' },
    { id: 3, time: '14:15', name: 'Thomas Leroy', type: 'Première visite', status: 'en attente' },
  ]

  const stats = [
    { title: 'Patients du jour', value: '12', icon: Users, change: '+2' },
    { title: 'Rendez-vous', value: '8', icon: Calendar, change: '-1' },
    { title: 'Revenus du jour', value: '€420,00', icon: DollarSign, change: '+12%' },
    { title: 'Temps moyen', value: '22min', icon: Clock, change: '-3%' },
  ]

  return (
    <div className="flex flex-col">
      <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
        <div className="flex items-center justify-between space-y-2">
          <h2 className="text-3xl font-bold tracking-tight">Tableau de bord</h2>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm" className="ml-auto">
              <Calendar className="mr-2 h-4 w-4" />
              Nouveau RDV
            </Button>
            <Button size="sm">
              <Stethoscope className="mr-2 h-4 w-4" />
              Nouveau patient
            </Button>
          </div>
        </div>

        <Tabs defaultValue="overview" className="space-y-4">
          <TabsList>
            <TabsTrigger value="overview">Aperçu</TabsTrigger>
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
                      {stat.change} par rapport à hier
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
              <Card className="col-span-4">
                <CardHeader>
                  <CardTitle>Activité récente</CardTitle>
                  <CardDescription>
                    Vous avez eu 12 rendez-vous cette semaine.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[200px] flex items-center justify-center bg-muted/50 rounded-md">
                    <p className="text-muted-foreground">Graphique d'activité</p>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="col-span-3">
                <CardHeader>
                  <CardTitle>Rendez-vous d'aujourd'hui</CardTitle>
                  <CardDescription>
                    {todayAppointments.length} rendez-vous programmés
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {todayAppointments.map((appointment) => (
                      <div key={appointment.id} className="flex items-center justify-between">
                        <div className="space-y-1">
                          <p className="text-sm font-medium leading-none">
                            {appointment.name}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {appointment.type}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-medium">{appointment.time}</p>
                          <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                            appointment.status === 'confirmé' 
                              ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' 
                              : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                          }`}>
                            {appointment.status}
                          </span>
                        </div>
                      </div>
                    ))}
                    <Button variant="outline" className="w-full mt-4">
                      Voir tous les rendez-vous
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    Derniers patients
                  </CardTitle>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="flex items-center space-x-4">
                        <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center">
                          <span className="text-sm font-medium">JD</span>
                        </div>
                        <div>
                          <p className="text-sm font-medium">Jean Dupont</p>
                          <p className="text-xs text-muted-foreground">Dernière visite: 12/05/2023</p>
                        </div>
                      </div>
                    ))}
                    <Button variant="ghost" className="w-full mt-2">
                      Voir tous les patients
                    </Button>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    Factures en attente
                  </CardTitle>
                  <FileText className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[1, 2].map((i) => (
                      <div key={i} className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium">Facture #{1000 + i}</p>
                          <p className="text-xs text-muted-foreground">Jean Dupont</p>
                        </div>
                        <p className="text-sm font-medium">€120.00</p>
                      </div>
                    ))}
                    <Button variant="ghost" className="w-full mt-2">
                      Voir toutes les factures
                    </Button>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    Notifications
                  </CardTitle>
                  <Bell className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="text-sm">
                        <p>Nouveau message de Sophie Martin</p>
                        <p className="text-xs text-muted-foreground">Il y a {i}h</p>
                      </div>
                    ))}
                    <Button variant="ghost" className="w-full mt-2">
                      Voir toutes les notifications
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

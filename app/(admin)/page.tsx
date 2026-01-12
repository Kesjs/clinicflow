'use client'

import { useState } from 'react'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calendar } from "@/components/ui/calendar"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { 
  Activity, 
  Calendar as CalendarIcon, 
  Clock, 
  DollarSign, 
  Download, 
  FileText, 
  Mail, 
  Plus, 
  RefreshCw, 
  Search, 
  Settings, 
  User, 
  Users, 
  AlertCircle,
  CheckCircle2,
  Clock as ClockIcon,
  Stethoscope,
  FileCheck,
  CreditCard,
  MessageSquare
} from 'lucide-react'

type Appointment = {
  id: string
  patient: string
  doctor: string
  date: Date
  time: string
  type: string
  status: 'confirmed' | 'pending' | 'cancelled' | 'completed'
}

type Invoice = {
  id: string
  patient: string
  date: Date
  amount: number
  status: 'paid' | 'pending' | 'overdue'
}

type Notification = {
  id: string
  title: string
  description: string
  time: string
  read: boolean
  type: 'info' | 'warning' | 'success' | 'error'
}

const AdminDashboard = () => {
  const [date, setDate] = useState<Date | undefined>(new Date())
  
  // Données factices pour la démo
  const stats = [
    { name: 'Rendez-vous du jour', value: '24', icon: CalendarIcon, change: '+12%', changeType: 'increase' },
    { name: 'Nouveaux patients', value: '8', icon: User, change: '+5%', changeType: 'increase' },
    { name: 'Revenu du jour', value: '1,240 €', icon: DollarSign, change: '+8.2%', changeType: 'increase' },
    { name: 'Taux de remplissage', value: '78%', icon: Activity, change: '+3%', changeType: 'increase' },
  ]

  const upcomingAppointments: Appointment[] = [
    { id: '1', patient: 'Jean Dupont', doctor: 'Dr. Sophie Martin', date: new Date(2023, 9, 15, 9, 0), time: '09:00 - 09:30', type: 'Consultation', status: 'confirmed' },
    { id: '2', patient: 'Marie Lambert', doctor: 'Dr. Thomas Leroy', date: new Date(2023, 9, 15, 9, 30), time: '09:30 - 10:00', type: 'Suivi', status: 'confirmed' },
    { id: '3', patient: 'Pierre Dubois', doctor: 'Dr. Sophie Martin', date: new Date(2023, 9, 15, 10, 0), time: '10:00 - 10:30', type: 'Première visite', status: 'pending' },
    { id: '4', patient: 'Sophie Bernard', doctor: 'Dr. Thomas Leroy', date: new Date(2023, 9, 15, 10, 30), time: '10:30 - 11:00', type: 'Consultation', status: 'confirmed' },
    { id: '5', patient: 'Lucie Moreau', doctor: 'Dr. Sophie Martin', date: new Date(2023, 9, 15, 11, 0), time: '11:00 - 11:30', type: 'Suivi', status: 'cancelled' },
  ]

  const recentInvoices: Invoice[] = [
    { id: 'INV-2023-001', patient: 'Jean Dupont', date: new Date(2023, 9, 14), amount: 120, status: 'paid' },
    { id: 'INV-2023-002', patient: 'Marie Lambert', date: new Date(2023, 9, 14), amount: 85, status: 'pending' },
    { id: 'INV-2023-003', patient: 'Pierre Dubois', date: new Date(2023, 9, 13), amount: 150, status: 'paid' },
    { id: 'INV-2023-004', patient: 'Sophie Bernard', date: new Date(2023, 9, 13), amount: 95, status: 'overdue' },
    { id: 'INV-2023-005', patient: 'Lucie Moreau', date: new Date(2023, 9, 12), amount: 110, status: 'paid' },
  ]

  const notifications: Notification[] = [
    { 
      id: '1', 
      title: 'Nouveau rendez-vous', 
      description: 'Un nouveau rendez-vous a été pris par Jean Dupont pour demain à 09:00.', 
      time: 'Il y a 5 min', 
      read: false, 
      type: 'info' 
    },
    { 
      id: '2', 
      title: 'Paiement reçu', 
      description: 'Le paiement de 120€ pour la facture #INV-2023-001 a été reçu.', 
      time: 'Il y a 1 heure', 
      read: false, 
      type: 'success' 
    },
    { 
      id: '3', 
      title: 'Rappel de rendez-vous', 
      description: 'Rappel : Vous avez un rendez-vous avec Marie Lambert aujourd\'hui à 14:30.', 
      time: 'Il y a 3 heures', 
      read: true, 
      type: 'warning' 
    },
    { 
      id: '4', 
      title: 'Mise à jour du système', 
      description: 'Une nouvelle mise à jour du système est disponible. Mettez à jour dès que possible.', 
      time: 'Hier', 
      read: true, 
      type: 'info' 
    },
    { 
      id: '5', 
      title: 'Alerte stock bas', 
      description: 'Le stock de masques chirurgicaux est faible (moins de 50 unités).', 
      time: 'Hier', 
      read: true, 
      type: 'warning' 
    },
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'confirmed':
        return <Badge variant="default">Confirmé</Badge>
      case 'pending':
        return <Badge variant="outline">En attente</Badge>
      case 'cancelled':
        return <Badge variant="destructive">Annulé</Badge>
      case 'completed':
        return <Badge variant="secondary">Terminé</Badge>
      case 'paid':
        return <Badge variant="default">Payé</Badge>
      case 'pending':
        return <Badge variant="outline">En attente</Badge>
      case 'overdue':
        return <Badge variant="destructive">En retard</Badge>
      default:
        return <Badge variant="outline">Inconnu</Badge>
    }
  }

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'info':
        return <AlertCircle className="h-5 w-5 text-blue-500" />
      case 'warning':
        return <AlertCircle className="h-5 w-5 text-yellow-500" />
      case 'success':
        return <CheckCircle2 className="h-5 w-5 text-green-500" />
      case 'error':
        return <AlertCircle className="h-5 w-5 text-red-500" />
      default:
        return <AlertCircle className="h-5 w-5 text-gray-500" />
    }
  }

  const quickActions = [
    { name: 'Nouveau rendez-vous', icon: Plus, href: '/appointments/new' },
    { name: 'Ajouter un patient', icon: User, href: '/patients/new' },
    { name: 'Créer une facture', icon: FileText, href: '/billing/invoices/new' },
    { name: 'Voir le calendrier', icon: CalendarIcon, href: '/appointments' },
  ]

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Tableau de bord</h2>
          <p className="text-muted-foreground">
            Aperçu des activités et des statistiques de votre clinique
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm">
            <RefreshCw className="mr-2 h-4 w-4" />
            Actualiser
          </Button>
          <Button size="sm">
            <Download className="mr-2 h-4 w-4" />
            Exporter
          </Button>
        </div>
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
                    {stat.name}
                  </CardTitle>
                  <stat.icon className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stat.value}</div>
                  <p className="text-xs text-muted-foreground">
                    <span className={stat.changeType === 'increase' ? 'text-green-500' : 'text-red-500'}>
                      {stat.change}
                    </span>{' '}
                    par rapport au mois dernier
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
            <Card className="col-span-4">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Activité récente</CardTitle>
                    <CardDescription>
                      Les 5 prochains rendez-vous programmés
                    </CardDescription>
                  </div>
                  <Button variant="outline" size="sm">
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    Voir le calendrier
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {upcomingAppointments.map((appointment) => (
                    <div key={appointment.id} className="flex items-center justify-between p-3 rounded-lg border">
                      <div className="flex items-center space-x-4">
                        <div className="p-2 rounded-lg bg-primary/10">
                          <ClockIcon className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <p className="text-sm font-medium">{appointment.patient}</p>
                          <p className="text-sm text-muted-foreground">
                            {appointment.doctor} • {appointment.type}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium">{appointment.time}</p>
                        <div className="mt-1">
                          {getStatusBadge(appointment.status)}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <div className="col-span-3 space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Actions rapides</CardTitle>
                  <CardDescription>
                    Accédez rapidement aux fonctionnalités fréquemment utilisées
                  </CardDescription>
                </CardHeader>
                <CardContent className="grid gap-2">
                  {quickActions.map((action, i) => (
                    <Button 
                      key={i} 
                      variant="outline" 
                      className="justify-start"
                      onClick={() => window.location.href = action.href}
                    >
                      <action.icon className="mr-2 h-4 w-4" />
                      {action.name}
                    </Button>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Calendrier</CardTitle>
                  <CardDescription>
                    Sélectionnez une date pour voir les disponibilités
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Calendar
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    className="rounded-md border"
                  />
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
            <Card className="col-span-4">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Factures récentes</CardTitle>
                    <CardDescription>
                      Les 5 dernières factures émises
                    </CardDescription>
                  </div>
                  <Button variant="outline" size="sm">
                    <FileText className="mr-2 h-4 w-4" />
                    Voir toutes les factures
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentInvoices.map((invoice) => (
                    <div key={invoice.id} className="flex items-center justify-between p-3 rounded-lg border">
                      <div className="flex items-center space-x-4">
                        <div className="p-2 rounded-lg bg-primary/10">
                          <CreditCard className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <p className="text-sm font-medium">Facture #{invoice.id}</p>
                          <p className="text-sm text-muted-foreground">
                            {invoice.patient} • {invoice.date.toLocaleDateString('fr-FR')}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium">{invoice.amount.toFixed(2)} €</p>
                        <div className="mt-1">
                          {getStatusBadge(invoice.status)}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="col-span-3">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Notifications</CardTitle>
                    <CardDescription>
                      Dernières activités et alertes
                    </CardDescription>
                  </div>
                  <Button variant="ghost" size="sm">
                    <Settings className="h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {notifications.map((notification) => (
                    <div 
                      key={notification.id} 
                      className={`flex items-start space-x-3 p-2 rounded-lg ${!notification.read ? 'bg-muted/50' : ''}`}
                    >
                      <div className="mt-0.5">
                        {getNotificationIcon(notification.type)}
                      </div>
                      <div className="flex-1 space-y-1">
                        <p className="text-sm font-medium">{notification.title}</p>
                        <p className="text-sm text-muted-foreground">
                          {notification.description}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {notification.time}
                        </p>
                      </div>
                      {!notification.read && (
                        <div className="h-2 w-2 rounded-full bg-primary" />
                      )}
                    </div>
                  ))}
                  <Button variant="ghost" className="w-full text-primary">
                    Voir toutes les notifications
                  </Button>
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
                  Rendez-vous ce mois-ci
                </CardTitle>
                <CalendarIcon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">+235</div>
                <p className="text-xs text-muted-foreground">
                  <span className="text-green-500">+12.5%</span> par rapport au mois dernier
                </p>
                <div className="mt-4">
                  <div className="flex justify-between text-sm mb-1">
                    <span>Objectif mensuel</span>
                    <span>250</span>
                  </div>
                  <Progress value={94} className="h-2" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Revenu mensuel</CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">12,450 €</div>
                <p className="text-xs text-muted-foreground">
                  <span className="text-green-500">+8.2%</span> par rapport au mois dernier
                </p>
                <div className="mt-4">
                  <div className="flex justify-between text-sm mb-1">
                    <span>Objectif mensuel</span>
                    <span>15,000 €</span>
                  </div>
                  <Progress value={83} className="h-2" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Nouveaux patients</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">+42</div>
                <p className="text-xs text-muted-foreground">
                  <span className="text-green-500">+15.3%</span> par rapport au mois dernier
                </p>
                <div className="mt-4">
                  <div className="flex justify-between text-sm mb-1">
                    <span>Objectif mensuel</span>
                    <span>50</span>
                  </div>
                  <Progress value={84} className="h-2" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Taux de remplissage</CardTitle>
                <Activity className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">78%</div>
                <p className="text-xs text-muted-foreground">
                  <span className="text-green-500">+3.2%</span> par rapport au mois dernier
                </p>
                <div className="mt-4">
                  <div className="flex justify-between text-sm mb-1">
                    <span>Objectif mensuel</span>
                    <span>85%</span>
                  </div>
                  <Progress value={78} className="h-2" />
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
            <Card className="col-span-4">
              <CardHeader>
                <CardTitle>Activité des rendez-vous</CardTitle>
                <CardDescription>
                  Évolution des rendez-vous sur les 6 derniers mois
                </CardDescription>
              </CardHeader>
              <CardContent className="pl-2">
                <div className="h-[300px] rounded-lg border flex items-center justify-center bg-muted/50">
                  <p className="text-muted-foreground">Graphique des rendez-vous</p>
                </div>
              </CardContent>
            </Card>

            <Card className="col-span-3">
              <CardHeader>
                <CardTitle>Répartition des rendez-vous</CardTitle>
                <CardDescription>
                  Par type de consultation
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[300px] rounded-lg border flex items-center justify-center bg-muted/50">
                  <p className="text-muted-foreground">Graphique circulaire</p>
                </div>
                <div className="mt-4 space-y-2">
                  {[
                    { name: 'Consultation générale', value: 45, color: 'bg-blue-500' },
                    { name: 'Suivi', value: 30, color: 'bg-green-500' },
                    { name: 'Première visite', value: 15, color: 'bg-yellow-500' },
                    { name: 'Urgence', value: 10, color: 'bg-red-500' },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div className={`h-3 w-3 rounded-full ${item.color}`} />
                        <span className="text-sm">{item.name}</span>
                      </div>
                      <span className="text-sm font-medium">{item.value}%</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle>Médecins les plus sollicités</CardTitle>
                <CardDescription>
                  Classement par nombre de rendez-vous
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { name: 'Dr. Sophie Martin', value: 124, change: '+12%' },
                    { name: 'Dr. Thomas Leroy', value: 98, change: '+8%' },
                    { name: 'Dr. Marie Dubois', value: 75, change: '+5%' },
                    { name: 'Dr. Jean Dupont', value: 62, change: '+3%' },
                    { name: 'Dr. Laura Bernard', value: 45, change: '-2%' },
                  ].map((doctor, i) => (
                    <div key={i} className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center">
                          <User className="h-5 w-5 text-muted-foreground" />
                        </div>
                        <div>
                          <p className="text-sm font-medium">{doctor.name}</p>
                          <p className="text-xs text-muted-foreground">{doctor.value} rendez-vous</p>
                        </div>
                      </div>
                      <span className={`text-xs ${doctor.change.startsWith('+') ? 'text-green-500' : 'text-red-500'}`}>
                        {doctor.change}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Statut des paiements</CardTitle>
                <CardDescription>
                  Répartition des factures par statut
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[200px] rounded-lg border flex items-center justify-center bg-muted/50 mb-4">
                  <p className="text-muted-foreground">Graphique des paiements</p>
                </div>
                <div className="space-y-2">
                  {[
                    { name: 'Payées', value: 245, color: 'bg-green-500', amount: '24,500 €' },
                    { name: 'En attente', value: 32, color: 'bg-yellow-500', amount: '3,200 €' },
                    { name: 'En retard', value: 12, color: 'bg-red-500', amount: '1,200 €' },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div className={`h-3 w-3 rounded-full ${item.color}`} />
                        <span className="text-sm">{item.name}</span>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium">{item.value} factures</p>
                        <p className="text-xs text-muted-foreground">{item.amount}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Métriques clés</CardTitle>
                <CardDescription>
                  Indicateurs de performance
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium">Taux de ponctualité</span>
                      <span className="text-sm font-medium">92%</span>
                    </div>
                    <Progress value={92} className="h-2" />
                    <p className="text-xs text-muted-foreground mt-1">+5% par rapport au mois dernier</p>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium">Taux d'annulation</span>
                      <span className="text-sm font-medium">8%</span>
                    </div>
                    <Progress value={8} className="h-2" />
                    <p className="text-xs text-muted-foreground mt-1">-2% par rapport au mois dernier</p>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium">Taux de fidélisation</span>
                      <span className="text-sm font-medium">87%</span>
                    </div>
                    <Progress value={87} className="h-2" />
                    <p className="text-xs text-muted-foreground mt-1">+3% par rapport au mois dernier</p>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium">Satisfaction patient</span>
                      <span className="text-sm font-medium">4.7/5</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      {[...Array(5)].map((_, i) => (
                        <svg
                          key={i}
                          className={`h-4 w-4 ${i < 4 ? 'text-yellow-400' : 'text-muted-foreground/30'}`}
                          fill="currentColor"
                          viewBox="0 0 20 20"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">Basé sur 124 avis</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="reports" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Rapports</CardTitle>
                  <CardDescription>
                    Générez et consultez les rapports de votre clinique
                  </CardDescription>
                </div>
                <Button>
                  <Plus className="mr-2 h-4 w-4" />
                  Nouveau rapport
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {[
                  {
                    title: 'Rapport financier mensuel',
                    description: 'Revenus, dépenses et bénéfices du mois en cours',
                    icon: DollarSign,
                    lastRun: 'Dernière exécution : 01/11/2023',
                  },
                  {
                    title: 'Activité des médecins',
                    description: 'Nombre de consultations par médecin et par spécialité',
                    icon: Stethoscope,
                    lastRun: 'Dernière exécution : 31/10/2023',
                  },
                  {
                    title: 'Statistiques des patients',
                    description: 'Nouveaux patients, fidélisation et répartition par âge/genre',
                    icon: Users,
                    lastRun: 'Dernière exécution : 30/10/2023',
                  },
                  {
                    title: 'Taux de remplissage',
                    description: 'Taux d\'occupation des créneaux par médecin',
                    icon: ClockIcon,
                    lastRun: 'Dernière exécution : 29/10/2023',
                  },
                  {
                    title: 'Suivi des factures',
                    description: 'État des factures et délais de paiement',
                    icon: FileCheck,
                    lastRun: 'Dernière exécution : 28/10/2023',
                  },
                  {
                    title: 'Satisfaction des patients',
                    description: 'Avis et retours des patients',
                    icon: MessageSquare,
                    lastRun: 'Dernière exécution : 27/10/2023',
                  },
                ].map((report, i) => (
                  <Card key={i} className="cursor-pointer hover:bg-muted/50 transition-colors">
                    <CardContent className="p-4">
                      <div className="flex items-start space-x-4">
                        <div className="p-2 rounded-lg bg-primary/10">
                          <report.icon className="h-5 w-5 text-primary" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-medium">{report.title}</h3>
                          <p className="text-sm text-muted-foreground">{report.description}</p>
                          <p className="text-xs text-muted-foreground mt-2">{report.lastRun}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

export default AdminDashboard

'use client'

import { useState } from 'react'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { CreditCard, DollarSign, Download, FileText, Plus, RefreshCw, Search, Settings, UserCheck, Users } from 'lucide-react'

type SubscriptionPlan = {
  id: string
  name: string
  price: number
  interval: 'month' | 'year'
  status: 'active' | 'canceled' | 'past_due' | 'unpaid'
  nextBillingDate: string
  usersIncluded: number
  usersUsed: number
  features: string[]
}

type Invoice = {
  id: string
  date: string
  amount: number
  status: 'paid' | 'pending' | 'failed'
  downloadUrl: string
}

const BillingPage = () => {
  const [activeTab, setActiveTab] = useState('overview')
  
  // Données factices pour la démo
  const currentPlan: SubscriptionPlan = {
    id: 'pro_monthly',
    name: 'Professionnel',
    price: 99,
    interval: 'month',
    status: 'active',
    nextBillingDate: '2023-12-01',
    usersIncluded: 10,
    usersUsed: 7,
    features: [
      'Jusqu\'à 10 utilisateurs',
      '500 patients actifs',
      'Télémédecine intégrée',
      'Support prioritaire',
      'Rapports avancés'
    ]
  }

  const invoices: Invoice[] = [
    { id: 'INV-2023-11', date: '2023-11-01', amount: 99.00, status: 'paid', downloadUrl: '#' },
    { id: 'INV-2023-10', date: '2023-10-01', amount: 99.00, status: 'paid', downloadUrl: '#' },
    { id: 'INV-2023-09', date: '2023-09-01', amount: 99.00, status: 'paid', downloadUrl: '#' },
    { id: 'INV-2023-08', date: '2023-08-01', amount: 99.00, status: 'paid', downloadUrl: '#' },
  ]

  const paymentMethods = [
    { id: 'visa', last4: '4242', brand: 'Visa', expiry: '12/25', isDefault: true },
    { id: 'mastercard', last4: '4444', brand: 'Mastercard', expiry: '06/24', isDefault: false },
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge variant="default">Actif</Badge>
      case 'canceled':
        return <Badge variant="outline">Annulé</Badge>
      case 'past_due':
        return <Badge variant="destructive">En retard</Badge>
      case 'unpaid':
        return <Badge variant="destructive">Impayé</Badge>
      default:
        return <Badge variant="outline">Inconnu</Badge>
    }
  }

  const getInvoiceStatusBadge = (status: string) => {
    switch (status) {
      case 'paid':
        return <Badge variant="default">Payé</Badge>
      case 'pending':
        return <Badge variant="outline">En attente</Badge>
      case 'failed':
        return <Badge variant="destructive">Échoué</Badge>
      default:
        return <Badge variant="outline">Inconnu</Badge>
    }
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'EUR',
    }).format(amount)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  }

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Facturation et abonnement</h2>
          <p className="text-muted-foreground">
            Gérez votre abonnement, consultez les factures et mettez à jour les méthodes de paiement
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm">
            <RefreshCw className="mr-2 h-4 w-4" />
            Actualiser
          </Button>
        </div>
      </div>

      <Tabs defaultValue="overview" className="space-y-4" onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="overview">Vue d'ensemble</TabsTrigger>
          <TabsTrigger value="invoices">Factures</TabsTrigger>
          <TabsTrigger value="payment-methods">Moyens de paiement</TabsTrigger>
          <TabsTrigger value="usage">Utilisation</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Plan actuel
                </CardTitle>
                <CreditCard className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{currentPlan.name}</div>
                <p className="text-sm text-muted-foreground">
                  {formatCurrency(currentPlan.price)} / {currentPlan.interval === 'month' ? 'mois' : 'an'}
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Prochain paiement
                </CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{formatCurrency(currentPlan.price)}</div>
                <p className="text-sm text-muted-foreground">
                  Le {formatDate(currentPlan.nextBillingDate)}
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Utilisateurs
                </CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {currentPlan.usersUsed} <span className="text-sm font-normal text-muted-foreground">/ {currentPlan.usersIncluded}</span>
                </div>
                <div className="mt-2">
                  <Progress value={(currentPlan.usersUsed / currentPlan.usersIncluded) * 100} className="h-2" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Statut
                </CardTitle>
                <UserCheck className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {getStatusBadge(currentPlan.status)}
                </div>
                <p className="text-sm text-muted-foreground mt-2">
                  {currentPlan.status === 'active' ? 'Actif' : 'Inactif'}
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
            <Card className="col-span-4">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Votre abonnement</CardTitle>
                    <CardDescription>
                      Détails de votre forfait actuel et utilisation
                    </CardDescription>
                  </div>
                  <Button variant="outline" size="sm">
                    Changer de forfait
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium">Forfait {currentPlan.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {formatCurrency(currentPlan.price)} / {currentPlan.interval === 'month' ? 'mois' : 'an'}
                      </p>
                    </div>
                    <Button variant="outline">Gérer l'abonnement</Button>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium">Utilisateurs</p>
                      <p className="text-sm text-muted-foreground">
                        {currentPlan.usersUsed} sur {currentPlan.usersIncluded} utilisateurs
                      </p>
                    </div>
                    <Progress value={(currentPlan.usersUsed / currentPlan.usersIncluded) * 100} className="h-2" />
                    {currentPlan.usersUsed >= currentPlan.usersIncluded && (
                      <p className="text-sm text-destructive">
                        Vous avez atteint la limite d'utilisateurs de votre forfait.
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <p className="text-sm font-medium">Fonctionnalités incluses :</p>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {currentPlan.features.map((feature, i) => (
                        <li key={i} className="flex items-center space-x-2">
                          <svg
                            className="h-4 w-4 text-green-500"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                          <span className="text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="col-span-3">
              <CardHeader>
                <CardTitle>Prochain paiement</CardTitle>
                <CardDescription>
                  Détails de votre prochaine facture
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-muted-foreground">Forfait {currentPlan.name}</p>
                    <p className="text-sm font-medium">{formatCurrency(currentPlan.price)}</p>
                  </div>
                  
                  {currentPlan.usersUsed > currentPlan.usersIncluded && (
                    <div className="flex items-center justify-between">
                      <p className="text-sm text-muted-foreground">Utilisateurs supplémentaires ({currentPlan.usersUsed - currentPlan.usersIncluded})</p>
                      <p className="text-sm font-medium">
                        {formatCurrency((currentPlan.usersUsed - currentPlan.usersIncluded) * 10)}
                      </p>
                    </div>
                  )}
                  
                  <div className="border-t pt-4">
                    <div className="flex items-center justify-between">
                      <p className="font-medium">Total</p>
                      <p className="font-bold">
                        {formatCurrency(
                          currentPlan.usersUsed > currentPlan.usersIncluded
                            ? currentPlan.price + ((currentPlan.usersUsed - currentPlan.usersIncluded) * 10)
                            : currentPlan.price
                        )}
                      </p>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">
                      Facturé le {formatDate(currentPlan.nextBillingDate)}
                    </p>
                  </div>
                  
                  <Button className="w-full mt-4">Payer maintenant</Button>
                  
                  <div className="text-center">
                    <Button variant="link" className="text-muted-foreground h-auto p-0">
                      Télécharger la facture
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="invoices" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Historique des factures</CardTitle>
                  <CardDescription>
                    Consultez et téléchargez vos anciennes factures
                  </CardDescription>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="relative">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                      type="search"
                      placeholder="Rechercher une facture..."
                      className="pl-8 w-[200px]"
                    />
                  </div>
                  <Button variant="outline" size="icon">
                    <Settings className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Facture</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Montant</TableHead>
                    <TableHead>Statut</TableHead>
                    <TableHead className="w-[100px]"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {invoices.map((invoice) => (
                    <TableRow key={invoice.id}>
                      <TableCell className="font-medium">{invoice.id}</TableCell>
                      <TableCell>{formatDate(invoice.date)}</TableCell>
                      <TableCell>{formatCurrency(invoice.amount)}</TableCell>
                      <TableCell>{getInvoiceStatusBadge(invoice.status)}</TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="icon">
                          <Download className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              
              <div className="flex items-center justify-end space-x-2 py-4">
                <div className="text-sm text-muted-foreground">
                  Affichage des factures 1 à {invoices.length} sur {invoices.length}
                </div>
                <Button variant="outline" size="sm" disabled>
                  Précédent
                </Button>
                <Button variant="outline" size="sm" disabled>
                  Suivant
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="payment-methods" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Moyens de paiement</CardTitle>
                  <CardDescription>
                    Gérez vos méthodes de paiement pour les factures récurrentes
                  </CardDescription>
                </div>
                <Button>
                  <Plus className="mr-2 h-4 w-4" />
                  Ajouter un moyen de paiement
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {paymentMethods.map((method) => (
                  <div key={method.id} className="flex items-center justify-between rounded-lg border p-4">
                    <div className="flex items-center space-x-4">
                      <div className="h-10 w-16 rounded-md bg-muted flex items-center justify-center">
                        {method.brand === 'Visa' ? (
                          <span className="font-bold text-sm">VISA</span>
                        ) : (
                          <span className="font-bold text-sm">MC</span>
                        )}
                      </div>
                      <div>
                        <p className="font-medium">{method.brand} •••• {method.last4}</p>
                        <p className="text-sm text-muted-foreground">
                          Expire le {method.expiry}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      {method.isDefault && (
                        <Badge variant="default">Par défaut</Badge>
                      )}
                      <Button variant="outline" size="sm">
                        {method.isDefault ? 'Modifier' : 'Définir par défaut'}
                      </Button>
                      <Button variant="ghost" size="icon">
                        <svg
                          className="h-4 w-4 text-destructive"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                          />
                        </svg>
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-6 rounded-lg border p-4 bg-muted/50">
                <h4 className="font-medium mb-2">Informations de facturation</h4>
                <p className="text-sm text-muted-foreground mb-4">
                  Les informations de facturation sont utilisées pour générer vos factures et peuvent être différentes de vos informations de paiement.
                </p>
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <p className="text-sm font-medium">Nom sur la facture</p>
                    <p className="text-sm">Clinique du Lac</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium">Email de facturation</p>
                    <p className="text-sm">comptabilite@cliniquedulac.fr</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium">Adresse de facturation</p>
                    <p className="text-sm">123 Avenue de la République</p>
                    <p className="text-sm">75001 Paris, France</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium">Numéro de TVA</p>
                    <p className="text-sm">FR12345678901</p>
                  </div>
                </div>
                <Button variant="outline" className="mt-4">
                  Mettre à jour les informations de facturation
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="usage" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Utilisation du service</CardTitle>
              <CardDescription>
                Surveillez votre utilisation des ressources et des fonctionnalités
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Stockage des documents</h4>
                    <p className="text-sm text-muted-foreground">
                      1.2 Go utilisés sur 10 Go (12%)
                    </p>
                  </div>
                  <Button variant="outline" size="sm">
                    Gérer le stockage
                  </Button>
                </div>
                <Progress value={12} className="h-2" />
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Patients actifs</h4>
                    <p className="text-sm text-muted-foreground">
                      156 patients sur 500 inclus (31%)
                    </p>
                  </div>
                  <Button variant="outline" size="sm">
                    Voir les patients
                  </Button>
                </div>
                <Progress value={31} className="h-2" />
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">E-mails envoyés ce mois-ci</h4>
                    <p className="text-sm text-muted-foreground">
                      1,234 e-mails sur 5,000 inclus (25%)
                    </p>
                  </div>
                  <Button variant="outline" size="sm">
                    Voir les statistiques
                  </Button>
                </div>
                <Progress value={25} className="h-2" />
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">SMS envoyés ce mois-ci</h4>
                    <p className="text-sm text-muted-foreground">
                      45 SMS sur 100 inclus (45%)
                    </p>
                  </div>
                  <Button variant="outline" size="sm">
                    Acheter plus de SMS
                  </Button>
                </div>
                <Progress value={45} className="h-2" />
              </div>
              
              <div className="space-y-4 pt-4">
                <h4 className="font-medium">Historique d'utilisation</h4>
                <div className="h-[300px] rounded-lg border flex items-center justify-center bg-muted/50">
                  <p className="text-muted-foreground">Graphique d'utilisation</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

export default BillingPage

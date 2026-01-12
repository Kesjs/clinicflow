'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { toast } from "@/components/ui/use-toast"
import { Calendar, Clock, Mail, MapPin, Phone, Save, Settings2, User, Building, CreditCard, Bell, Lock, FileText, Users, Calendar as CalendarIcon } from 'lucide-react'

// Schéma de validation avec Zod
const clinicFormSchema = z.object({
  clinicName: z.string().min(2, {
    message: "Le nom de la clinique doit contenir au moins 2 caractères.",
  }),
  address: z.string().min(5, {
    message: "L'adresse doit contenir au moins 5 caractères.",
  }),
  city: z.string().min(2, {
    message: "La ville doit contenir au moins 2 caractères.",
  }),
  postalCode: z.string().regex(/^[0-9]{5}$/, {
    message: "Le code postal doit contenir 5 chiffres.",
  }),
  country: z.string().min(2, {
    message: "Le pays est requis.",
  }),
  phone: z.string().min(10, {
    message: "Le numéro de téléphone doit contenir au moins 10 chiffres.",
  }),
  email: z.string().email({
    message: "Veuillez entrer une adresse email valide.",
  }),
  website: z.string().url({
    message: "Veuillez entrer une URL valide.",
  }).optional().or(z.literal('')),
  description: z.string().max(500, {
    message: "La description ne doit pas dépasser 500 caractères.",
  }).optional(),
  timezone: z.string({
    required_error: "Veuillez sélectionner un fuseau horaire.",
  }),
  dateFormat: z.string({
    required_error: "Veuillez sélectionner un format de date.",
  }),
  timeFormat: z.string({
    required_error: "Veuillez sélectionner un format d'heure.",
  }),
  notificationsEnabled: z.boolean().default(true),
  emailNotifications: z.boolean().default(true),
  smsNotifications: z.boolean().default(false),
  appointmentReminder: z.boolean().default(true),
  reminderTime: z.string(),
  paymentMethods: z.array(z.string()).default([]),
  invoicePrefix: z.string().default("FAC"),
  taxRate: z.number().min(0).max(100).default(20),
  currency: z.string().default("EUR"),
  logo: z.any().optional(),
  theme: z.string().default("light"),
})

type ClinicFormValues = z.infer<typeof clinicFormSchema>

// Données factices pour la démo
const timezones = [
  { value: 'europe/paris', label: 'Europe/Paris (UTC+1)' },
  { value: 'europe/london', label: 'Europe/London (UTC+0)' },
  { value: 'america/new_york', label: 'America/New York (UTC-5)' },
  { value: 'asia/tokyo', label: 'Asia/Tokyo (UTC+9)' },
]

const dateFormats = [
  { value: 'dd/MM/yyyy', label: 'JJ/MM/AAAA' },
  { value: 'MM/dd/yyyy', label: 'MM/JJ/AAAA' },
  { value: 'yyyy-MM-dd', label: 'AAAA-MM-JJ' },
  { value: 'dd MMM yyyy', label: 'DD MMM AAAA' },
]

timeFormats: [
  { value: 'HH:mm', label: '24 heures (14:30)' },
  { value: 'hh:mm a', label: '12 heures (2:30 PM)' },
]

const paymentMethods = [
  { id: 'cash', label: 'Espèces' },
  { id: 'credit_card', label: 'Carte de crédit' },
  { id: 'check', label: 'Chèque' },
  { id: 'insurance', label: 'Tiers payant' },
  { id: 'bank_transfer', label: 'Virement bancaire' },
]

export default function SettingsPage() {
  const [isLoading, setIsLoading] = useState(false)
  
  // Données factices pour la pré-remplissage du formulaire
  const defaultValues: Partial<ClinicFormValues> = {
    clinicName: "Clinique du Lac",
    address: "123 Avenue de la République",
    city: "Paris",
    postalCode: "75001",
    country: "France",
    phone: "0123456789",
    email: "contact@cliniquedulac.fr",
    website: "https://cliniquedulac.fr",
    description: "Notre clinique propose des soins de qualité depuis plus de 20 ans.",
    timezone: "europe/paris",
    dateFormat: "dd/MM/yyyy",
    timeFormat: "HH:mm",
    notificationsEnabled: true,
    emailNotifications: true,
    smsNotifications: false,
    appointmentReminder: true,
    reminderTime: "24",
    paymentMethods: ["cash", "credit_card", "insurance"],
    invoicePrefix: "CLINQ",
    taxRate: 20,
    currency: "EUR",
    theme: "light"
  }

  const form = useForm<ClinicFormValues>({
    resolver: zodResolver(clinicFormSchema),
    defaultValues,
  })

  function onSubmit(data: ClinicFormValues) {
    setIsLoading(true)
    
    // Simuler une requête API
    setTimeout(() => {
      console.log(data)
      setIsLoading(false)
      toast({
        title: "Paramètres mis à jour",
        description: "Vos paramètres ont été enregistrés avec succès.",
      })
    }, 1500)
  }

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Paramètres</h2>
          <p className="text-muted-foreground">
            Gérez les paramètres de votre clinique et préférences
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button onClick={form.handleSubmit(onSubmit)} disabled={isLoading}>
            {isLoading ? (
              <>
                <span className="mr-2 h-4 w-4 animate-spin" />
                Enregistrement...
              </>
            ) : (
              <>
                <Save className="mr-2 h-4 w-4" />
                Enregistrer les modifications
              </>
            )}
          </Button>
        </div>
      </div>

      <Tabs defaultValue="general" className="space-y-4">
        <TabsList>
          <TabsTrigger value="general">
            <Settings2 className="mr-2 h-4 w-4" />
            Général
          </TabsTrigger>
          <TabsTrigger value="appointments">
            <CalendarIcon className="mr-2 h-4 w-4" />
            Rendez-vous
          </TabsTrigger>
          <TabsTrigger value="notifications">
            <Bell className="mr-2 h-4 w-4" />
            Notifications
          </TabsTrigger>
          <TabsTrigger value="billing">
            <CreditCard className="mr-2 h-4 w-4" />
            Facturation
          </TabsTrigger>
          <TabsTrigger value="users">
            <Users className="mr-2 h-4 w-4" />
            Utilisateurs
          </TabsTrigger>
          <TabsTrigger value="security">
            <Lock className="mr-2 h-4 w-4" />
            Sécurité
          </TabsTrigger>
        </TabsList>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <TabsContent value="general" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Informations de la clinique</CardTitle>
                  <CardDescription>
                    Ces informations apparaîtront sur les factures et autres documents.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <FormField
                      control={form.control}
                      name="clinicName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Nom de la clinique</FormLabel>
                          <FormControl>
                            <div className="relative">
                              <Building className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                              <Input 
                                placeholder="Nom de la clinique" 
                                className="pl-9"
                                {...field} 
                              />
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email</FormLabel>
                          <FormControl>
                            <div className="relative">
                              <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                              <Input 
                                type="email" 
                                placeholder="contact@exemple.com" 
                                className="pl-9"
                                {...field} 
                              />
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="address"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Adresse</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                            <Input 
                              placeholder="123 Rue de l'Exemple" 
                              className="pl-9"
                              {...field} 
                            />
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="grid gap-4 md:grid-cols-3">
                    <FormField
                      control={form.control}
                      name="postalCode"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Code postal</FormLabel>
                          <FormControl>
                            <Input placeholder="75001" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="city"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Ville</FormLabel>
                          <FormControl>
                            <Input placeholder="Paris" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="country"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Pays</FormLabel>
                          <FormControl>
                            <Input placeholder="France" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Téléphone</FormLabel>
                          <FormControl>
                            <div className="relative">
                              <Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                              <Input 
                                placeholder="01 23 45 67 89" 
                                className="pl-9"
                                {...field} 
                              />
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="website"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Site web</FormLabel>
                          <FormControl>
                            <div className="relative">
                              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">https://</span>
                              <Input 
                                placeholder="votresite.com" 
                                className="pl-20"
                                {...field} 
                                value={field.value?.replace('https://', '')}
                                onChange={(e) => field.onChange(`https://${e.target.value}`)}
                              />
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="description"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Description</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Décrivez votre clinique en quelques mots..."
                            className="min-h-[100px]"
                            {...field}
                          />
                        </FormControl>
                        <FormDescription>
                          Cette description peut être utilisée sur votre page de profil public.
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="logo"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Logo</FormLabel>
                        <div className="flex items-center space-x-4">
                          <div className="h-16 w-16 rounded-md bg-muted flex items-center justify-center">
                            <Building className="h-8 w-8 text-muted-foreground" />
                          </div>
                          <div className="space-y-2
                          ">
                            <Button variant="outline" type="button">
                              Télécharger un logo
                            </Button>
                            <p className="text-sm text-muted-foreground">
                              PNG, JPG ou GIF (max. 2MB)
                            </p>
                          </div>
                        </div>
                      </FormItem>
                    )}
                  />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Préférences régionales</CardTitle>
                  <CardDescription>
                    Définissez les formats de date, d'heure et de devise par défaut.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-4 md:grid-cols-3">
                    <FormField
                      control={form.control}
                      name="timezone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Fuseau horaire</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Sélectionnez un fuseau horaire" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {timezones.map((timezone) => (
                                <SelectItem key={timezone.value} value={timezone.value}>
                                  {timezone.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="dateFormat"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Format de date</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Sélectionnez un format" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {dateFormats.map((format) => (
                                <SelectItem key={format.value} value={format.value}>
                                  {format.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="timeFormat"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Format d'heure</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Sélectionnez un format" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="HH:mm">24 heures (14:30)</SelectItem>
                              <SelectItem value="hh:mm a">12 heures (2:30 PM)</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <FormField
                      control={form.control}
                      name="currency"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Devise</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Sélectionnez une devise" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="EUR">Euro (€)</SelectItem>
                              <SelectItem value="USD">Dollar américain ($)</SelectItem>
                              <SelectItem value="GBP">Livre sterling (£)</SelectItem>
                              <SelectItem value="JPY">Yen japonais (¥)</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="taxRate"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Taux de TVA (%)</FormLabel>
                          <FormControl>
                            <Input 
                              type="number" 
                              min="0" 
                              max="100" 
                              step="0.1"
                              {...field} 
                              onChange={(e) => field.onChange(parseFloat(e.target.value))}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="notifications" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Paramètres de notification</CardTitle>
                  <CardDescription>
                    Configurez comment et quand vous souhaitez recevoir les notifications.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <FormField
                    control={form.control}
                    name="notificationsEnabled"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                        <div className="space-y-0.5">
                          <FormLabel className="text-base">
                            Activer les notifications
                          </FormLabel>
                          <FormDescription>
                            Recevez des alertes importantes concernant votre compte.
                          </FormDescription>
                        </div>
                        <FormControl>
                          <Switch
                            checked={field.value}
                            onCheckedChange={field.onChange}
                          />
                        </FormControl>
                      </FormItem>
                    )}
                  />

                  <div className="space-y-4">
                    <h4 className="text-sm font-medium">Méthodes de notification</h4>
                    
                    <FormField
                      control={form.control}
                      name="emailNotifications"
                      render={({ field }) => (
                        <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                          <div className="space-y-0.5">
                            <FormLabel className="text-base">
                              Notifications par email
                            </FormLabel>
                            <FormDescription>
                              Recevez des notifications par email.
                            </FormDescription>
                          </div>
                          <FormControl>
                            <Switch
                              checked={field.value}
                              onCheckedChange={field.onChange}
                              disabled={!form.watch('notificationsEnabled')}
                            />
                          </FormControl>
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="smsNotifications"
                      render={({ field }) => (
                        <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                          <div className="space-y-0.5">
                            <FormLabel className="text-base">
                              Notifications par SMS
                            </FormLabel>
                            <FormDescription>
                              Recevez des notifications importantes par SMS.
                            </FormDescription>
                          </div>
                          <FormControl>
                            <Switch
                              checked={field.value}
                              onCheckedChange={field.onChange}
                              disabled={!form.watch('notificationsEnabled')}
                            />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="space-y-4 pt-4">
                    <h4 className="text-sm font-medium">Rappels de rendez-vous</h4>
                    
                    <FormField
                      control={form.control}
                      name="appointmentReminder"
                      render={({ field }) => (
                        <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                          <div className="space-y-0.5">
                            <FormLabel className="text-base">
                              Activer les rappels de rendez-vous
                            </FormLabel>
                            <FormDescription>
                              Envoyer des rappels automatiques aux patients avant leurs rendez-vous.
                            </FormDescription>
                          </div>
                          <FormControl>
                            <Switch
                              checked={field.value}
                              onCheckedChange={field.onChange}
                              disabled={!form.watch('notificationsEnabled')}
                            />
                          </FormControl>
                        </FormItem>
                      )}
                    />

                    {form.watch('appointmentReminder') && (
                      <FormField
                        control={form.control}
                        name="reminderTime"
                        render={({ field }) => (
                          <FormItem className="space-y-2">
                            <FormLabel>Envoyer un rappel</FormLabel>
                            <div className="flex items-center space-x-2">
                              <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                  <SelectTrigger className="w-[180px]">
                                    <SelectValue placeholder="Sélectionnez un délai" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  <SelectItem value="1">1 heure avant</SelectItem>
                                  <SelectItem value="2">2 heures avant</SelectItem>
                                  <SelectItem value="6">6 heures avant</SelectItem>
                                  <SelectItem value="12">12 heures avant</SelectItem>
                                  <SelectItem value="24">24 heures avant</SelectItem>
                                  <SelectItem value="48">2 jours avant</SelectItem>
                                  <SelectItem value="72">3 jours avant</SelectItem>
                                  <SelectItem value="168">1 semaine avant</SelectItem>
                                </SelectContent>
                              </Select>
                              <span>avant le rendez-vous</span>
                            </div>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    )}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="billing" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Paramètres de facturation</CardTitle>
                  <CardDescription>
                    Gérez les paramètres de facturation et les méthodes de paiement.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <h4 className="text-sm font-medium">Méthodes de paiement acceptées</h4>
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                      {paymentMethods.map((method) => (
                        <FormField
                          key={method.id}
                          control={form.control}
                          name="paymentMethods"
                          render={({ field }) => (
                            <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                              <FormControl>
                                <input
                                  type="checkbox"
                                  checked={field.value?.includes(method.id)}
                                  onChange={(e) => {
                                    const newValue = e.target.checked
                                      ? [...(field.value || []), method.id]
                                      : field.value?.filter((v: string) => v !== method.id) || []
                                    field.onChange(newValue)
                                  }}
                                  className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                                />
                              </FormControl>
                              <div className="space-y-1 leading-none">
                                <FormLabel>{method.label}</FormLabel>
                              </div>
                            </FormItem>
                          )}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <FormField
                      control={form.control}
                      name="invoicePrefix"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Préfixe de facture</FormLabel>
                          <FormControl>
                            <Input placeholder="CLINQ" {...field} />
                          </FormControl>
                          <FormDescription>
                            Ce préfixe sera utilisé pour les numéros de facture (ex: {field.value}-2023-001).
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="taxRate"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Taux de TVA (%)</FormLabel>
                          <FormControl>
                            <div className="relative">
                              <Input 
                                type="number" 
                                min="0" 
                                max="100" 
                                step="0.1"
                                className="pl-12"
                                {...field} 
                                onChange={(e) => field.onChange(parseFloat(e.target.value))}
                              />
                              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">%</span>
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="pt-4">
                    <h4 className="text-sm font-medium mb-4">Informations de facturation</h4>
                    <div className="rounded-md border p-4 space-y-4">
                      <div className="grid gap-4 md:grid-cols-2">
                        <div>
                          <p className="text-sm text-muted-foreground">Prochaine facture</p>
                          <p className="font-medium">1er novembre 2023</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Montant estimé</p>
                          <p className="font-medium">€99,00 / mois</p>
                        </div>
                      </div>
                      <div className="flex space-x-4">
                        <Button variant="outline">Télécharger la dernière facture</Button>
                        <Button variant="outline">Voir l'historique des paiements</Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="security" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Sécurité</CardTitle>
                  <CardDescription>
                    Gérez les paramètres de sécurité de votre compte.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <h4 className="text-sm font-medium">Authentification à deux facteurs</h4>
                    <div className="rounded-lg border p-4">
                      <div className="flex items-center justify-between">
                            <div>
                              <p className="font-medium">Vérification en deux étapes</p>
                              <p className="text-sm text-muted-foreground">
                                Ajoutez une couche de sécurité supplémentaire à votre compte.
                              </p>
                            </div>
                            <Button variant="outline">Activer</Button>
                          </div>
                    </div>
                  </div>

                  <div className="space-y-4 pt-4">
                    <h4 className="text-sm font-medium">Sessions actives</h4>
                    <div className="space-y-2">
                      {[
                        { id: 1, device: 'MacBook Pro', location: 'Paris, FR', lastActive: 'Maintenant', current: true },
                        { id: 2, device: 'iPhone 13', location: 'Lyon, FR', lastActive: 'Il y a 2 heures', current: false },
                        { id: 3, device: 'Windows PC', location: 'Marseille, FR', lastActive: 'Il y a 1 jour', current: false },
                      ].map((session) => (
                        <div key={session.id} className="flex items-center justify-between rounded-lg border p-4">
                          <div className="space-y-1">
                            <div className="flex items-center space-x-2">
                              <p className="font-medium">{session.device}</p>
                              {session.current && (
                                <Badge variant="outline">Cet appareil</Badge>
                              )}
                            </div>
                            <p className="text-sm text-muted-foreground">
                              {session.location} · {session.lastActive}
                            </p>
                          </div>
                          {!session.current && (
                            <Button variant="outline" size="sm">
                              Déconnecter
                            </Button>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4">
                    <h4 className="text-sm font-medium text-destructive mb-4">Zone de danger</h4>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between rounded-lg border border-destructive/20 p-4">
                        <div>
                          <p className="font-medium">Supprimer le compte</p>
                          <p className="text-sm text-muted-foreground">
                            Une fois supprimé, votre compte et toutes ses données seront définitivement supprimés.
                          </p>
                        </div>
                        <Button variant="destructive">Supprimer le compte</Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </form>
        </Form>
      </Tabs>
    </div>
  )
}

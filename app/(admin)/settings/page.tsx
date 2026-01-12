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
import { Building, Clock, Mail, MapPin, Phone, Save, Settings2, Shield, Users, Calendar as CalendarIcon, FileText, CreditCard, Bell, Lock, Activity } from 'lucide-react'

// Schéma de validation avec Zod
const clinicSettingsSchema = z.object({
  clinicName: z.string().min(2, "Le nom de la clinique doit contenir au moins 2 caractères."),
  address: z.string().min(5, "L'adresse doit contenir au moins 5 caractères."),
  city: z.string().min(2, "La ville doit contenir au moins 2 caractères."),
  postalCode: z.string().regex(/^[0-9]{5}$/, "Le code postal doit contenir 5 chiffres."),
  country: z.string().min(2, "Le pays est requis."),
  phone: z.string().min(10, "Le numéro de téléphone doit contenir au moins 10 chiffres."),
  email: z.string().email("Veuillez entrer une adresse email valide."),
  website: z.string().url("Veuillez entrer une URL valide.").optional().or(z.literal('')),
  description: z.string().max(500, "La description ne doit pas dépasser 500 caractères.").optional(),
  timezone: z.string({
    required_error: "Veuillez sélectionner un fuseau horaire.",
  }),
  dateFormat: z.string({
    required_error: "Veuillez sélectionner un format de date.",
  }),
  timeFormat: z.string({
    required_error: "Veuillez sélectionner un format d'heure.",
  }),
  appointmentDuration: z.number().min(5, "La durée minimale est de 5 minutes."),
  enableOnlineBooking: z.boolean().default(true),
  requireConfirmation: z.boolean().default(true),
  enableSMSReminders: z.boolean().default(true),
  enableEmailReminders: z.boolean().default(true),
  reminderTime: z.string(),
  invoicePrefix: z.string().default("FAC"),
  taxRate: z.number().min(0).max(100).default(20),
  currency: z.string().default("EUR"),
  logo: z.any().optional(),
  primaryColor: z.string().default("#3b82f6"),
  enablePatientPortal: z.boolean().default(true),
  enableTelemedicine: z.boolean().default(true),
  enableInventory: z.boolean().default(true),
  enableBilling: z.boolean().default(true),
  enableReports: z.boolean().default(true),
  enableAuditLog: z.boolean().default(true),
  enableApiAccess: z.boolean().default(false),
  enableTwoFactorAuth: z.boolean().default(true),
  passwordExpiryDays: z.number().min(1).max(365).default(90),
  failedLoginAttempts: z.number().min(1).max(10).default(5),
  sessionTimeout: z.number().min(5).max(1440).default(30),
  enableIpRestriction: z.boolean().default(false),
  allowedIps: z.string().optional(),
  enableMaintenanceMode: z.boolean().default(false),
  maintenanceMessage: z.string().optional(),
})

type ClinicSettingsFormValues = z.infer<typeof clinicSettingsSchema>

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

const timeFormats = [
  { value: 'HH:mm', label: '24 heures (14:30)' },
  { value: 'hh:mm a', label: '12 heures (2:30 PM)' },
]

const appointmentDurations = [
  { value: 15, label: '15 minutes' },
  { value: 20, label: '20 minutes' },
  { value: 30, label: '30 minutes' },
  { value: 45, label: '45 minutes' },
  { value: 60, label: '1 heure' },
  { value: 90, label: '1 heure 30' },
  { value: 120, label: '2 heures' },
]

export default function AdminSettingsPage() {
  const [isLoading, setIsLoading] = useState(false)
  const [activeTab, setActiveTab] = useState('general')
  
  // Données factices pour la pré-remplissage du formulaire
  const defaultValues: Partial<ClinicSettingsFormValues> = {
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
    appointmentDuration: 30,
    enableOnlineBooking: true,
    requireConfirmation: true,
    enableSMSReminders: true,
    enableEmailReminders: true,
    reminderTime: "24",
    invoicePrefix: "CLINQ",
    taxRate: 20,
    currency: "EUR",
    primaryColor: "#3b82f6",
    enablePatientPortal: true,
    enableTelemedicine: true,
    enableInventory: true,
    enableBilling: true,
    enableReports: true,
    enableAuditLog: true,
    enableApiAccess: false,
    enableTwoFactorAuth: true,
    passwordExpiryDays: 90,
    failedLoginAttempts: 5,
    sessionTimeout: 30,
    enableIpRestriction: false,
    allowedIps: "",
    enableMaintenanceMode: false,
    maintenanceMessage: "Notre application est actuellement en maintenance. Veuillez réessayer plus tard.",
  }

  const form = useForm<ClinicSettingsFormValues>({
    resolver: zodResolver(clinicSettingsSchema),
    defaultValues,
  })

  function onSubmit(data: ClinicSettingsFormValues) {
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
          <h2 className="text-3xl font-bold tracking-tight">Paramètres de la clinique</h2>
          <p className="text-muted-foreground">
            Gérez les paramètres généraux et les préférences de votre clinique
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button 
            onClick={form.handleSubmit(onSubmit)} 
            disabled={isLoading}
          >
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

      <Tabs 
        defaultValue="general" 
        className="space-y-4"
        onValueChange={setActiveTab}
        value={activeTab}
      >
        <TabsList className="grid w-full grid-cols-2 h-auto overflow-x-auto md:flex md:flex-wrap">
          <TabsTrigger value="general" className="flex items-center">
            <Settings2 className="mr-2 h-4 w-4" />
            Général
          </TabsTrigger>
          <TabsTrigger value="appointments" className="flex items-center">
            <CalendarIcon className="mr-2 h-4 w-4" />
            Rendez-vous
          </TabsTrigger>
          <TabsTrigger value="notifications" className="flex items-center">
            <Bell className="mr-2 h-4 w-4" />
            Notifications
          </TabsTrigger>
          <TabsTrigger value="billing" className="flex items-center">
            <CreditCard className="mr-2 h-4 w-4" />
            Facturation
          </TabsTrigger>
          <TabsTrigger value="features" className="flex items-center">
            <Activity className="mr-2 h-4 w-4" />
            Fonctionnalités
          </TabsTrigger>
          <TabsTrigger value="security" className="flex items-center">
            <Shield className="mr-2 h-4 w-4" />
            Sécurité
          </TabsTrigger>
          <TabsTrigger value="maintenance" className="flex items-center">
            <Settings2 className="mr-2 h-4 w-4" />
            Maintenance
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
                          <div className="space-y-2">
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
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="appointments" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Paramètres des rendez-vous</CardTitle>
                  <CardDescription>
                    Configurez les préférences pour la prise de rendez-vous.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <FormField
                    control={form.control}
                    name="appointmentDuration"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Durée par défaut des rendez-vous</FormLabel>
                        <Select 
                          onValueChange={(value) => field.onChange(parseInt(value))} 
                          defaultValue={field.value?.toString()}
                        >
                          <FormControl>
                            <SelectTrigger className="w-[200px]">
                              <SelectValue placeholder="Sélectionnez une durée" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {appointmentDurations.map((duration) => (
                              <SelectItem key={duration.value} value={duration.value.toString()}>
                                {duration.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="space-y-4 pt-2">
                    <FormField
                      control={form.control}
                      name="enableOnlineBooking"
                      render={({ field }) => (
                        <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                          <div className="space-y-0.5">
                            <FormLabel className="text-base">
                              Activer la prise de rendez-vous en ligne
                            </FormLabel>
                            <FormDescription>
                              Permettre aux patients de prendre rendez-vous en ligne via le portail patient.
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

                    <FormField
                      control={form.control}
                      name="requireConfirmation"
                      render={({ field }) => (
                        <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                          <div className="space-y-0.5">
                            <FormLabel className="text-base">
                              Exiger une confirmation pour les nouveaux rendez-vous
                            </FormLabel>
                            <FormDescription>
                              Les nouveaux rendez-vous nécessiteront une confirmation avant d'être définitifs.
                            </FormDescription>
                          </div>
                          <FormControl>
                            <Switch
                              checked={field.value}
                              onCheckedChange={field.onChange}
                              disabled={!form.watch('enableOnlineBooking')}
                            />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Heures d'ouverture</CardTitle>
                  <CardDescription>
                    Définissez les heures d'ouverture de votre clinique.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { day: 'Lundi', enabled: true, startTime: '09:00', endTime: '18:00' },
                      { day: 'Mardi', enabled: true, startTime: '09:00', endTime: '18:00' },
                      { day: 'Mercredi', enabled: true, startTime: '09:00', endTime: '18:00' },
                      { day: 'Jeudi', enabled: true, startTime: '09:00', endTime: '18:00' },
                      { day: 'Vendredi', enabled: true, startTime: '09:00', endTime: '18:00' },
                      { day: 'Samedi', enabled: false, startTime: '10:00', endTime: '14:00' },
                      { day: 'Dimanche', enabled: false, startTime: '00:00', endTime: '00:00' },
                    ].map((daySchedule) => (
                      <div key={daySchedule.day} className="flex items-center space-x-4">
                        <div className="w-24">
                          <div className="flex items-center space-x-2">
                            <Switch 
                              id={`${daySchedule.day.toLowerCase()}-enabled`} 
                              defaultChecked={daySchedule.enabled}
                            />
                            <label
                              htmlFor={`${daySchedule.day.toLowerCase()}-enabled`}
                              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                            >
                              {daySchedule.day}
                            </label>
                          </div>
                        </div>
                        <div className="flex-1 flex items-center space-x-2">
                          <Input 
                            type="time" 
                            defaultValue={daySchedule.startTime} 
                            disabled={!daySchedule.enabled}
                            className="w-28"
                          />
                          <span>à</span>
                          <Input 
                            type="time" 
                            defaultValue={daySchedule.endTime} 
                            disabled={!daySchedule.enabled}
                            className="w-28"
                          />
                          <Button variant="outline" size="sm" disabled={!daySchedule.enabled}>
                            <Settings2 className="h-4 w-4 mr-2" />
                            Pauses
                          </Button>
                        </div>
                      </div>
                    ))}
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
                    name="enableEmailReminders"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                        <div className="space-y-0.5">
                          <FormLabel className="text-base">
                            Activer les rappels par email
                          </FormLabel>
                          <FormDescription>
                            Envoyer des rappels automatiques par email aux patients avant leurs rendez-vous.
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

                  <FormField
                    control={form.control}
                    name="enableSMSReminders"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                        <div className="space-y-0.5">
                          <FormLabel className="text-base">
                            Activer les rappels par SMS
                          </FormLabel>
                          <FormDescription>
                            Envoyer des rappels automatiques par SMS aux patients avant leurs rendez-vous.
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

                  {(form.watch('enableEmailReminders') || form.watch('enableSMSReminders')) && (
                    <div className="space-y-4 pl-4 border-l-2 border-muted">
                      <h4 className="font-medium">Paramètres des rappels</h4>
                      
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

                      <div className="pt-2">
                        <h5 className="text-sm font-medium mb-2">Modèle de notification</h5>
                        <div className="space-y-2">
                          <div>
                            <label htmlFor="email-template" className="block text-sm font-medium mb-1">Email</label>
                            <Textarea 
                              id="email-template" 
                              className="min-h-[100px]" 
                              defaultValue="Bonjour {patient_name},

Ceci est un rappel pour votre rendez-vous le {appointment_date} à {appointment_time} avec le Dr. {doctor_name}.

Lieu : {clinic_name}
Adresse : {clinic_address}

Merci de confirmer votre présence en répondant à cet email ou en nous contactant au {clinic_phone}.

Cordialement,
L'équipe {clinic_name}" 
                            />
                          </div>
                          
                          <div>
                            <label htmlFor="sms-template" className="block text-sm font-medium mb-1">SMS</label>
                            <Textarea 
                              id="sms-template" 
                              className="min-h-[80px]" 
                              defaultValue="Rappel : RDV le {appointment_date} à {appointment_time} avec Dr. {doctor_name}. Confirmez au {clinic_phone} si nécessaire."
                            />
                            <p className="text-xs text-muted-foreground mt-1">
                              Limite de 160 caractères
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="billing" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Paramètres de facturation</CardTitle>
                  <CardDescription>
                    Configurez les paramètres de facturation et les informations de paiement.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <h4 className="text-sm font-medium">Informations de facturation</h4>
                    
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
                    </div>

                    <div className="pt-4">
                      <h5 className="text-sm font-medium mb-2">Mentions légales</h5>
                      <Textarea 
                        className="min-h-[100px]" 
                        placeholder="Ajoutez des mentions légales ou des conditions de paiement qui apparaîtront sur vos factures..."
                        defaultValue="Paiement à réception de facture. Tout retard de paiement pourra entraîner des frais de 10% du montant dû."
                      />
                    </div>
                  </div>

                  <div className="space-y-4 pt-4">
                    <h4 className="text-sm font-medium">Méthodes de paiement acceptées</h4>
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                      {[
                        { id: 'cash', name: 'Espèces', enabled: true },
                        { id: 'check', name: 'Chèque', enabled: true },
                        { id: 'credit_card', name: 'Carte bancaire', enabled: true },
                        { id: 'insurance', name: 'Tiers payant', enabled: true },
                      ].map((method) => (
                        <div key={method.id} className="flex items-center space-x-2">
                          <input
                            type="checkbox"
                            id={`payment-${method.id}`}
                            defaultChecked={method.enabled}
                            className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                          />
                          <label
                            htmlFor={`payment-${method.id}`}
                            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                          >
                            {method.name}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4 pt-4">
                    <h4 className="text-sm font-medium">Coordonnées bancaires</h4>
                    <div className="grid gap-4 md:grid-cols-2">
                      <div>
                            <label htmlFor="bank-name" className="block text-sm font-medium mb-1">Nom de la banque</label>
                            <Input id="bank-name" placeholder="Ma Banque" />
                          </div>
                          <div>
                            <label htmlFor="account-name" className="block text-sm font-medium mb-1">Titulaire du compte</label>
                            <Input id="account-name" placeholder="Clinique du Lac" />
                          </div>
                          <div>
                            <label htmlFor="iban" className="block text-sm font-medium mb-1">IBAN</label>
                            <Input id="iban" placeholder="FR76 XXXX XXXX XXXX XXXX XXXX XXX" />
                          </div>
                          <div>
                            <label htmlFor="bic" className="block text-sm font-medium mb-1">BIC/SWIFT</label>
                            <Input id="bic" placeholder="XXXXXXXXXXX" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="features" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Fonctionnalités</CardTitle>
                    <CardDescription>
                      Activez ou désactivez les fonctionnalités de l'application.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-4">
                      <h4 className="text-sm font-medium">Modules principaux</h4>
                      
                      <div className="space-y-2">
                        <FormField
                          control={form.control}
                          name="enablePatientPortal"
                          render={({ field }) => (
                            <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                              <div className="space-y-0.5">
                                <FormLabel className="text-base">
                                  Portail patient
                                </FormLabel>
                                <FormDescription>
                                  Permettre aux patients de prendre rendez-vous en ligne et d'accéder à leurs documents.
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

                        <FormField
                          control={form.control}
                          name="enableTelemedicine"
                          render={({ field }) => (
                            <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                              <div className="space-y-0.5">
                                <FormLabel className="text-base">
                                  Télémédecine
                                </FormLabel>
                                <FormDescription>
                                  Activer les consultations vidéo en ligne avec vos patients.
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

                        <FormField
                          control={form.control}
                          name="enableInventory"
                          render={({ field }) => (
                            <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                              <div className="space-y-0.5">
                                <FormLabel className="text-base">
                                  Gestion des stocks
                                </FormLabel>
                                <FormDescription>
                                  Suivez votre inventaire de médicaments et de fournitures médicales.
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

                        <FormField
                          control={form.control}
                          name="enableBilling"
                          render={({ field }) => (
                            <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                              <div className="space-y-0.5">
                                <FormLabel className="text-base">
                                  Facturation
                                </FormLabel>
                                <FormDescription>
                                  Générez des factures et gérez les paiements des patients.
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

                        <FormField
                          control={form.control}
                          name="enableReports"
                          render={({ field }) => (
                            <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                              <div className="space-y-0.5">
                                <FormLabel className="text-base">
                                  Rapports avancés
                                </FormLabel>
                                <FormDescription>
                                  Accédez à des analyses détaillées sur l'activité de votre clinique.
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
                      </div>
                    </div>

                    <div className="space-y-4 pt-4">
                      <h4 className="text-sm font-medium">Fonctionnalités avancées</h4>
                      
                      <div className="space-y-2">
                        <FormField
                          control={form.control}
                          name="enableAuditLog"
                          render={({ field }) => (
                            <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                              <div className="space-y-0.5">
                                <FormLabel className="text-base">
                                  Journal d'audit
                                </FormLabel>
                                <FormDescription>
                                  Enregistrez toutes les actions des utilisateurs à des fins de sécurité et de conformité.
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

                        <FormField
                          control={form.control}
                          name="enableApiAccess"
                          render={({ field }) => (
                            <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                              <div className="space-y-0.5">
                                <FormLabel className="text-base">
                                  Accès API
                                </FormLabel>
                                <FormDescription>
                                  Activez l'API REST pour l'intégration avec d'autres systèmes.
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
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="security" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Paramètres de sécurité</CardTitle>
                    <CardDescription>
                      Configurez les paramètres de sécurité de votre application.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-4">
                      <h4 className="text-sm font-medium">Authentification</h4>
                      
                      <div className="space-y-2">
                        <FormField
                          control={form.control}
                          name="enableTwoFactorAuth"
                          render={({ field }) => (
                            <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                              <div className="space-y-0.5">
                                <FormLabel className="text-base">
                                  Authentification à deux facteurs (2FA)
                                </FormLabel>
                                <FormDescription>
                                  Exiger une vérification en deux étapes pour toutes les connexions.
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

                        <FormField
                          control={form.control}
                          name="passwordExpiryDays"
                          render={({ field }) => (
                            <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                              <div className="space-y-0.5">
                                <FormLabel className="text-base">
                                  Expiration du mot de passe
                                </FormLabel>
                                <FormDescription>
                                  Nombre de jours avant l'expiration du mot de passe.
                                </FormDescription>
                              </div>
                              <div className="flex items-center space-x-2">
                                <Input 
                                  type="number" 
                                  min="1" 
                                  max="365" 
                                  className="w-24" 
                                  {...field}
                                  onChange={(e) => field.onChange(parseInt(e.target.value))}
                                />
                                <span className="text-sm text-muted-foreground">jours</span>
                              </div>
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="failedLoginAttempts"
                          render={({ field }) => (
                            <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                              <div className="space-y-0.5">
                                <FormLabel className="text-base">
                                  Tentatives de connexion échouées
                                </FormLabel>
                                <FormDescription>
                                  Nombre de tentatives de connexion échouées avant verrouillage du compte.
                                </FormDescription>
                              </div>
                              <div className="flex items-center space-x-2">
                                <Input 
                                  type="number" 
                                  min="1" 
                                  max="10" 
                                  className="w-24" 
                                  {...field}
                                  onChange={(e) => field.onChange(parseInt(e.target.value))}
                                />
                                <span className="text-sm text-muted-foreground">tentatives</span>
                              </div>
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="sessionTimeout"
                          render={({ field }) => (
                            <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                              <div className="space-y-0.5">
                                <FormLabel className="text-base">
                                  Délai d'inactivité de session
                                </FormLabel>
                                <FormDescription>
                                  Temps d'inactivité avant déconnexion automatique.
                                </FormDescription>
                              </div>
                              <div className="flex items-center space-x-2">
                                <Input 
                                  type="number" 
                                  min="5" 
                                  max="1440" 
                                  className="w-24" 
                                  {...field}
                                  onChange={(e) => field.onChange(parseInt(e.target.value))}
                                />
                                <span className="text-sm text-muted-foreground">minutes</span>
                              </div>
                            </FormItem>
                          )}
                        />
                      </div>
                    </div>

                    <div className="space-y-4 pt-4">
                      <h4 className="text-sm font-medium">Restrictions d'accès</h4>
                      
                      <div className="space-y-2">
                        <FormField
                          control={form.control}
                          name="enableIpRestriction"
                          render={({ field }) => (
                            <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                              <div className="space-y-0.5">
                                <FormLabel className="text-base">
                                  Restreindre l'accès par adresse IP
                                </FormLabel>
                                <FormDescription>
                                  N'autoriser l'accès qu'à partir d'adresses IP spécifiques.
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

                        {form.watch('enableIpRestriction') && (
                          <FormField
                            control={form.control}
                            name="allowedIps"
                            render={({ field }) => (
                              <FormItem className="space-y-2 pl-4">
                                <FormLabel>Adresses IP autorisées</FormLabel>
                                <FormControl>
                                  <Textarea
                                    placeholder="192.168.1.1\n10.0.0.1/24"
                                    className="min-h-[100px] font-mono text-sm"
                                    {...field}
                                  />
                                </FormControl>
                                <FormDescription>
                                  Une adresse IP par ligne. Les plages CIDR sont acceptées (ex: 192.168.1.0/24).
                                </FormDescription>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="maintenance" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Maintenance</CardTitle>
                    <CardDescription>
                      Gérer les paramètres de maintenance de l'application.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-4">
                      <FormField
                        control={form.control}
                        name="enableMaintenanceMode"
                        render={({ field }) => (
                          <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                            <div className="space-y-0.5">
                              <FormLabel className="text-base">
                                Mode maintenance
                              </FormLabel>
                              <FormDescription>
                                Activez le mode maintenance pour restreindre l'accès à l'application aux administrateurs uniquement.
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

                      {form.watch('enableMaintenanceMode') && (
                        <div className="space-y-4 pl-4 border-l-2 border-muted">
                          <FormField
                            control={form.control}
                            name="maintenanceMessage"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Message de maintenance</FormLabel>
                                <FormControl>
                                  <Textarea
                                    placeholder="Notre application est actuellement en maintenance. Veuillez réessayer plus tard."
                                    className="min-h-[100px]"
                                    {...field}
                                  />
                                </FormControl>
                                <FormDescription>
                                  Ce message s'affichera aux utilisateurs non administrateurs pendant la maintenance.
                                </FormDescription>
                                <FormMessage />
                              </FormItem>
                            )}
                          />

                          <div className="pt-2">
                            <h5 className="text-sm font-medium mb-2">Aperçu du message</h5>
                            <div className="rounded-lg border p-6 bg-muted/50">
                              <div className="text-center space-y-2">
                                <h3 className="text-2xl font-bold">Maintenance en cours</h3>
                                <p className="text-muted-foreground">
                                  {form.watch('maintenanceMessage') || 'Notre application est actuellement en maintenance. Veuillez réessayer plus tard.'}
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="space-y-4 pt-4">
                      <h4 className="text-sm font-medium">Sauvegarde et restauration</h4>
                      
                      <div className="grid gap-4 md:grid-cols-2">
                        <Card>
                          <CardHeader>
                            <CardTitle className="text-lg">Sauvegarde des données</CardTitle>
                            <CardDescription>
                              Créez une sauvegarde complète de vos données.
                            </CardDescription>
                          </CardHeader>
                          <CardContent>
                            <div className="space-y-4">
                              <p className="text-sm text-muted-foreground">
                                La dernière sauvegarde a été effectuée le 25/10/2023 à 02:00.
                              </p>
                              <div className="flex flex-wrap gap-2">
                                <Button>
                                  <Download className="mr-2 h-4 w-4" />
                                  Sauvegarder maintenant
                                </Button>
                                <Button variant="outline">
                                  Planifier une sauvegarde
                                </Button>
                              </div>
                            </div>
                          </CardContent>
                        </Card>

                        <Card>
                          <CardHeader>
                            <CardTitle className="text-lg">Restauration</CardTitle>
                            <CardDescription>
                              Restaurez vos données à partir d'une sauvegarde.
                            </CardDescription>
                          </CardHeader>
                          <CardContent>
                            <div className="space-y-4">
                              <p className="text-sm text-muted-foreground">
                                Téléchargez un fichier de sauvegarde pour restaurer vos données.
                              </p>
                              <div className="space-y-2">
                                <Input id="backup-file" type="file" />
                                <Button variant="outline" className="w-full">
                                  Restaurer à partir du fichier
                                </Button>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                    </div>

                    <div className="pt-4">
                      <h4 className="text-sm font-medium text-destructive mb-4">Zone de danger</h4>
                      <div className="space-y-4">
                        <div className="flex flex-row items-center justify-between rounded-lg border border-destructive/20 p-4">
                          <div>
                            <p className="font-medium">Réinitialiser les paramètres</p>
                            <p className="text-sm text-muted-foreground">
                              Réinitialisez tous les paramètres aux valeurs par défaut.
                            </p>
                          </div>
                          <Button variant="destructive">Réinitialiser</Button>
                        </div>
                        
                        <div className="flex flex-row items-center justify-between rounded-lg border border-destructive/20 p-4">
                          <div>
                            <p className="font-medium">Supprimer toutes les données</p>
                            <p className="text-sm text-muted-foreground">
                              Cette action est irréversible. Toutes les données seront définitivement supprimées.
                            </p>
                          </div>
                          <Button variant="destructive" disabled>
                            Supprimer toutes les données
                          </Button>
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
  
  export default AdminSettingsPage

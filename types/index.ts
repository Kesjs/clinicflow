import { siteConfig } from "@/lib/config"

export type SiteConfig = typeof siteConfig
export type NavItem = {
  title: string
  href: string
  disabled?: boolean
  external?: boolean
  icon?: string
  label?: string
  description?: string
}

export type NavItemWithChildren = NavItem & {
  items: NavItemWithChildren[]
}

export type NavItemWithOptionalChildren = NavItem & {
  items?: NavItemWithChildren[]
}

export type SidebarNavItem = NavItemWithChildren

export type DashboardConfig = {
  sidebarNav: SidebarNavItem[]
}

export type SubscriptionPlan = {
  name: string
  description: string
  stripePriceId: string
  monthlyPrice?: number
  yearlyPrice?: number
  features: string[]
  isPopular?: boolean
}

export type User = {
  id: string
  name: string
  email: string
  image?: string
  role: string
  clinicId: string
}

export type Patient = {
  id: string
  firstName: string
  lastName: string
  email: string
  phone: string
  dateOfBirth: string
  gender: string
  address: string
  city: string
  zipCode: string
  country: string
  insuranceNumber: string
  medicalHistory: string
  allergies: string
  medications: string
  createdAt: string
  updatedAt: string
}

export type Appointment = {
  id: string
  patientId: string
  doctorId: string
  title: string
  description: string
  start: string
  end: string
  status: 'scheduled' | 'confirmed' | 'completed' | 'cancelled' | 'no-show'
  type: string
  notes: string
  createdAt: string
  updatedAt: string
}

export type Prescription = {
  id: string
  patientId: string
  doctorId: string
  medication: string
  dosage: string
  frequency: string
  duration: string
  instructions: string
  startDate: string
  endDate: string
  status: 'active' | 'completed' | 'cancelled'
  notes: string
  createdAt: string
  updatedAt: string
}

export type Invoice = {
  id: string
  patientId: string
  appointmentId?: string
  invoiceNumber: string
  issueDate: string
  dueDate: string
  status: 'draft' | 'sent' | 'paid' | 'overdue' | 'cancelled'
  items: {
    description: string
    quantity: number
    unitPrice: number
    amount: number
  }[]
  subtotal: number
  tax: number
  discount: number
  total: number
  notes: string
  createdAt: string
  updatedAt: string
}

export type Clinic = {
  id: string
  name: string
  email: string
  phone: string
  address: string
  city: string
  zipCode: string
  country: string
  taxId: string
  logo: string
  timezone: string
  currency: string
  settings: Record<string, any>
  subscription: {
    plan: string
    status: string
    currentPeriodEnd: string
  }
  createdAt: string
  updatedAt: string
}

'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import { 
  LayoutDashboard, 
  Users, 
  Calendar, 
  FileText, 
  CreditCard, 
  Stethoscope, 
  LineChart, 
  Package, 
  Settings, 
  LogOut,
  Menu,
  X,
  ChevronDown,
  ChevronRight
} from 'lucide-react'
import { useState } from 'react'

type NavItem = {
  title: string
  href: string
  icon: React.ReactNode
  active?: boolean
  children?: NavItem[]
}

export function Sidebar() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)
  const [expandedItems, setExpandedItems] = useState<Record<string, boolean>>({})

  const toggleItem = (title: string) => {
    setExpandedItems(prev => ({
      ...prev,
      [title]: !prev[title]
    }))
  }

  const navItems: NavItem[] = [
    {
      title: 'Tableau de bord',
      href: '/dashboard',
      icon: <LayoutDashboard className="h-5 w-5" />,
    },
    {
      title: 'Patients',
      href: '/patients',
      icon: <Users className="h-5 w-5" />,
    },
    {
      title: 'Rendez-vous',
      href: '/appointments',
      icon: <Calendar className="h-5 w-5" />,
    },
    {
      title: 'Ordonnances',
      href: '/prescriptions',
      icon: <FileText className="h-5 w-5" />,
    },
    {
      title: 'Facturation',
      href: '/billing',
      icon: <CreditCard className="h-5 w-5" />,
    },
    {
      title: 'Télémédecine',
      href: '/telemedicine',
      icon: <Stethoscope className="h-5 w-5" />,
    },
    {
      title: 'Analytiques',
      href: '/analytics',
      icon: <LineChart className="h-5 w-5" />,
      children: [
        { title: 'Vue d\'ensemble', href: '/analytics/overview', icon: <div className="h-2 w-2 rounded-full bg-muted-foreground" /> },
        { title: 'Performances', href: '/analytics/performance', icon: <div className="h-2 w-2 rounded-full bg-muted-foreground" /> },
        { title: 'Rapports', href: '/analytics/reports', icon: <div className="h-2 w-2 rounded-full bg-muted-foreground" /> },
      ]
    },
    {
      title: 'Stock',
      href: '/inventory',
      icon: <Package className="h-5 w-5" />,
    },
    {
      title: 'Paramètres',
      href: '/settings',
      icon: <Settings className="h-5 w-5" />,
    },
  ]

  const renderNavItem = (item: NavItem, level = 0) => {
    const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`)
    const hasChildren = item.children && item.children.length > 0
    const isExpanded = expandedItems[item.title] ?? false

    return (
      <div key={item.href} className="space-y-1">
        <div className="flex items-center">
          <Link
            href={item.href}
            className={cn(
              'flex items-center w-full px-3 py-2 text-sm font-medium rounded-md transition-colors',
              isActive
                ? 'bg-primary/10 text-primary'
                : 'text-muted-foreground hover:bg-muted/50',
              level > 0 ? 'pl-8' : ''
            )}
          >
            <span className="mr-3">{item.icon}</span>
            <span>{item.title}</span>
            {hasChildren && (
              <Button
                variant="ghost"
                size="icon"
                className="ml-auto h-6 w-6 p-0"
                onClick={(e) => {
                  e.preventDefault()
                  e.stopPropagation()
                  toggleItem(item.title)
                }}
              >
                {isExpanded ? (
                  <ChevronDown className="h-4 w-4" />
                ) : (
                  <ChevronRight className="h-4 w-4" />
                )}
                <span className="sr-only">Toggle</span>
              </Button>
            )}
          </Link>
        </div>
        
        {hasChildren && isExpanded && (
          <div className="mt-1 space-y-1">
            {item.children?.map((child) => renderNavItem(child, level + 1))}
          </div>
        )}
      </div>
    )
  }

  return (
    <>
      {/* Mobile menu button */}
      <Button
        variant="ghost"
        size="icon"
        className="md:hidden fixed top-4 left-4 z-50"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        <span className="sr-only">Toggle menu</span>
      </Button>

      {/* Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40 bg-background/80 backdrop-blur-sm md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed top-0 left-0 z-40 w-64 h-screen border-r transition-transform md:translate-x-0',
          isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        )}
      >
        <div className="flex h-full flex-col overflow-hidden bg-background">
          <div className="flex h-16 items-center border-b px-4">
            <Link href="/dashboard" className="flex items-center space-x-2">
              <Stethoscope className="h-6 w-6 text-primary" />
              <span className="text-xl font-bold">ClinicFlow</span>
            </Link>
          </div>

          <ScrollArea className="flex-1 px-3 py-4">
            <nav className="space-y-1">
              {navItems.map((item) => renderNavItem(item))}
            </nav>
          </ScrollArea>

          <div className="border-t p-4">
            <div className="flex items-center space-x-4">
              <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center">
                <span className="text-sm font-medium">JD</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">Dr. Jean Dupont</p>
                <p className="text-xs text-muted-foreground truncate">Médecin généraliste</p>
              </div>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <LogOut className="h-4 w-4" />
                <span className="sr-only">Déconnexion</span>
              </Button>
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}

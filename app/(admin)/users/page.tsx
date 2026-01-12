'use client'

import { useState } from 'react'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { MoreHorizontal, Search, UserPlus, Mail, UserCog, Lock, Trash2 } from "lucide-react"

type User = {
  id: string
  name: string
  email: string
  role: 'admin' | 'doctor' | 'nurse' | 'receptionist' | 'patient'
  status: 'active' | 'inactive' | 'pending'
  lastLogin: string
  clinic: string
}

export default function UsersPage() {
  const [searchTerm, setSearchTerm] = useState('')
  
  // Données factices pour la démo
  const users: User[] = [
    {
      id: '1',
      name: 'Dr. Sophie Martin',
      email: 'sophie.martin@clinique.com',
      role: 'doctor',
      status: 'active',
      lastLogin: '2023-10-15T09:30:00',
      clinic: 'Clinique du Lac'
    },
    {
      id: '2',
      name: 'Dr. Thomas Leroy',
      email: 'thomas.leroy@clinique.com',
      role: 'doctor',
      status: 'active',
      lastLogin: '2023-10-15T08:15:00',
      clinic: 'Clinique du Lac'
    },
    {
      id: '3',
      name: 'Julie Bernard',
      email: 'julie.bernard@clinique.com',
      role: 'nurse',
      status: 'active',
      lastLogin: '2023-10-14T14:20:00',
      clinic: 'Clinique du Lac'
    },
    {
      id: '4',
      name: 'Marie Dubois',
      email: 'marie.dubois@clinique.com',
      role: 'receptionist',
      status: 'active',
      lastLogin: '2023-10-15T07:45:00',
      clinic: 'Clinique du Lac'
    },
    {
      id: '5',
      name: 'Admin Système',
      email: 'admin@clinique.com',
      role: 'admin',
      status: 'active',
      lastLogin: '2023-10-15T10:05:00',
      clinic: 'Toutes les cliniques'
    },
    {
      id: '6',
      name: 'Dr. Pierre Moreau',
      email: 'pierre.moreau@clinique.com',
      role: 'doctor',
      status: 'inactive',
      lastLogin: '2023-09-28T16:30:00',
      clinic: 'Clinique du Parc'
    },
    {
      id: '7',
      name: 'Nouvel Utilisateur',
      email: 'nouveau@exemple.com',
      role: 'receptionist',
      status: 'pending',
      lastLogin: 'Jamais',
      clinic: 'Clinique du Lac'
    }
  ]

  const filteredUsers = users.filter(user => 
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.clinic.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge variant="default">Actif</Badge>
      case 'inactive':
        return <Badge variant="secondary">Inactif</Badge>
      case 'pending':
        return <Badge variant="outline">En attente</Badge>
      default:
        return <Badge variant="outline">Inconnu</Badge>
    }
  }

  const getRoleBadge = (role: string) => {
    switch (role) {
      case 'admin':
        return <Badge variant="destructive">Administrateur</Badge>
      case 'doctor':
        return <Badge variant="default">Médecin</Badge>
      case 'nurse':
        return <Badge variant="secondary">Infirmier(ère)</Badge>
      case 'receptionist':
        return <Badge variant="outline">Secrétaire</Badge>
      case 'patient':
        return <Badge variant="outline">Patient</Badge>
      default:
        return <Badge variant="outline">{role}</Badge>
    }
  }

  const formatLastLogin = (dateString: string) => {
    if (dateString === 'Jamais') return 'Jamais connecté'
    
    const date = new Date(dateString)
    const now = new Date()
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60))
    
    if (diffInHours < 24) {
      return `Il y a ${diffInHours} heure${diffInHours > 1 ? 's' : ''}`
    } else {
      return `Le ${date.toLocaleDateString('fr-FR')} à ${date.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}`
    }
  }

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Gestion des utilisateurs</h2>
          <p className="text-muted-foreground">
            Gérez les comptes des utilisateurs et leurs autorisations
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Rechercher un utilisateur..."
              className="pl-8 w-[200px] lg:w-[300px]"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Button>
            <UserPlus className="mr-2 h-4 w-4" />
            Nouvel utilisateur
          </Button>
        </div>
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Utilisateur</TableHead>
              <TableHead>Rôle</TableHead>
              <TableHead>Statut</TableHead>
              <TableHead>Clinique</TableHead>
              <TableHead>Dernière connexion</TableHead>
              <TableHead className="w-[50px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredUsers.length > 0 ? (
              filteredUsers.map((user) => (
                <TableRow key={user.id}>
                  <TableCell className="font-medium">
                    <div className="flex items-center space-x-3">
                      <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center">
                        <span className="text-sm font-medium">
                          {user.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div>
                        <div>{user.name}</div>
                        <div className="text-sm text-muted-foreground">{user.email}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>{getRoleBadge(user.role)}</TableCell>
                  <TableCell>{getStatusBadge(user.status)}</TableCell>
                  <TableCell>{user.clinic}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {formatLastLogin(user.lastLogin)}
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                          <span className="sr-only">Ouvrir le menu</span>
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>
                          <UserCog className="mr-2 h-4 w-4" />
                          <span>Modifier le profil</span>
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Mail className="mr-2 h-4 w-4" />
                          <span>Envoyer un message</span>
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Lock className="mr-2 h-4 w-4" />
                          <span>Réinitialiser le mot de passe</span>
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">
                          <Trash2 className="mr-2 h-4 w-4" />
                          <span>Supprimer l'utilisateur</span>
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={6} className="h-24 text-center">
                  Aucun utilisateur trouvé
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <div className="flex items-center justify-between px-2">
        <div className="text-sm text-muted-foreground">
          Affichage de <span className="font-medium">1</span> à <span className="font-medium">{filteredUsers.length}</span> sur{' '}
          <span className="font-medium">{users.length}</span> utilisateurs
        </div>
        <div className="flex items-center space-x-2
        ">
          <Button variant="outline" size="sm" disabled>
            Précédent
          </Button>
          <Button variant="outline" size="sm" disabled>
            Suivant
          </Button>
        </div>
      </div>
    </div>
  )
}

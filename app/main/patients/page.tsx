import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search, Plus, Filter, Download, MoreHorizontal, Mail, Phone, UserPlus } from "lucide-react"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

type Patient = {
  id: string
  name: string
  email: string
  phone: string
  lastVisit: string
  nextAppointment?: string
  status: 'active' | 'inactive'
  medicalRecord: {
    bloodType?: string
    allergies?: string[]
    conditions?: string[]
  }
}

// Données factices pour la démo
const patients: Patient[] = [
  {
    id: 'PT1001',
    name: 'Martin Dupont',
    email: 'martin.dupont@example.com',
    phone: '06 12 34 56 78',
    lastVisit: '2023-10-15',
    nextAppointment: '2023-11-20',
    status: 'active',
    medicalRecord: {
      bloodType: 'A+',
      allergies: ['Pollen', 'Pénicilline'],
      conditions: ['Hypertension']
    }
  },
  {
    id: 'PT1002',
    name: 'Sophie Martin',
    email: 'sophie.martin@example.com',
    phone: '06 23 45 67 89',
    lastVisit: '2023-10-10',
    status: 'active',
    medicalRecord: {
      bloodType: 'O-',
      allergies: [],
      conditions: ['Diabète de type 2']
    }
  },
  {
    id: 'PT1003',
    name: 'Thomas Leroy',
    email: 'thomas.leroy@example.com',
    phone: '07 87 65 43 21',
    lastVisit: '2023-09-28',
    nextAppointment: '2023-11-05',
    status: 'inactive',
    medicalRecord: {
      bloodType: 'B+',
      allergies: ['Arachides'],
      conditions: []
    }
  },
  {
    id: 'PT1004',
    name: 'Julie Bernard',
    email: 'julie.bernard@example.com',
    phone: '06 98 76 54 32',
    lastVisit: '2023-10-18',
    nextAppointment: '2023-11-22',
    status: 'active',
    medicalRecord: {
      bloodType: 'AB+',
      allergies: ['Aspirine'],
      conditions: ['Asthme']
    }
  },
  {
    id: 'PT1005',
    name: 'Pierre Dubois',
    email: 'pierre.dubois@example.com',
    phone: '07 65 43 21 09',
    lastVisit: '2023-08-15',
    status: 'inactive',
    medicalRecord: {
      bloodType: 'A-',
      allergies: ['Latex'],
      conditions: ['Hypertension']
    }
  }
]

export default function PatientsPage() {
  const activePatients = patients.filter(patient => patient.status === 'active')
  const inactivePatients = patients.filter(patient => patient.status === 'inactive')

  return (
    <div className="flex flex-col">
      <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
        <div className="flex items-center justify-between space-y-2">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Patients</h2>
            <p className="text-muted-foreground">
              Gérez les dossiers de vos patients en toute simplicité
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm" className="ml-auto">
              <Download className="mr-2 h-4 w-4" />
              Exporter
            </Button>
            <Button size="sm">
              <Plus className="mr-2 h-4 w-4" />
              Nouveau patient
            </Button>
          </div>
        </div>

        <Tabs defaultValue="all" className="space-y-4">
          <div className="flex items-center justify-between">
            <TabsList>
              <TabsTrigger value="all">Tous</TabsTrigger>
              <TabsTrigger value="active">Actifs</TabsTrigger>
              <TabsTrigger value="inactive">Inactifs</TabsTrigger>
            </TabsList>
            <div className="flex items-center space-x-2
            ">
              <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Rechercher un patient..."
                  className="w-full rounded-lg bg-background pl-8 md:w-[200px] lg:w-[336px]"
                />
              </div>
              <Button variant="outline" size="sm">
                <Filter className="mr-2 h-4 w-4" />
                Filtres
              </Button>
            </div>
          </div>

          <TabsContent value="all" className="space-y-4">
            <PatientsTable patients={patients} />
          </TabsContent>
          <TabsContent value="active" className="space-y-4">
            <PatientsTable patients={activePatients} />
          </TabsContent>
          <TabsContent value="inactive" className="space-y-4">
            <PatientsTable patients={inactivePatients} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

function PatientsTable({ patients }: { patients: Patient[] }) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Liste des patients</CardTitle>
            <CardDescription>
              {patients.length} {patients.length > 1 ? 'patients trouvés' : 'patient trouvé'}
            </CardDescription>
          </div>
          <div className="flex space-x-2">
            <Button variant="outline" size="sm" className="h-8">
              <UserPlus className="mr-2 h-3.5 w-3.5" />
              Inviter des patients
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Nom</TableHead>
              <TableHead>Contact</TableHead>
              <TableHead>Dernière visite</TableHead>
              <TableHead>Prochain RDV</TableHead>
              <TableHead>Groupe sanguin</TableHead>
              <TableHead>Statut</TableHead>
              <TableHead className="w-[50px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {patients.map((patient) => (
              <TableRow key={patient.id}>
                <TableCell className="font-medium">
                  <Link href={`/patients/${patient.id}`} className="hover:underline">
                    {patient.name}
                  </Link>
                  <div className="text-xs text-muted-foreground">ID: {patient.id}</div>
                </TableCell>
                <TableCell>
                  <div className="flex flex-col space-y-1">
                    <div className="flex items-center">
                      <Mail className="mr-2 h-3.5 w-3.5 text-muted-foreground" />
                      <span className="text-sm">{patient.email}</span>
                    </div>
                    <div className="flex items-center">
                      <Phone className="mr-2 h-3.5 w-3.5 text-muted-foreground" />
                      <span className="text-sm">{patient.phone}</span>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  {new Date(patient.lastVisit).toLocaleDateString('fr-FR', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                  })}
                </TableCell>
                <TableCell>
                  {patient.nextAppointment ? (
                    new Date(patient.nextAppointment).toLocaleDateString('fr-FR', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                    })
                  ) : (
                    <span className="text-muted-foreground">Aucun RDV</span>
                  )}
                </TableCell>
                <TableCell>
                  {patient.medicalRecord.bloodType || '-'}
                </TableCell>
                <TableCell>
                  <Badge variant={patient.status === 'active' ? 'default' : 'secondary'}>
                    {patient.status === 'active' ? 'Actif' : 'Inactif'}
                  </Badge>
                </TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button aria-haspopup="true" size="icon" variant="ghost">
                        <MoreHorizontal className="h-4 w-4" />
                        <span className="sr-only">Menu</span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuLabel>Actions</DropdownMenuLabel>
                      <DropdownMenuItem asChild>
                        <Link href={`/patients/${patient.id}`}>Voir le dossier</Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem>Prendre un RDV</DropdownMenuItem>
                      <DropdownMenuItem>Envoyer un message</DropdownMenuItem>
                      <DropdownMenuItem className="text-destructive">
                        Archiver
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}

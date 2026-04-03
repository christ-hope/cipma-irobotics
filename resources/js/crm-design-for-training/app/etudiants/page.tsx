"use client"

import { useState } from "react"
import { Users, Search, Filter, Eye, Mail, Phone, Plus } from "lucide-react"
import { AdminLayout } from "@/components/admin-layout"
import { StatCard } from "@/components/stat-card"
import { StatusBadge, formatDate } from "@/lib/status-helpers"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { students } from "@/lib/mock-data"
import type { Student } from "@/lib/mock-data"

export default function EtudiantsPage() {
  const [search, setSearch] = useState("")
  const [filterStatus, setFilterStatus] = useState<string>("all")
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null)
  const [detailOpen, setDetailOpen] = useState(false)

  const filtered = students.filter((s) => {
    const matchSearch = `${s.prenom} ${s.nom} ${s.email}`
      .toLowerCase()
      .includes(search.toLowerCase())
    const matchStatus = filterStatus === "all" || s.statut === filterStatus
    return matchSearch && matchStatus
  })

  const stats = {
    total: students.length,
    actifs: students.filter((s) => s.statut === "actif").length,
    diplomes: students.filter((s) => s.statut === "diplome").length,
    suspendus: students.filter((s) => s.statut === "suspendu").length,
  }

  return (
    <AdminLayout title="Etudiants" breadcrumbs={[{ label: "Etudiants" }]}>
      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Etudiants</h1>
            <p className="text-sm text-muted-foreground">
              Gestion des dossiers etudiants
            </p>
          </div>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Ajouter un etudiant
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard title="Total etudiants" value={stats.total} icon={Users} />
          <StatCard
            title="Actifs"
            value={stats.actifs}
            icon={Users}
            trend={{
              value: `${Math.round((stats.actifs / stats.total) * 100)}%`,
              positive: true,
            }}
          />
          <StatCard title="Diplomes" value={stats.diplomes} icon={Users} />
          <StatCard title="Suspendus" value={stats.suspendus} icon={Users} />
        </div>

        <Card>
          <CardHeader className="pb-4">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <CardTitle className="text-base font-semibold">
                Liste des etudiants
              </CardTitle>
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Rechercher..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="pl-9 w-64"
                  />
                </div>
                <Select value={filterStatus} onValueChange={setFilterStatus}>
                  <SelectTrigger className="w-40">
                    <Filter className="mr-2 h-4 w-4" />
                    <SelectValue placeholder="Statut" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Tous</SelectItem>
                    <SelectItem value="actif">Actif</SelectItem>
                    <SelectItem value="inactif">Inactif</SelectItem>
                    <SelectItem value="diplome">Diplome</SelectItem>
                    <SelectItem value="suspendu">Suspendu</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Etudiant</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Inscription</TableHead>
                  <TableHead>Formations</TableHead>
                  <TableHead>Statut</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((student) => (
                  <TableRow key={student.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="h-8 w-8">
                          <AvatarFallback className="bg-primary/10 text-primary text-xs">
                            {student.prenom[0]}
                            {student.nom[0]}
                          </AvatarFallback>
                        </Avatar>
                        <span className="font-medium">
                          {student.prenom} {student.nom}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {student.email}
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {formatDate(student.dateInscription)}
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-wrap gap-1">
                        {student.formations.map((f) => (
                          <Badge key={f} variant="secondary" className="text-xs">
                            {f}
                          </Badge>
                        ))}
                      </div>
                    </TableCell>
                    <TableCell>
                      <StatusBadge status={student.statut} />
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => {
                          setSelectedStudent(student)
                          setDetailOpen(true)
                        }}
                      >
                        <Eye className="h-4 w-4" />
                        <span className="sr-only">Voir</span>
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      <Dialog open={detailOpen} onOpenChange={setDetailOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Profil etudiant</DialogTitle>
            <DialogDescription>
              {selectedStudent &&
                `${selectedStudent.prenom} ${selectedStudent.nom}`}
            </DialogDescription>
          </DialogHeader>
          {selectedStudent && (
            <Tabs defaultValue="info">
              <TabsList>
                <TabsTrigger value="info">Informations</TabsTrigger>
                <TabsTrigger value="formations">Formations</TabsTrigger>
              </TabsList>
              <TabsContent value="info" className="mt-4">
                <div className="flex flex-col gap-4">
                  <div className="flex items-center gap-4">
                    <Avatar className="h-16 w-16">
                      <AvatarFallback className="bg-primary/10 text-primary text-lg">
                        {selectedStudent.prenom[0]}
                        {selectedStudent.nom[0]}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="text-lg font-semibold text-foreground">
                        {selectedStudent.prenom} {selectedStudent.nom}
                      </h3>
                      <StatusBadge status={selectedStudent.statut} />
                    </div>
                  </div>
                  <Separator />
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-muted-foreground" />
                      <span>{selectedStudent.email}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="h-4 w-4 text-muted-foreground" />
                      <span>{selectedStudent.telephone}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">
                        Date de naissance
                      </span>
                      <p className="font-medium">
                        {formatDate(selectedStudent.dateNaissance)}
                      </p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Inscription</span>
                      <p className="font-medium">
                        {formatDate(selectedStudent.dateInscription)}
                      </p>
                    </div>
                  </div>
                </div>
              </TabsContent>
              <TabsContent value="formations" className="mt-4">
                <div className="flex flex-col gap-3">
                  {selectedStudent.formations.map((f) => (
                    <Card key={f}>
                      <CardContent className="flex items-center justify-between p-4">
                        <span className="font-medium text-card-foreground">{f}</span>
                        <Badge variant="secondary">Inscrit</Badge>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          )}
        </DialogContent>
      </Dialog>
    </AdminLayout>
  )
}

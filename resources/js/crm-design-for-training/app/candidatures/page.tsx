"use client"

import { useState } from "react"
import {
  FileText,
  Search,
  Filter,
  Eye,
  Check,
  X,
  MessageSquare,
  Plus,
} from "lucide-react"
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
  DialogFooter,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { applications } from "@/lib/mock-data"
import type { Application } from "@/lib/mock-data"

export default function CandidaturesPage() {
  const [search, setSearch] = useState("")
  const [filterStatus, setFilterStatus] = useState<string>("all")
  const [selectedApp, setSelectedApp] = useState<Application | null>(null)
  const [detailOpen, setDetailOpen] = useState(false)

  const filtered = applications.filter((app) => {
    const matchSearch =
      `${app.prenom} ${app.nom} ${app.email}`
        .toLowerCase()
        .includes(search.toLowerCase())
    const matchStatus = filterStatus === "all" || app.statut === filterStatus
    return matchSearch && matchStatus
  })

  const stats = {
    total: applications.length,
    soumis: applications.filter((a) => a.statut === "soumis").length,
    accepte: applications.filter((a) => a.statut === "accepte").length,
    refuse: applications.filter((a) => a.statut === "refuse").length,
  }

  return (
    <AdminLayout
      title="Candidatures"
      breadcrumbs={[{ label: "Candidatures" }]}
    >
      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Candidatures</h1>
            <p className="text-sm text-muted-foreground">
              Gestion des candidatures et admissions
            </p>
          </div>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Nouvelle candidature
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard title="Total candidatures" value={stats.total} icon={FileText} />
          <StatCard
            title="En attente"
            value={stats.soumis}
            icon={FileText}
            description="A traiter"
          />
          <StatCard
            title="Acceptees"
            value={stats.accepte}
            icon={Check}
            trend={{ value: `${Math.round((stats.accepte / stats.total) * 100)}%`, positive: true }}
          />
          <StatCard
            title="Refusees"
            value={stats.refuse}
            icon={X}
          />
        </div>

        <Card>
          <CardHeader className="pb-4">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <CardTitle className="text-base font-semibold">
                Liste des candidatures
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
                    <SelectItem value="soumis">Soumis</SelectItem>
                    <SelectItem value="accepte">Accepte</SelectItem>
                    <SelectItem value="refuse">Refuse</SelectItem>
                    <SelectItem value="complement">Complement</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Candidat</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Formation</TableHead>
                  <TableHead>Niveau</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Statut</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((app) => (
                  <TableRow key={app.id}>
                    <TableCell className="font-medium">
                      {app.prenom} {app.nom}
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {app.email}
                    </TableCell>
                    <TableCell>{app.formationDemandee}</TableCell>
                    <TableCell>
                      <Badge variant="secondary">{app.niveauEtude}</Badge>
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {formatDate(app.dateSoumission)}
                    </TableCell>
                    <TableCell>
                      <StatusBadge status={app.statut} />
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => {
                            setSelectedApp(app)
                            setDetailOpen(true)
                          }}
                        >
                          <Eye className="h-4 w-4" />
                          <span className="sr-only">Voir</span>
                        </Button>
                        {app.statut === "soumis" && (
                          <>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 text-success hover:text-success"
                            >
                              <Check className="h-4 w-4" />
                              <span className="sr-only">Accepter</span>
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 text-destructive hover:text-destructive"
                            >
                              <X className="h-4 w-4" />
                              <span className="sr-only">Refuser</span>
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 text-warning hover:text-warning"
                            >
                              <MessageSquare className="h-4 w-4" />
                              <span className="sr-only">Complement</span>
                            </Button>
                          </>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            {filtered.length === 0 && (
              <div className="py-8 text-center text-sm text-muted-foreground">
                Aucune candidature trouvee.
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <Dialog open={detailOpen} onOpenChange={setDetailOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Detail de la candidature</DialogTitle>
            <DialogDescription>
              {selectedApp && `${selectedApp.prenom} ${selectedApp.nom}`}
            </DialogDescription>
          </DialogHeader>
          {selectedApp && (
            <div className="flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Email</span>
                  <p className="font-medium">{selectedApp.email}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Telephone</span>
                  <p className="font-medium">{selectedApp.telephone}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Date de naissance</span>
                  <p className="font-medium">{formatDate(selectedApp.dateNaissance)}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Niveau</span>
                  <p className="font-medium">{selectedApp.niveauEtude}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Formation</span>
                  <p className="font-medium">{selectedApp.formationDemandee}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Statut</span>
                  <div className="mt-1">
                    <StatusBadge status={selectedApp.statut} />
                  </div>
                </div>
              </div>
              <Separator />
              <div>
                <span className="text-sm text-muted-foreground">Documents soumis</span>
                <div className="mt-2 flex flex-wrap gap-2">
                  {selectedApp.documents.map((doc) => (
                    <Badge key={doc} variant="secondary">
                      {doc}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          )}
          <DialogFooter>
            {selectedApp?.statut === "soumis" && (
              <div className="flex gap-2">
                <Button variant="outline" className="text-destructive border-destructive/30 bg-transparent">
                  Refuser
                </Button>
                <Button>Accepter</Button>
              </div>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AdminLayout>
  )
}

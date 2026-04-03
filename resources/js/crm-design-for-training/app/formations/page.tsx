"use client"

import { useState } from "react"
import { GraduationCap, Search, Plus, Eye, Pencil, Power } from "lucide-react"
import { AdminLayout } from "@/components/admin-layout"
import { StatCard } from "@/components/stat-card"
import { StatusBadge, formatCurrency } from "@/lib/status-helpers"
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
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { formations } from "@/lib/mock-data"
import type { Formation } from "@/lib/mock-data"

export default function FormationsPage() {
  const [search, setSearch] = useState("")
  const [selectedFormation, setSelectedFormation] = useState<Formation | null>(
    null
  )
  const [detailOpen, setDetailOpen] = useState(false)

  const filtered = formations.filter((f) =>
    f.nom.toLowerCase().includes(search.toLowerCase())
  )

  const stats = {
    total: formations.length,
    actives: formations.filter((f) => f.actif).length,
    internes: formations.filter((f) => f.typeSource === "interne").length,
    moodle: formations.filter((f) => f.typeSource === "moodle").length,
  }

  return (
    <AdminLayout title="Formations" breadcrumbs={[{ label: "Formations" }]}>
      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Formations</h1>
            <p className="text-sm text-muted-foreground">
              Gestion du catalogue de formations
            </p>
          </div>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Nouvelle formation
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title="Total formations"
            value={stats.total}
            icon={GraduationCap}
          />
          <StatCard
            title="Actives"
            value={stats.actives}
            icon={GraduationCap}
            trend={{
              value: `${Math.round((stats.actives / stats.total) * 100)}%`,
              positive: true,
            }}
          />
          <StatCard
            title="Internes"
            value={stats.internes}
            icon={GraduationCap}
          />
          <StatCard title="Moodle" value={stats.moodle} icon={GraduationCap} />
        </div>

        <Card>
          <CardHeader className="pb-4">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <CardTitle className="text-base font-semibold">
                Catalogue des formations
              </CardTitle>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Rechercher une formation..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-9 w-72"
                />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Formation</TableHead>
                  <TableHead>Type source</TableHead>
                  <TableHead>Mode</TableHead>
                  <TableHead>Evaluation</TableHead>
                  <TableHead>Duree</TableHead>
                  <TableHead>Tarif</TableHead>
                  <TableHead>Statut</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((formation) => (
                  <TableRow key={formation.id}>
                    <TableCell className="font-medium">
                      {formation.nom}
                    </TableCell>
                    <TableCell>
                      <StatusBadge status={formation.typeSource} />
                    </TableCell>
                    <TableCell>
                      <StatusBadge status={formation.mode} />
                    </TableCell>
                    <TableCell>
                      <StatusBadge status={formation.gestionEvaluation} />
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {formation.duree}
                    </TableCell>
                    <TableCell className="font-medium">
                      {formatCurrency(formation.tarif)}
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={formation.actif ? "default" : "secondary"}
                        className={
                          formation.actif
                            ? "bg-success text-success-foreground"
                            : ""
                        }
                      >
                        {formation.actif ? "Actif" : "Inactif"}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => {
                            setSelectedFormation(formation)
                            setDetailOpen(true)
                          }}
                        >
                          <Eye className="h-4 w-4" />
                          <span className="sr-only">Voir</span>
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8"
                        >
                          <Pencil className="h-4 w-4" />
                          <span className="sr-only">Modifier</span>
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      <Dialog open={detailOpen} onOpenChange={setDetailOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>{selectedFormation?.nom}</DialogTitle>
            <DialogDescription>Detail de la formation</DialogDescription>
          </DialogHeader>
          {selectedFormation && (
            <div className="flex flex-col gap-4">
              <p className="text-sm text-muted-foreground">
                {selectedFormation.description}
              </p>
              <Separator />
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Type source</span>
                  <div className="mt-1">
                    <StatusBadge status={selectedFormation.typeSource} />
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Mode</span>
                  <div className="mt-1">
                    <StatusBadge status={selectedFormation.mode} />
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Evaluation</span>
                  <div className="mt-1">
                    <StatusBadge
                      status={selectedFormation.gestionEvaluation}
                    />
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Duree</span>
                  <p className="font-medium">{selectedFormation.duree}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Tarif</span>
                  <p className="font-medium">
                    {formatCurrency(selectedFormation.tarif)}
                  </p>
                </div>
                <div>
                  <span className="text-muted-foreground">Statut</span>
                  <div className="mt-1">
                    <Badge
                      variant={
                        selectedFormation.actif ? "default" : "secondary"
                      }
                      className={
                        selectedFormation.actif
                          ? "bg-success text-success-foreground"
                          : ""
                      }
                    >
                      {selectedFormation.actif ? "Actif" : "Inactif"}
                    </Badge>
                  </div>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </AdminLayout>
  )
}

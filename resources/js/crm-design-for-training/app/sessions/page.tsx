"use client"

import { useState } from "react"
import { ClipboardCheck, Search, Plus, Eye, Users } from "lucide-react"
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
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { sessions } from "@/lib/mock-data"
import type { Session } from "@/lib/mock-data"

export default function SessionsPage() {
  const [search, setSearch] = useState("")
  const [selectedSession, setSelectedSession] = useState<Session | null>(null)
  const [detailOpen, setDetailOpen] = useState(false)

  const filtered = sessions.filter(
    (s) =>
      s.formationNom.toLowerCase().includes(search.toLowerCase()) ||
      s.formateurNom.toLowerCase().includes(search.toLowerCase())
  )

  const stats = {
    total: sessions.length,
    en_cours: sessions.filter((s) => s.statut === "en_cours").length,
    planifiees: sessions.filter((s) => s.statut === "planifiee").length,
    terminees: sessions.filter((s) => s.statut === "terminee").length,
  }

  return (
    <AdminLayout title="Sessions" breadcrumbs={[{ label: "Sessions" }]}>
      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Sessions</h1>
            <p className="text-sm text-muted-foreground">
              Gestion des sessions de formation
            </p>
          </div>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Nouvelle session
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title="Total sessions"
            value={stats.total}
            icon={ClipboardCheck}
          />
          <StatCard
            title="En cours"
            value={stats.en_cours}
            icon={ClipboardCheck}
          />
          <StatCard
            title="Planifiees"
            value={stats.planifiees}
            icon={ClipboardCheck}
          />
          <StatCard
            title="Terminees"
            value={stats.terminees}
            icon={ClipboardCheck}
          />
        </div>

        <Card>
          <CardHeader className="pb-4">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <CardTitle className="text-base font-semibold">
                Liste des sessions
              </CardTitle>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Rechercher..."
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
                  <TableHead>Formateur</TableHead>
                  <TableHead>Debut</TableHead>
                  <TableHead>Fin</TableHead>
                  <TableHead>Inscrits</TableHead>
                  <TableHead>Statut</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((session) => {
                  const pct = Math.round(
                    (session.inscrits / session.capacite) * 100
                  )
                  return (
                    <TableRow key={session.id}>
                      <TableCell className="font-medium">
                        {session.formationNom}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {session.formateurNom}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {formatDate(session.dateDebut)}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {formatDate(session.dateFin)}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Progress value={pct} className="h-2 w-16" />
                          <span className="text-xs text-muted-foreground">
                            {session.inscrits}/{session.capacite}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <StatusBadge status={session.statut} />
                      </TableCell>
                      <TableCell className="text-right">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => {
                            setSelectedSession(session)
                            setDetailOpen(true)
                          }}
                        >
                          <Eye className="h-4 w-4" />
                          <span className="sr-only">Voir</span>
                        </Button>
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      <Dialog open={detailOpen} onOpenChange={setDetailOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>{selectedSession?.formationNom}</DialogTitle>
            <DialogDescription>Detail de la session</DialogDescription>
          </DialogHeader>
          {selectedSession && (
            <div className="flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Formateur</span>
                  <p className="font-medium">{selectedSession.formateurNom}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Statut</span>
                  <div className="mt-1">
                    <StatusBadge status={selectedSession.statut} />
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Date debut</span>
                  <p className="font-medium">
                    {formatDate(selectedSession.dateDebut)}
                  </p>
                </div>
                <div>
                  <span className="text-muted-foreground">Date fin</span>
                  <p className="font-medium">
                    {formatDate(selectedSession.dateFin)}
                  </p>
                </div>
              </div>
              <Separator />
              <div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Taux de remplissage</span>
                  <span className="font-medium">
                    {selectedSession.inscrits}/{selectedSession.capacite}{" "}
                    ({Math.round(
                      (selectedSession.inscrits / selectedSession.capacite) *
                        100
                    )}
                    %)
                  </span>
                </div>
                <Progress
                  value={Math.round(
                    (selectedSession.inscrits / selectedSession.capacite) * 100
                  )}
                  className="mt-2 h-3"
                />
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </AdminLayout>
  )
}

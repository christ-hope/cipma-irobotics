"use client"

import { useState } from "react"
import {
  ClipboardCheck,
  Search,
  Filter,
  Plus,
  Eye,
  CheckCircle,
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
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { evaluations } from "@/lib/mock-data"
import type { Evaluation } from "@/lib/mock-data"

export default function EvaluationsPage() {
  const [search, setSearch] = useState("")
  const [filterSource, setFilterSource] = useState<string>("all")
  const [filterValidation, setFilterValidation] = useState<string>("all")
  const [selectedEval, setSelectedEval] = useState<Evaluation | null>(null)
  const [detailOpen, setDetailOpen] = useState(false)

  const filtered = evaluations.filter((e) => {
    const matchSearch = e.studentNom
      .toLowerCase()
      .includes(search.toLowerCase())
    const matchSource =
      filterSource === "all" || e.sourceEvaluation === filterSource
    const matchValidation =
      filterValidation === "all" || e.statutValidation === filterValidation
    return matchSearch && matchSource && matchValidation
  })

  const stats = {
    total: evaluations.length,
    valides: evaluations.filter((e) => e.statutValidation === "valide").length,
    nonValides: evaluations.filter((e) => e.statutValidation === "non_valide")
      .length,
    enAttente: evaluations.filter((e) => e.statutValidation === "en_attente")
      .length,
  }

  return (
    <AdminLayout
      title="Evaluations"
      breadcrumbs={[{ label: "Gestion" }, { label: "Evaluations" }]}
    >
      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Evaluations</h1>
            <p className="text-sm text-muted-foreground">
              Gestion des evaluations hybrides (CRM, Moodle, Manuel)
            </p>
          </div>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Saisie manuelle
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title="Total evaluations"
            value={stats.total}
            icon={ClipboardCheck}
          />
          <StatCard
            title="Validees"
            value={stats.valides}
            icon={CheckCircle}
            trend={{
              value: `${Math.round((stats.valides / stats.total) * 100)}%`,
              positive: true,
            }}
          />
          <StatCard
            title="Non validees"
            value={stats.nonValides}
            icon={ClipboardCheck}
          />
          <StatCard
            title="En attente"
            value={stats.enAttente}
            icon={ClipboardCheck}
          />
        </div>

        <Card>
          <CardHeader className="pb-4">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <CardTitle className="text-base font-semibold">
                Liste des evaluations
              </CardTitle>
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Rechercher etudiant..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="pl-9 w-56"
                  />
                </div>
                <Select value={filterSource} onValueChange={setFilterSource}>
                  <SelectTrigger className="w-36">
                    <SelectValue placeholder="Source" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Toutes sources</SelectItem>
                    <SelectItem value="crm">CRM</SelectItem>
                    <SelectItem value="moodle">Moodle</SelectItem>
                    <SelectItem value="manuel">Manuel</SelectItem>
                  </SelectContent>
                </Select>
                <Select
                  value={filterValidation}
                  onValueChange={setFilterValidation}
                >
                  <SelectTrigger className="w-36">
                    <SelectValue placeholder="Validation" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Tous statuts</SelectItem>
                    <SelectItem value="valide">Valide</SelectItem>
                    <SelectItem value="non_valide">Non valide</SelectItem>
                    <SelectItem value="en_attente">En attente</SelectItem>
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
                  <TableHead>Session</TableHead>
                  <TableHead>Note</TableHead>
                  <TableHead>Presence</TableHead>
                  <TableHead>Source</TableHead>
                  <TableHead>Validation</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((evaluation) => (
                  <TableRow key={evaluation.id}>
                    <TableCell className="font-medium">
                      {evaluation.studentNom}
                    </TableCell>
                    <TableCell className="text-muted-foreground max-w-[200px] truncate">
                      {evaluation.sessionNom}
                    </TableCell>
                    <TableCell>
                      <span
                        className={`font-semibold ${
                          evaluation.noteFinale === null
                            ? "text-muted-foreground"
                            : evaluation.noteFinale >= 12
                              ? "text-success"
                              : "text-destructive"
                        }`}
                      >
                        {evaluation.noteFinale !== null
                          ? `${evaluation.noteFinale}/20`
                          : "—"}
                      </span>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Progress
                          value={evaluation.presence}
                          className="h-2 w-12"
                        />
                        <span className="text-xs text-muted-foreground">
                          {evaluation.presence}%
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <StatusBadge status={evaluation.sourceEvaluation} />
                    </TableCell>
                    <TableCell>
                      <StatusBadge status={evaluation.statutValidation} />
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {formatDate(evaluation.dateEvaluation)}
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => {
                          setSelectedEval(evaluation)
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
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Detail de l{"'"}evaluation</DialogTitle>
            <DialogDescription>{selectedEval?.studentNom}</DialogDescription>
          </DialogHeader>
          {selectedEval && (
            <div className="flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Session</span>
                  <p className="font-medium">{selectedEval.sessionNom}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Source</span>
                  <div className="mt-1">
                    <StatusBadge status={selectedEval.sourceEvaluation} />
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Note finale</span>
                  <p className="text-xl font-bold">
                    {selectedEval.noteFinale !== null
                      ? `${selectedEval.noteFinale}/20`
                      : "Non saisie"}
                  </p>
                </div>
                <div>
                  <span className="text-muted-foreground">Presence</span>
                  <p className="text-xl font-bold">
                    {selectedEval.presence}%
                  </p>
                </div>
                <div>
                  <span className="text-muted-foreground">Saisi par</span>
                  <p className="font-medium">{selectedEval.saisiPar}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Valide par</span>
                  <p className="font-medium">
                    {selectedEval.validePar || "Non valide"}
                  </p>
                </div>
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">
                  Statut de validation
                </span>
                <StatusBadge status={selectedEval.statutValidation} />
              </div>
            </div>
          )}
          {selectedEval?.statutValidation === "en_attente" && (
            <DialogFooter>
              <Button
                variant="outline"
                className="text-destructive border-destructive/30 bg-transparent"
              >
                Rejeter
              </Button>
              <Button>Valider</Button>
            </DialogFooter>
          )}
        </DialogContent>
      </Dialog>
    </AdminLayout>
  )
}
